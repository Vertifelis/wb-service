import { Test, TestingModule } from "@nestjs/testing";
import { SchedulerRegistry } from "@nestjs/schedule";

import { ExportGoogleService } from "../export-google/export-google.service";
import { TriggerQueryRequestDto } from "./dto/wb-fetcher.dto";
import { WbFetcherController } from "./wb-fetcher.controller";
import { WbFetcherService } from "./wb-fetcher.service";

describe("WbFetcherController", () => {
  let controller: WbFetcherController;
  let service: WbFetcherService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WbFetcherController],
      providers: [WbFetcherService, SchedulerRegistry, ExportGoogleService],
    })
      .overrideProvider(ExportGoogleService)
      .useValue({ export: jest.fn(() => ({})) })
      .compile();

    controller = module.get<WbFetcherController>(WbFetcherController);
    service = module.get<WbFetcherService>(WbFetcherService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("POST /query", () => {
    it("should query with provided date and reset timer", async () => {
      const date = new Date("2026-03-01");
      const dto: TriggerQueryRequestDto = {
        date,
        resetSchedule: true,
      };

      const querySpy = jest.spyOn(service, "query").mockResolvedValue();
      const resetSpy = jest.spyOn(service, "resetQueryTimer").mockImplementation();

      await controller.triggerQuery(dto);

      expect(querySpy).toHaveBeenCalledWith(date);
      expect(resetSpy).toHaveBeenCalledTimes(1);
    });

    it("should query with current date when no date provided and reset timer", async () => {
      const dto: TriggerQueryRequestDto = { resetSchedule: true };

      const querySpy = jest.spyOn(service, "query").mockResolvedValue();
      const resetSpy = jest.spyOn(service, "resetQueryTimer").mockImplementation();

      await controller.triggerQuery(dto);

      expect(querySpy).toHaveBeenCalledWith(undefined);
      expect(resetSpy).toHaveBeenCalledTimes(1);
    });

    it("should query with provided date but not reset timer", async () => {
      const date = new Date("2026-03-01");
      const dto: TriggerQueryRequestDto = {
        date,
        resetSchedule: false,
      };

      const querySpy = jest.spyOn(service, "query").mockResolvedValue();
      const resetSpy = jest.spyOn(service, "resetQueryTimer").mockImplementation();

      await controller.triggerQuery(dto);

      expect(querySpy).toHaveBeenCalledWith(date);
      expect(resetSpy).not.toHaveBeenCalled();
    });

    it("should query with current date when no date provided and not reset timer", async () => {
      const dto: TriggerQueryRequestDto = { resetSchedule: false };

      const querySpy = jest.spyOn(service, "query").mockResolvedValue();
      const resetSpy = jest.spyOn(service, "resetQueryTimer").mockImplementation();

      await controller.triggerQuery(dto);

      expect(querySpy).toHaveBeenCalledWith(undefined);
      expect(resetSpy).not.toHaveBeenCalled();
    });
  });
});
