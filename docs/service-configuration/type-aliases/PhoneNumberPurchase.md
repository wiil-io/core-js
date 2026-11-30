[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / PhoneNumberPurchase

# Type Alias: PhoneNumberPurchase

```ts
type PhoneNumberPurchase = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  friendlyName: string;
  phoneNumber: string;
  requestTime?: number;
  providerType: ProviderType;
  countryCode: string;
  amount: number;
  monthlyPrice?: number;
  currency: string;
  chargedCredits?: number | null;
  phoneNumberInfo: unknown;
  status: PhonePurchaseStatus;
  numberType: PhoneNumberType;
  providerPhoneNumberId?: string | null;
  transactionId?: string | null;
  statusDetails?: string | null;
  completedAt?: number | null;
  metadata?: Record<string, any> | null;
};
```

Defined in: [src/core/service-configuration/phone-number.schema.ts:146](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L146)

Type definition for phone number purchase.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L10) |
| <a id="friendlyname"></a> `friendlyName` | `string` | [src/core/service-configuration/phone-number.schema.ts:124](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L124) |
| <a id="phonenumber"></a> `phoneNumber` | `string` | [src/core/service-configuration/phone-number.schema.ts:125](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L125) |
| <a id="requesttime"></a> `requestTime?` | `number` | [src/core/service-configuration/phone-number.schema.ts:126](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L126) |
| <a id="providertype"></a> `providerType` | [`ProviderType`](../../type-definitions/enumerations/ProviderType.md) | [src/core/service-configuration/phone-number.schema.ts:127](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L127) |
| <a id="countrycode"></a> `countryCode` | `string` | [src/core/service-configuration/phone-number.schema.ts:128](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L128) |
| <a id="amount"></a> `amount` | `number` | [src/core/service-configuration/phone-number.schema.ts:129](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L129) |
| <a id="monthlyprice"></a> `monthlyPrice?` | `number` | [src/core/service-configuration/phone-number.schema.ts:130](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L130) |
| <a id="currency"></a> `currency` | `string` | [src/core/service-configuration/phone-number.schema.ts:131](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L131) |
| <a id="chargedcredits"></a> `chargedCredits?` | `number` \| `null` | [src/core/service-configuration/phone-number.schema.ts:132](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L132) |
| <a id="phonenumberinfo"></a> `phoneNumberInfo` | `unknown` | [src/core/service-configuration/phone-number.schema.ts:133](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L133) |
| <a id="status"></a> `status` | [`PhonePurchaseStatus`](../../type-definitions/enumerations/PhonePurchaseStatus.md) | [src/core/service-configuration/phone-number.schema.ts:134](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L134) |
| <a id="numbertype"></a> `numberType` | [`PhoneNumberType`](../../type-definitions/enumerations/PhoneNumberType.md) | [src/core/service-configuration/phone-number.schema.ts:135](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L135) |
| <a id="providerphonenumberid"></a> `providerPhoneNumberId?` | `string` \| `null` | [src/core/service-configuration/phone-number.schema.ts:136](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L136) |
| <a id="transactionid"></a> `transactionId?` | `string` \| `null` | [src/core/service-configuration/phone-number.schema.ts:137](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L137) |
| <a id="statusdetails"></a> `statusDetails?` | `string` \| `null` | [src/core/service-configuration/phone-number.schema.ts:138](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L138) |
| <a id="completedat"></a> `completedAt?` | `number` \| `null` | [src/core/service-configuration/phone-number.schema.ts:139](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L139) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/service-configuration/phone-number.schema.ts:140](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L140) |
