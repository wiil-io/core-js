[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / BusinessLocationCheckInSettings

# Type Alias: BusinessLocationCheckInSettings

```ts
type BusinessLocationCheckInSettings = {
  selfCheckInEnabled: boolean;
  selfCheckInRadiusMeters: number;
};
```

Defined in: [src/core/business-mgt/business-location.schema.ts:441](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/business-location.schema.ts#L441)

Class check-in settings for a location.
Self check-in from the customer portal is accepted only from a device within
`selfCheckInRadiusMeters` of the location's `coordinates`; a location without
coordinates never offers it.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="selfcheckinenabled"></a> `selfCheckInEnabled` | `boolean` | [src/core/business-mgt/business-location.schema.ts:184](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/business-location.schema.ts#L184) |
| <a id="selfcheckinradiusmeters"></a> `selfCheckInRadiusMeters` | `number` | [src/core/business-mgt/business-location.schema.ts:186](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/business-location.schema.ts#L186) |
