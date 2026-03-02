import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

import env from "../config/env/env";
import { migrate, seed } from "#postgres/knex";

async function bootstrap() {
  await migrate.latest();
  await seed.run();

  const app = await NestFactory.create(AppModule);
  await app.listen(env.APP_PORT);
}

export default { start: bootstrap };
