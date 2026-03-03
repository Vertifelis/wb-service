import { Module } from "@nestjs/common";

import { WbFetcherService } from "./wb-fetcher.service";
import { WbFetcherController } from "./wb-fetcher.controller";

@Module({
  providers: [WbFetcherService],
  controllers: [WbFetcherController],
  exports: [WbFetcherService],
})
export class WbFetcherModule {}
