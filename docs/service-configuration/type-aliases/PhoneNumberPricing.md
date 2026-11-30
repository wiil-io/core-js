[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / PhoneNumberPricing

# Type Alias: PhoneNumberPricing

```ts
type PhoneNumberPricing = {
  number_type: PhoneNumberType;
  country: string;
  countryCode: string;
  phoneNumberPrices: {
     base_price: string;
     current_price: string;
  }[];
  price: number;
  priceUnit: string;
  monthlyPrice?: number;
  providerType?:   | TWILIO
     | SIGNALWIRE
     | TELNYX
     | MESSAGEBIRD
     | SNS
     | CUSTOM;
  currency: string;
};
```

Defined in: [src/core/service-configuration/phone-number.schema.ts:219](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L219)

Type definition for phone number pricing.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="number_type"></a> `number_type` | [`PhoneNumberType`](../../type-definitions/enumerations/PhoneNumberType.md) | [src/core/service-configuration/phone-number.schema.ts:202](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L202) |
| <a id="country"></a> `country` | `string` | [src/core/service-configuration/phone-number.schema.ts:203](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L203) |
| <a id="countrycode"></a> `countryCode` | `string` | [src/core/service-configuration/phone-number.schema.ts:204](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L204) |
| <a id="phonenumberprices"></a> `phoneNumberPrices` | \{ `base_price`: `string`; `current_price`: `string`; \}[] | [src/core/service-configuration/phone-number.schema.ts:205](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L205) |
| <a id="price"></a> `price` | `number` | [src/core/service-configuration/phone-number.schema.ts:209](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L209) |
| <a id="priceunit"></a> `priceUnit` | `string` | [src/core/service-configuration/phone-number.schema.ts:210](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L210) |
| <a id="monthlyprice"></a> `monthlyPrice?` | `number` | [src/core/service-configuration/phone-number.schema.ts:211](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L211) |
| <a id="providertype"></a> `providerType?` | \| [`TWILIO`](../../type-definitions/enumerations/ProviderType.md#twilio) \| [`SIGNALWIRE`](../../type-definitions/enumerations/ProviderType.md#signalwire) \| [`TELNYX`](../../type-definitions/enumerations/ProviderType.md#telnyx) \| [`MESSAGEBIRD`](../../type-definitions/enumerations/ProviderType.md#messagebird) \| [`SNS`](../../type-definitions/enumerations/ProviderType.md#sns) \| [`CUSTOM`](../../type-definitions/enumerations/ProviderType.md#custom) | [src/core/service-configuration/phone-number.schema.ts:212](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L212) |
| <a id="currency"></a> `currency` | `string` | [src/core/service-configuration/phone-number.schema.ts:213](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L213) |
