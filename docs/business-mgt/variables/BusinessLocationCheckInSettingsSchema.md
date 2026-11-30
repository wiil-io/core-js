[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / BusinessLocationCheckInSettingsSchema

# Variable: BusinessLocationCheckInSettingsSchema

```ts
const BusinessLocationCheckInSettingsSchema: ZodObject<BusinessLocationCheckInSettings>;
```

Defined in: [src/core/business-mgt/business-location.schema.ts:183](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L183)

Class check-in settings for a location.
Self check-in from the customer portal is accepted only from a device within
`selfCheckInRadiusMeters` of the location's `coordinates`; a location without
coordinates never offers it.
