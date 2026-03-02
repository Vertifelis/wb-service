import { Knex } from "knex";

export async function up(knex: Knex) {
  return knex.schema.createTable("warehouses_box_rates", function (table) {
    table.date("date").notNullable();
    table.string("warehouse_name").notNullable();
    table.string("geo_name");

    table.decimal("box_delivery_base", 15, 2);
    table.decimal("box_delivery_coef_expr", 15, 2);
    table.decimal("box_delivery_liter", 15, 2);
    table.decimal("box_delivery_marketplace_base", 15, 2);
    table.decimal("box_delivery_marketplace_coef_expr", 15, 2);
    table.decimal("box_delivery_marketplace_liter", 15, 2);
    table.decimal("box_storage_base", 15, 2);
    table.decimal("box_storage_coef_expr", 15, 2);
    table.decimal("box_storage_liter", 15, 2);

    table.timestamps(true, true);

    table.primary(["date", "warehouse_name"]);
  });
}

export async function down(knex: Knex) {
  return knex.schema.dropTable("warehouses_box_rates");
}
