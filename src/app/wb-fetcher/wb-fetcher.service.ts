import { Injectable } from "@nestjs/common";
import { Cron, SchedulerRegistry } from "@nestjs/schedule";
import { CronTime } from "cron";

import { WbApiTariffsBoxResponse, WbApiWarehouseBoxRates } from "./dto/wb-api-response.dto";
import { WarehousesBoxRatesEntity } from "#postgres/entities/warehouses-box-rates.entity";
import env from "#config/env/env";
import knex from "#postgres/knex";

@Injectable()
export class WbFetcherService {
  constructor(private readonly schedulerRegistry: SchedulerRegistry) {}

  @Cron(env.QUERY_SCHEDULE, { name: "wb-query" })
  async query(date?: Date): Promise<void> {
    const forDate = date || new Date();

    const { response } = await this.fetchBoxTariffs(forDate);
    const data: WbApiWarehouseBoxRates[] = response.data.warehouseList;

    const entities = data.map((warehouseInfo) => WarehousesBoxRatesEntity.fromApiFormat(warehouseInfo, forDate));

    if (entities.length > 0) {
      await knex("warehouses_box_rates").insert(entities).onConflict(["warehouse_name", "date"]).merge();
    }
  }

  resetQueryTimer(): void {
    const job = this.schedulerRegistry.getCronJob("wb-query");

    job.setTime(new CronTime(env.QUERY_SCHEDULE));
  }

  private async fetchBoxTariffs(date: Date): Promise<WbApiTariffsBoxResponse> {
    const dateString = date.toISOString().split("T")[0];
    const queryParams = new URLSearchParams({ "date": dateString });

    const response = await fetch(env.WB_API_URL + `/api/v1/tariffs/box?${queryParams}`, {
      headers: {
        Authorization: `Bearer ${env.WB_API_KEY}`,
      },
    });

    return (await response.json()) as WbApiTariffsBoxResponse;
  }
}
