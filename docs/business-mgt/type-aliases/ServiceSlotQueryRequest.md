[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceSlotQueryRequest

# Type Alias: ServiceSlotQueryRequest

```ts
type ServiceSlotQueryRequest = {
  serviceId: string;
  localDate: string;
  timezone?: string | null;
  locationId?: string | null;
  providerId?: string | null;
  serviceProviderId?: string | null;
  maxResults: number;
};
```

Defined in: [src/core/business-mgt/service-management/service-slot-query.schema.ts:157](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-slot-query.schema.ts#L157)

Service slot query request schema.
Used to request available appointment slots for a service.

Duration, buffers, capacity, and price are resolved by the platform from the
service, location, and provider configuration; they are not request parameters.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="serviceid"></a> `serviceId` | `string` | [src/core/business-mgt/service-management/service-slot-query.schema.ts:56](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-slot-query.schema.ts#L56) |
| <a id="localdate"></a> `localDate` | `string` | [src/core/business-mgt/service-management/service-slot-query.schema.ts:57](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-slot-query.schema.ts#L57) |
| <a id="timezone"></a> `timezone?` | `string` \| `null` | [src/core/business-mgt/service-management/service-slot-query.schema.ts:58](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-slot-query.schema.ts#L58) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-slot-query.schema.ts:59](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-slot-query.schema.ts#L59) |
| <a id="providerid"></a> `providerId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-slot-query.schema.ts:60](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-slot-query.schema.ts#L60) |
| <a id="serviceproviderid"></a> `serviceProviderId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-slot-query.schema.ts:61](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-slot-query.schema.ts#L61) |
| <a id="maxresults"></a> `maxResults` | `number` | [src/core/business-mgt/service-management/service-slot-query.schema.ts:62](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-slot-query.schema.ts#L62) |
