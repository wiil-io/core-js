[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / BusinessPhoneNumberPurchaseRequestSchema

# Variable: BusinessPhoneNumberPurchaseRequestSchema

```ts
const BusinessPhoneNumberPurchaseRequestSchema: ZodObject<BusinessPhoneNumberPurchaseRequest>;
```

Defined in: [src/core/service-configuration/phone-number.schema.ts:159](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/service-configuration/phone-number.schema.ts#L159)

Zod schema for a business phone number purchase request.

## Example

```typescript
const request: BusinessPhoneNumberPurchaseRequest = {
  phoneNumber: '+12125551234',
  friendlyName: 'Main Support Line'
};
```
