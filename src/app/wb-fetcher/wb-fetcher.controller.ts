import { Body, Controller, Post } from "@nestjs/common";

import { TriggerQueryRequestDto } from "./dto/wb-fetcher.dto";
import { WbFetcherService } from "./wb-fetcher.service";

@Controller("fetcher")
export class WbFetcherController {
  constructor(private readonly fetcherService: WbFetcherService) {}

  @Post("query")
  async triggerQuery(@Body() dto: TriggerQueryRequestDto) {
    await this.fetcherService.query(dto.date);

    if (dto.resetSchedule) {
      this.fetcherService.resetQueryTimer();
    }
  }
}
