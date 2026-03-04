import { Test, TestingModule } from "@nestjs/testing";

import { knexMock, queryBuilder } from "tests/utils/knex-mock";
import { sheetsMock } from "tests/utils/google-sheets-mock";
import { loggerMock } from "tests/utils/logger-mock";
import { fakeWarehousesBoxRates } from "tests/fakes/fake-warehouses-box-rates";
import { fakeGoogleNewSheetResponse } from "tests/fakes/fake-google-new-sheet-response";

import { ExportGoogleService } from "./export-google.service";
import { LoggerService } from "../logger/logger.service";

describe("ExportGoogleService", () => {
  let service: ExportGoogleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExportGoogleService,
        {
          provide: LoggerService,
          useValue: loggerMock,
        },
      ],
    }).compile();

    service = module.get<ExportGoogleService>(ExportGoogleService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch data from database and export to spreadsheets", async () => {
    const spreadsheetIds = ["spreadsheet1", "spreadsheet2"];
    const range = "Sheet1!A1";
    const date = new Date("2024-01-01");

    queryBuilder.orderByRaw.mockReturnValue(fakeWarehousesBoxRates);
    sheetsMock.spreadsheets.get.mockResolvedValue({
      data: { sheets: [{ properties: { title: "Sheet1" } }] },
    });

    await service.export(spreadsheetIds, range, date);

    expect(knexMock).toHaveBeenCalledWith("warehouses_box_rates");
    expect(queryBuilder.select).toHaveBeenCalledTimes(1);

    expect(sheetsMock.spreadsheets.values.update).toHaveBeenCalledTimes(2);
  });

  it("should handle sheet creation when sheet does not exist", async () => {
    const spreadsheetIds = ["spreadsheet1"];
    const range = "NewSheet!A1";
    const date = new Date("2024-01-01");

    queryBuilder.orderByRaw.mockReturnValue(fakeWarehousesBoxRates);
    sheetsMock.spreadsheets.get.mockResolvedValue({
      data: { sheets: [] },
    });

    await service.export(spreadsheetIds, range, date);

    expect(sheetsMock.spreadsheets.batchUpdate).toHaveBeenCalledWith(fakeGoogleNewSheetResponse);
  });
});
