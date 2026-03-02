import { INestApplication } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import helmet from "helmet";

import env from "../config/env/env";
import { AppModule } from "./app.module";
import { migrate, seed } from "#postgres/knex";

async function bootstrap() {
  await migrate.latest();
  await seed.run();

  const app = await NestFactory.create(AppModule);

  app.enableShutdownHooks();

  app.use(helmet());

  createSwagger(app);

  await app.listen(env.APP_PORT);
}

function createSwagger(app: INestApplication) {
  const options = new DocumentBuilder()
    .setTitle("WB Service")
    .setDescription("https://github.com/Vertifelis/wb-service")
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, options);
  SwaggerModule.setup("api-docs", app, documentFactory);
}

export default { start: bootstrap };
