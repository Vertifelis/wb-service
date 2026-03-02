import env from "#config/env/env.js";
import request from "supertest";

export type RequestMethod = "get" | "post" | "put" | "patch" | "delete";

interface RequestParams {
  method: RequestMethod;
  path: string;
  body?: any;
}

export const makeRequest = ({ method, path, body = {} }: RequestParams) => {
  const client = request(`http://localhost:${env.APP_PORT}`);

  const req = client[method](path);

  if (["post", "patch", "put"].includes(method)) {
    req.set("Content-Type", "application/json").send(JSON.stringify(body));
  }

  return req;
};
