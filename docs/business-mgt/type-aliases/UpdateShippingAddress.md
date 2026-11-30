[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateShippingAddress

# Type Alias: UpdateShippingAddress

```ts
type UpdateShippingAddress = {
  customerId?: string;
  street?: string;
  street2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  recipientName?: string;
  phoneNumber?: string | null;
  instructions?: string;
  coordinates?:   | {
     latitude: number;
     longitude: number;
   }
     | null;
  isPrimary?: boolean;
  id: string;
};
```

Defined in: [src/core/business-mgt/customer-management/shipping-address.schema.ts:93](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L93)

Schema for updating an existing shipping address.
All fields optional except id (required).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="customerid"></a> `customerId?` | `string` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:51](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L51) |
| <a id="street"></a> `street?` | `string` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:52](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L52) |
| <a id="street2"></a> `street2?` | `string` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:53](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L53) |
| <a id="city"></a> `city?` | `string` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:54](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L54) |
| <a id="state"></a> `state?` | `string` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:55](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L55) |
| <a id="postalcode"></a> `postalCode?` | `string` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:56](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L56) |
| <a id="country"></a> `country?` | `string` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:57](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L57) |
| <a id="recipientname"></a> `recipientName?` | `string` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:58](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L58) |
| <a id="phonenumber"></a> `phoneNumber?` | `string` \| `null` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:59](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L59) |
| <a id="instructions"></a> `instructions?` | `string` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:60](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L60) |
| <a id="coordinates"></a> `coordinates?` | \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:61](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L61) |
| <a id="isprimary"></a> `isPrimary?` | `boolean` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:62](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L62) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/customer-management/shipping-address.schema.ts:84](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/customer-management/shipping-address.schema.ts#L84) |
