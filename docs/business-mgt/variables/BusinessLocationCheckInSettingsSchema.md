[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / BusinessLocationCheckInSettingsSchema

# Variable: BusinessLocationCheckInSettingsSchema

```ts
const BusinessLocationCheckInSettingsSchema: ZodObject<BusinessLocationCheckInSettings>;
```

Defined in: [src/core/business-mgt/business-location.schema.ts:183](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L183)

Class check-in settings for a location.
Self check-in from the customer portal is accepted only from a device within
`selfCheckInRadiusMeters` of the location's `coordinates`; a location without
coordinates never offers it.
