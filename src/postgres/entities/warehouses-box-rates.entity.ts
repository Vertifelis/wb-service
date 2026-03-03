import { WbApiWarehouseBoxRates } from "#app/wb-fetcher/dto/wb-api-response.dto";

export class WarehousesBoxRatesEntity {
  date: Date;
  created_at: Date;
  updated_at: Date;

  box_delivery_base?: number;
  box_delivery_coef_expr?: number;
  box_delivery_liter?: number;
  box_delivery_marketplace_base?: number;
  box_delivery_marketplace_coef_expr?: number;
  box_delivery_marketplace_liter?: number;
  box_storage_base?: number;
  box_storage_coef_expr?: number;
  box_storage_liter?: number;

  geo_name: string;
  warehouse_name: string;

  static fromApiFormat(response: WbApiWarehouseBoxRates, date?: Date): WarehousesBoxRatesEntity {
    const entity = new WarehousesBoxRatesEntity();

    const toFloatOrUndefined = (string?: string): number | undefined => {
      if (!string || string.includes("-")) return undefined;
      return parseFloat(string.replaceAll(",", "."));
    };

    entity.date = date || new Date();

    entity.box_delivery_base = toFloatOrUndefined(response.boxDeliveryBase);
    entity.box_delivery_coef_expr = toFloatOrUndefined(response.boxDeliveryCoefExpr);
    entity.box_delivery_liter = toFloatOrUndefined(response.boxDeliveryLiter);
    entity.box_delivery_marketplace_base = toFloatOrUndefined(response.boxDeliveryMarketplaceBase);
    entity.box_delivery_marketplace_coef_expr = toFloatOrUndefined(response.boxDeliveryMarketplaceCoefExpr);
    entity.box_delivery_marketplace_liter = toFloatOrUndefined(response.boxDeliveryMarketplaceLiter);
    entity.box_storage_base = toFloatOrUndefined(response.boxStorageBase);
    entity.box_storage_coef_expr = toFloatOrUndefined(response.boxStorageCoefExpr);
    entity.box_storage_liter = toFloatOrUndefined(response.boxStorageLiter);

    entity.geo_name = response.geoName;
    entity.warehouse_name = response.warehouseName;

    return entity;
  }

  static toTableFormat(records: WarehousesBoxRatesEntity[], headers?: string[]): string[][] {
    const sheetHeaders = headers || [
      "Warehouse Name",
      "Geo Name",
      "Box Delivery Base, ₽",
      "Box Delivery Coef Expr, %",
      "Box Delivery Liter, ₽",
      "Box Delivery Marketplace Base, ₽",
      "Box Delivery Marketplace Coef Expr, %",
      "Box Delivery Marketplace Liter, ₽",
      "Box Storage Base, ₽",
      "Box Storage Coef Expr, %",
      "Box Storage Liter, ₽",
    ];

    const data = records.map((record) => WarehousesBoxRatesEntity.toTableFormatRecord(record));

    data.unshift(sheetHeaders);

    return data;
  }

  private static toTableFormatRecord(record: WarehousesBoxRatesEntity): string[] {
    const result: string[] = [];

    result.push(record.warehouse_name);
    result.push(record.geo_name);
    result.push(record.box_delivery_base ? String(record.box_delivery_base) : "-");
    result.push(record.box_delivery_coef_expr ? String(record.box_delivery_coef_expr) : "-");
    result.push(record.box_delivery_liter ? String(record.box_delivery_liter) : "-");
    result.push(record.box_delivery_marketplace_base ? String(record.box_delivery_marketplace_base) : "-");
    result.push(record.box_delivery_marketplace_coef_expr ? String(record.box_delivery_marketplace_coef_expr) : "-");
    result.push(record.box_delivery_marketplace_liter ? String(record.box_delivery_marketplace_liter) : "-");
    result.push(record.box_storage_base ? String(record.box_storage_base) : "-");
    result.push(record.box_storage_coef_expr ? String(record.box_storage_coef_expr) : "-");
    result.push(record.box_storage_liter ? String(record.box_storage_liter) : "-");

    return result;
  }
}
