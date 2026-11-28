[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / BusinessPhoneNumberPurchaseRequestSchema

# Variable: BusinessPhoneNumberPurchaseRequestSchema

```ts
const BusinessPhoneNumberPurchaseRequestSchema: ZodObject<BusinessPhoneNumberPurchaseRequest>;
```

Defined in: [src/core/service-configuration/phone-number.schema.ts:159](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/phone-number.schema.ts#L159)

Zod schema for a business phone number purchase request.

## Example

```typescript
const request: BusinessPhoneNumberPurchaseRequest = {
  phoneNumber: '+12125551234',
  friendlyName: 'Main Support Line'
};
```
