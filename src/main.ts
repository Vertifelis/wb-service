import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

import { migrate, seed } from "#postgres/knex";

async function bootstrap() {
  await migrate.latest();
  await seed.run();

  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
