import { Test } from "@nestjs/testing";
import { AppModule } from "#app.module.js";
import env from "#config/env/env.js";

export default async () => {
  const moduleFixture = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

  const app = moduleFixture.createNestApplication();

  await app.init();
  await app.listen(env.APP_PORT as number);

  global.app = app;
};
