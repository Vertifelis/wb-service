import { IsBoolean, IsDateString, IsOptional } from "class-validator";
import { Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";

export class TriggerQueryRequestDto {
  @IsOptional()
  @IsDateString({ strict: true })
  @Type(() => Date)
  @ApiProperty({
    description: "Date of box rates tariffs used for querying",
    example: "02-03-2026",
  })
  date?: Date;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({
    description: "Reset job schedule after executing this query",
    example: false,
  })
  resetSchedule?: boolean;
}
