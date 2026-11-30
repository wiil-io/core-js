[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / OrderCustomer

# Type Alias: OrderCustomer

```ts
type OrderCustomer = {
  customerId?: string;
  name: string;
  phone?: string;
  email?: string;
  address?: {
     street: string;
     street2?: string | null;
     city: string;
     state: string;
     postalCode: string;
     country: string;
     deliveryInstructions?: string;
     coordinates?:   | {
        latitude: number;
        longitude: number;
      }
        | null;
  };
};
```

Defined in: [src/core/business-mgt/order.schema.ts:230](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L230)

Order customer schema.
Customer contact details captured on an order.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="customerid"></a> `customerId?` | `string` | - | [src/core/business-mgt/order.schema.ts:51](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L51) |
| <a id="name"></a> `name` | `string` | - | [src/core/business-mgt/order.schema.ts:52](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L52) |
| <a id="phone"></a> `phone?` | `string` | - | [src/core/business-mgt/order.schema.ts:53](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L53) |
| <a id="email"></a> `email?` | `string` | - | [src/core/business-mgt/order.schema.ts:54](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L54) |
| <a id="address"></a> `address?` | \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `postalCode`: `string`; `country`: `string`; `deliveryInstructions?`: `string`; `coordinates?`: \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null`; \} | `OrderAddress` | [src/core/business-mgt/order.schema.ts:55](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L55) |
| `address.street` | `string` | - | [src/core/base.schema.ts:26](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L26) |
| `address.street2?` | `string` \| `null` | - | [src/core/base.schema.ts:27](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L27) |
| `address.city` | `string` | - | [src/core/base.schema.ts:28](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L28) |
| `address.state` | `string` | - | [src/core/base.schema.ts:29](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L29) |
| `address.postalCode` | `string` | - | [src/core/base.schema.ts:30](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L30) |
| `address.country` | `string` | `IsoCountryCodeSchema` | [src/core/base.schema.ts:31](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L31) |
| `address.deliveryInstructions?` | `string` | - | [src/core/business-mgt/order.schema.ts:31](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L31) |
| `address.coordinates?` | \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null` | - | [src/core/business-mgt/order.schema.ts:32](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/order.schema.ts#L32) |
