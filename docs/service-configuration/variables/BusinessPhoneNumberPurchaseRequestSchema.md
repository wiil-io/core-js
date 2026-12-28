[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / BusinessPhoneNumberPurchaseRequestSchema

# Variable: BusinessPhoneNumberPurchaseRequestSchema

```ts
const BusinessPhoneNumberPurchaseRequestSchema: ZodObject<BusinessPhoneNumberPurchaseRequest>;
```

Defined in: [src/core/service-configuration/phone-number.schema.ts:159](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/phone-number.schema.ts#L159)

Zod schema for a business phone number purchase request.

## Example

```typescript
const request: BusinessPhoneNumberPurchaseRequest = {
  phoneNumber: '+12125551234',
  friendlyName: 'Main Support Line'
};
```
