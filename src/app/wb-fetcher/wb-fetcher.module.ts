import { Module } from "@nestjs/common";

import { WbFetcherService } from "./wb-fetcher.service";
import { WbFetcherController } from "./wb-fetcher.controller";
import { ExportGoogleService } from "../export-google/export-google.service";
import { LoggerService } from "../logger/logger.service";

@Module({
  providers: [WbFetcherService, ExportGoogleService, LoggerService],
  controllers: [WbFetcherController],
  exports: [WbFetcherService],
})
export class WbFetcherModule {}
