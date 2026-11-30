[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceProviderTimeOffFilters

# Interface: ServiceProviderTimeOffFilters

Defined in: [src/core/business-mgt/service-management/service-time-off.schema.ts:122](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-time-off.schema.ts#L122)

Service provider time off filter options.
 ServiceProviderTimeOffFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="providerid"></a> `providerId?` | `string` | Filter by provider ID | [src/core/business-mgt/service-management/service-time-off.schema.ts:124](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-time-off.schema.ts#L124) |
| <a id="type"></a> `type?` | [`ServiceProviderTimeOffType`](../../type-definitions/enumerations/ServiceProviderTimeOffType.md) | Filter by time-off type | [src/core/business-mgt/service-management/service-time-off.schema.ts:126](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-time-off.schema.ts#L126) |
| <a id="status"></a> `status?` | [`ServiceProviderTimeOffStatus`](../../type-definitions/enumerations/ServiceProviderTimeOffStatus.md) | Filter by approval status | [src/core/business-mgt/service-management/service-time-off.schema.ts:128](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-time-off.schema.ts#L128) |
| <a id="fromdate"></a> `fromDate?` | `number` | Filter by start date (Unix epoch seconds) | [src/core/business-mgt/service-management/service-time-off.schema.ts:130](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-time-off.schema.ts#L130) |
| <a id="todate"></a> `toDate?` | `number` | Filter by end date (Unix epoch seconds) | [src/core/business-mgt/service-management/service-time-off.schema.ts:132](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-time-off.schema.ts#L132) |
