import { Knex } from "knex";

export async function seed(knex: Knex) {
  await knex("spreadsheets")
    .insert([{ spreadsheet_id: "some_spreadsheet" }])
    .onConflict(["spreadsheet_id"])
    .ignore();
}
