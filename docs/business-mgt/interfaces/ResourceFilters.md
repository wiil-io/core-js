[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ResourceFilters

# Interface: ResourceFilters

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:521](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L521)

Resource filter options.
 ResourceFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> `search?` | `string` | Text search across resource name and description | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:523](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L523) |
| <a id="locationid"></a> `locationId?` | `string` | Filter by business location ID | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:525](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L525) |
| <a id="resourcetype"></a> `resourceType?` | [`ResourceType`](../../type-definitions/enumerations/ResourceType.md)[] | Filter by resource types | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:527](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L527) |
| <a id="categoryid"></a> `categoryId?` | `string` | Filter by resource category ID | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:529](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L529) |
| <a id="isavailable"></a> `isAvailable?` | `boolean` | Filter by availability status | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:531](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L531) |
| <a id="capacityrange"></a> `capacityRange?` | \{ `min?`: `number`; `max?`: `number`; \} | Filter by supported capacity range | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:533](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L533) |
| `capacityRange.min?` | `number` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:533](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L533) |
| `capacityRange.max?` | `number` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:533](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L533) |
| <a id="location"></a> `location?` | `string` | Filter by physical location label | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:535](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L535) |
| <a id="amenities"></a> `amenities?` | `string`[] | Filter by required amenities | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:537](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L537) |
| <a id="pricerange"></a> `priceRange?` | \{ `min?`: `number`; `max?`: `number`; \} | Filter by pricing range | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:539](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L539) |
| `priceRange.min?` | `number` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:539](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L539) |
| `priceRange.max?` | `number` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:539](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L539) |
