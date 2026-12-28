[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomPriceManagementView

# Type Alias: RoomPriceManagementView

```ts
type RoomPriceManagementView = {
  model: RoomManagementModel;
  pricesManagedBy: RoomPriceManager;
  provider:   | SQUARE
     | TOAST
     | CLOVER
     | HUBSPOT
     | HIGHLEVEL
     | SALESFORCE
     | SHOPIFY
     | ETSY
     | ZOHO
     | ZOHO_BOOKINGS
     | ZOHO_COMMERCE
     | LIGHTSPEED
     | MEWS
     | CLOUDBEDS
     | STRIPE
     | STRIPE_CONNECT
     | OPENTABLE
     | UBER_EATS
     | WOLT
     | BOLT_FOOD
     | DOORDASH
     | ZEN_PLANNER
     | QUICKBOOKS_ONLINE
     | XERO
     | EASYPOST
     | SHIPPO
     | UBER_DIRECT
     | TERMINAL_AFRICA
     | CHOWDECK
     | DOORDASH_DRIVE
     | OTHER
     | null;
  supportedManagers: RoomPriceManager[];
  externalRatePlanId: string | null;
  sellableRates: {
     ratePlanId: string;
     name: string;
  }[];
};
```

Defined in: [src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts:70](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts#L70)

Room price management view schema.
Who manages room prices at a location. Read-only; change it through the room reservation settings.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="model"></a> `model` | [`RoomManagementModel`](../enumerations/RoomManagementModel.md) | [src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts:61](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts#L61) |
| <a id="pricesmanagedby"></a> `pricesManagedBy` | [`RoomPriceManager`](../enumerations/RoomPriceManager.md) | [src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts:62](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts#L62) |
| <a id="provider"></a> `provider` | \| [`SQUARE`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#square) \| [`TOAST`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#toast) \| [`CLOVER`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#clover) \| [`HUBSPOT`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#hubspot) \| [`HIGHLEVEL`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#highlevel) \| [`SALESFORCE`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#salesforce) \| [`SHOPIFY`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#shopify) \| [`ETSY`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#etsy) \| [`ZOHO`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#zoho) \| [`ZOHO_BOOKINGS`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#zoho_bookings) \| [`ZOHO_COMMERCE`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#zoho_commerce) \| [`LIGHTSPEED`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#lightspeed) \| [`MEWS`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#mews) \| [`CLOUDBEDS`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#cloudbeds) \| [`STRIPE`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#stripe) \| [`STRIPE_CONNECT`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#stripe_connect) \| [`OPENTABLE`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#opentable) \| [`UBER_EATS`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#uber_eats) \| [`WOLT`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#wolt) \| [`BOLT_FOOD`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#bolt_food) \| [`DOORDASH`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#doordash) \| [`ZEN_PLANNER`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#zen_planner) \| [`QUICKBOOKS_ONLINE`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#quickbooks_online) \| [`XERO`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#xero) \| [`EASYPOST`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#easypost) \| [`SHIPPO`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#shippo) \| [`UBER_DIRECT`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#uber_direct) \| [`TERMINAL_AFRICA`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#terminal_africa) \| [`CHOWDECK`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#chowdeck) \| [`DOORDASH_DRIVE`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#doordash_drive) \| [`OTHER`](../../type-definitions/enumerations/BusinessIntegrationProvider.md#other) \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts:63](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts#L63) |
| <a id="supportedmanagers"></a> `supportedManagers` | [`RoomPriceManager`](../enumerations/RoomPriceManager.md)[] | [src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts:64](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts#L64) |
| <a id="externalrateplanid"></a> `externalRatePlanId` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts:65](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts#L65) |
| <a id="sellablerates"></a> `sellableRates` | \{ `ratePlanId`: `string`; `name`: `string`; \}[] | [src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts:66](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/room-rates/room-price-management.schema.ts#L66) |
