import { Test, TestingModule } from "@nestjs/testing";
import { SchedulerRegistry } from "@nestjs/schedule";

import { knexMock, queryBuilder } from "tests/utils/knex-mock";
import { fetchSpy } from "tests/utils/fetch-mock";
import { WbFetcherService } from "./wb-fetcher.service";
import { LoggerService } from "../logger/logger.service";
import { ExportGoogleService } from "../export-google/export-google.service";

describe("WbFetcherService", () => {
  let service: WbFetcherService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WbFetcherService, SchedulerRegistry, LoggerService, ExportGoogleService],
    })
      .overrideProvider(ExportGoogleService)
      .useValue({ export: jest.fn(() => ({})) })
      .compile();

    service = module.get<WbFetcherService>(WbFetcherService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch tariffs from WB", async () => {
    const tariffsEndpoint = "https://common-api.wildberries.ru/api/v1/tariffs/box";

    await service.query();

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy.mock.lastCall![0]).toContain(tariffsEndpoint);
  });

  it("should fetch tariffs by date", async () => {
    const date = new Date("2017-11-21");
    const tariffsUrl = "https://common-api.wildberries.ru/api/v1/tariffs/box?date=2017-11-21";

    await service.query(date);

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy.mock.lastCall![0]).toStrictEqual(tariffsUrl);
  });

  it("should store results in database", async () => {
    await service.query();

    expect(knexMock).toHaveBeenCalledWith("warehouses_box_rates");
    expect(queryBuilder.insert).toHaveBeenCalledTimes(1);
  });

  it("should export results in google sheets", async () => {});
});
