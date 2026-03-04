import { Injectable } from "@nestjs/common";
import { sheets_v4 } from "@googleapis/sheets";
import { GoogleAuth } from "google-auth-library";

import env from "#config/env/env";
import knex from "#postgres/knex";
import { WarehousesBoxRatesEntity } from "#postgres/entities/warehouses-box-rates.entity";
import { LoggerService } from "../logger/logger.service";

@Injectable()
export class ExportGoogleService {
  private readonly sheets: sheets_v4.Sheets;

  constructor(private readonly logger: LoggerService) {
    this.sheets = new sheets_v4.Sheets({
      auth: new GoogleAuth({
        keyFile: env.GOOGLE_APPLICATION_CREDENTIALS,
        scopes: "https://www.googleapis.com/auth/spreadsheets",
      }),
    });
  }

  async export(spreadsheetIds: string[], range: string, date?: Date): Promise<void> {
    const sortedEntities = await knex<WarehousesBoxRatesEntity>("warehouses_box_rates")
      .select()
      .where({ date })
      .orderByRaw("COALESCE(box_delivery_coef_expr, box_delivery_marketplace_coef_expr, box_storage_coef_expr) ASC");

    if (sortedEntities.length === 0) {
      throw new Error("Nothing to export");
    }

    const tableRecords = WarehousesBoxRatesEntity.toTableFormat(sortedEntities);

    const jobs = spreadsheetIds.map((spreadsheetId) => this.updateSpreadsheet(spreadsheetId, tableRecords, range));

    const result = await Promise.allSettled(jobs);

    for (const promise of result) {
      if (promise.status === "rejected") {
        this.logger.error(String(promise.reason), "");
      }
    }
  }

  private async updateSpreadsheet(spreadsheetId: string, values: unknown[][], range: string) {
    const sheetName = range.split("!")[0];

    const isCreated = await this.createSheetIfNotExists(spreadsheetId, sheetName);
    if (!isCreated) {
      await this.clearSheet(spreadsheetId, sheetName);
    }

    this.logger.log(`Updated data of sheet "${sheetName}" in spreadsheet with ID: ${spreadsheetId}`);

    return await this.sheets.spreadsheets.values.update({
      spreadsheetId,
      range,
      valueInputOption: "RAW",
      requestBody: { values },
    });
  }

  private async clearSheet(spreadsheetId: string, sheetName: string) {
    await this.sheets.spreadsheets.values.clear({
      spreadsheetId,
      range: sheetName,
    });
  }

  private async createSheetIfNotExists(spreadsheetId: string, sheetName: string): Promise<boolean> {
    const response = await this.sheets.spreadsheets.get({
      spreadsheetId: spreadsheetId,
      fields: "sheets.properties.title",
    });

    const sheetsInSpreadsheet = response.data.sheets;
    if (!sheetsInSpreadsheet) {
      throw new Error(`Failed to fetch sheets' title data for spreadsheet with ID: ${spreadsheetId}`);
    }

    const sheetExists = sheetsInSpreadsheet.some((sheet) => sheet.properties?.title === sheetName);
    if (sheetExists) {
      return false;
    }

    await this.sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            "addSheet": {
              "properties": {
                "title": sheetName,
              },
            },
          },
        ],
      },
    });

    this.logger.log(`Added sheet "${sheetName}" to spreadsheet with ID: ${spreadsheetId}`);

    return true;
  }
}
