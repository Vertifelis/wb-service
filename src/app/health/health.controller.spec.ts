import { Test, TestingModule } from "@nestjs/testing";
import { HttpStatus, INestApplication } from "@nestjs/common";
import { Server } from "http";
import request from "supertest";

import { HealthModule } from "./health.module";

describe("HealthController", () => {
  let app: INestApplication;
  let server: Server;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [HealthModule],
    }).compile();
    app = module.createNestApplication();
    server = app.getHttpServer() as Server;

    await app.init();
  });

  it("should return 200 'OK'", () => {
    return request(server).get("/health").expect(HttpStatus.OK);
  });
});
