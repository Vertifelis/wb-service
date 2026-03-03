import { Module } from "@nestjs/common";
import { ScheduleModule } from "@nestjs/schedule";

import { HealthModule } from "#app/health/health.module";
import { WbFetcherModule } from "#app/wb-fetcher/wb-fetcher.module";

@Module({
  imports: [ScheduleModule.forRoot(), HealthModule, WbFetcherModule],
})
export class AppModule {}
