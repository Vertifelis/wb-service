import env from "#config/env/env.js";
import { Knex } from "knex";

const connection = {
  host: env.POSTGRES_HOST,
  port: env.POSTGRES_PORT,
  database: env.POSTGRES_DATABASE,
  user: env.POSTGRES_USERNAME,
  password: env.POSTGRES_PASSWORD,
};

const knegConfigs: Record<typeof env.NODE_ENV, Knex.Config> = {
  development: {
    client: "pg",
    connection: () => connection,
    pool: {
      min: 2,
      max: 10,
    },
    migrations: {
      stub: "dist/config/knex/migration.stub.js",
      directory: "./dist/postgres/migrations",
      tableName: "migrations",
      loadExtensions: [".js"],
      extension: "js",
    },
    seeds: {
      stub: "dist/config/knex/seed.stub.js",
      directory: "./dist/postgres/seeds",
      loadExtensions: [".js"],
      extension: "js",
    },
  },
  production: {
    client: "pg",
    connection: () => connection,
    pool: {
      min: 2,
      max: 10,
    },
    migrations: {
      stub: "dist/config/knex/migration.stub.js",
      directory: "./dist/postgres/migrations",
      tableName: "migrations",
      loadExtensions: [".js"],
      extension: "js",
    },
    seeds: {
      stub: "dist/config/knex/seed.stub.js",
      directory: "./dist/postgres/seeds",
      loadExtensions: [".js"],
      extension: "js",
    },
  },
  test: {
    client: "pg",
    connection: () => connection,
    pool: {
      min: 2,
      max: 10,
    },
    migrations: {
      stub: "dist/config/knex/migration.stub.js",
      directory: "./dist/postgres/migrations",
      tableName: "migrations",
      loadExtensions: [".js"],
      extension: "js",
    },
    seeds: {
      stub: "dist/config/knex/seed.stub.js",
      directory: "./dist/postgres/seeds",
      loadExtensions: [".js"],
      extension: "js",
    },
  },
};

export default knegConfigs[env.NODE_ENV];
