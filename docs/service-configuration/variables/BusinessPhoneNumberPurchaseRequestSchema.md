[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / BusinessPhoneNumberPurchaseRequestSchema

# Variable: BusinessPhoneNumberPurchaseRequestSchema

```ts
const BusinessPhoneNumberPurchaseRequestSchema: ZodObject<BusinessPhoneNumberPurchaseRequest>;
```

Defined in: [src/core/service-configuration/phone-number.schema.ts:159](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/phone-number.schema.ts#L159)

Zod schema for a business phone number purchase request.

## Example

```typescript
const request: BusinessPhoneNumberPurchaseRequest = {
  phoneNumber: '+12125551234',
  friendlyName: 'Main Support Line'
};
```
