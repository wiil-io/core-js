[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceEventPublication

# Type Alias: ServiceEventPublication

```ts
type ServiceEventPublication = {
  occurrenceKey: string;
  localDate: string;
  venue?:   | {
     name: string;
     address: {
        street: string;
        street2?: string | null;
        city: string;
        state: string;
        country: string;
        postalCode?: string | null;
     };
   }
     | null;
};
```

Defined in: [src/core/business-mgt/service-management/service-location-config.schema.ts:131](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-location-config.schema.ts#L131)

One existing dated occurrence selected for customer-facing event discovery.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="occurrencekey"></a> `occurrenceKey` | `string` | [src/core/business-mgt/service-management/service-location-config.schema.ts:31](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-location-config.schema.ts#L31) |
| <a id="localdate"></a> `localDate` | `string` | [src/core/business-mgt/service-management/service-location-config.schema.ts:32](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-location-config.schema.ts#L32) |
| <a id="venue"></a> `venue?` | \| \{ `name`: `string`; `address`: \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `country`: `string`; `postalCode?`: `string` \| `null`; \}; \} \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:33](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/service-management/service-location-config.schema.ts#L33) |
