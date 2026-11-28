[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / BusinessLocationCheckInSettingsSchema

# Variable: BusinessLocationCheckInSettingsSchema

```ts
const BusinessLocationCheckInSettingsSchema: ZodObject<BusinessLocationCheckInSettings>;
```

Defined in: [src/core/business-mgt/business-location.schema.ts:183](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L183)

Class check-in settings for a location.
Self check-in from the customer portal is accepted only from a device within
`selfCheckInRadiusMeters` of the location's `coordinates`; a location without
coordinates never offers it.
