import {
  FastifyAdapter,
  NestFastifyApplication,
} from "@nestjs/platform-fastify";
import { Test, TestingModule } from "@nestjs/testing";
import nock from "nock";
import request from "supertest";

import { AppModule } from "@src/app.module";

describe("Users", () => {
  let app: NestFastifyApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication<NestFastifyApplication>(
      new FastifyAdapter(),
    );
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
    nock.disableNetConnect();
    nock.enableNetConnect("127.0.0.1");
  });

  afterEach(() => {
    nock.cleanAll();
  });

  afterAll(async () => {
    await app.close();
    nock.enableNetConnect();
  });

  it("/GET users", async () => {
    const response = await request(app.getHttpServer()).get("/users");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      users: [
        { id: "1", name: "Ada Lovelace" },
        { id: "2", name: "Alan Turing" },
      ],
    });
  });
});
