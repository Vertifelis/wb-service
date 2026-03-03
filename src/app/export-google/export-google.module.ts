import { Module } from "@nestjs/common";

import { ExportGoogleService } from "./export-google.service";
import { LoggerModule } from "../logger/logger.module";

@Module({
  providers: [ExportGoogleService, LoggerModule],
  exports: [ExportGoogleService],
})
export class ExportGoogleModule {}
