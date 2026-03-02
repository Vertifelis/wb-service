import { NestFactory } from "@nestjs/core";
import helmet from "helmet";

import env from "../config/env/env";
import { AppModule } from "./app.module";
import { migrate, seed } from "#postgres/knex";

async function bootstrap() {
  await migrate.latest();
  await seed.run();

  const app = await NestFactory.create(AppModule);

  app.use(helmet());

  await app.listen(env.APP_PORT);
}

export default { start: bootstrap };
