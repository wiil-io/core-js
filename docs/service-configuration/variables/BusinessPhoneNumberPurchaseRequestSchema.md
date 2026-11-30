[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / BusinessPhoneNumberPurchaseRequestSchema

# Variable: BusinessPhoneNumberPurchaseRequestSchema

```ts
const BusinessPhoneNumberPurchaseRequestSchema: ZodObject<BusinessPhoneNumberPurchaseRequest>;
```

Defined in: [src/core/service-configuration/phone-number.schema.ts:159](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/phone-number.schema.ts#L159)

Zod schema for a business phone number purchase request.

## Example

```typescript
const request: BusinessPhoneNumberPurchaseRequest = {
  phoneNumber: '+12125551234',
  friendlyName: 'Main Support Line'
};
```
