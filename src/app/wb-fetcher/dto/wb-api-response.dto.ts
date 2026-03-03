export class WbApiTariffsBoxResponse {
  response: {
    data: {
      dtNextBox: string;
      dtTillMax: string;
      warehouseList: WbApiWarehouseBoxRates[];
    };
  };
}

export class WbApiWarehouseBoxRates {
  boxDeliveryBase?: string;
  boxDeliveryCoefExpr?: string;
  boxDeliveryLiter?: string;
  boxDeliveryMarketplaceBase?: string;
  boxDeliveryMarketplaceCoefExpr?: string;
  boxDeliveryMarketplaceLiter?: string;
  boxStorageBase?: string;
  boxStorageCoefExpr?: string;
  boxStorageLiter?: string;
  geoName: string;
  warehouseName: string;
}
