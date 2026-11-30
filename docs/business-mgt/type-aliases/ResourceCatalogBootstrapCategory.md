[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ResourceCatalogBootstrapCategory

# Type Alias: ResourceCatalogBootstrapCategory

```ts
type ResourceCatalogBootstrapCategory = {
  localKey: string;
  category: {
     name: string;
     description?: string | null;
     displayOrder?: number | null;
     isActive: boolean;
     placement?: {
        placementIntent: {
           mode:   | "BEGINNING"
              | "END"
              | "KEEP_CURRENT"
              | "BEFORE_ITEM"
              | "AFTER_ITEM"
              | "ABSOLUTE_INDEX";
        };
        anchorItemId?: string | null;
        absoluteIndex?: number | null;
     };
  };
};
```

Defined in: [src/core/business-mgt/reservation-mgt/resource/resource-catalog-bootstrap.schema.ts:109](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/resource-catalog-bootstrap.schema.ts#L109)

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="localkey"></a> `localKey` | `string` | `ResourceCatalogBootstrapReferenceKeySchema` | [src/core/business-mgt/reservation-mgt/resource/resource-catalog-bootstrap.schema.ts:13](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/resource-catalog-bootstrap.schema.ts#L13) |
| <a id="category"></a> `category` | \{ `name`: `string`; `description?`: `string` \| `null`; `displayOrder?`: `number` \| `null`; `isActive`: `boolean`; `placement?`: \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \}; \} | - | [src/core/business-mgt/reservation-mgt/resource/resource-catalog-bootstrap.schema.ts:14](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/resource-catalog-bootstrap.schema.ts#L14) |
| `category.name` | `string` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-category.schema.ts:42](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource-category.schema.ts#L42) |
| `category.description?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-category.schema.ts:43](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource-category.schema.ts#L43) |
| `category.displayOrder?` | `number` \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-category.schema.ts:46](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource-category.schema.ts#L46) |
| `category.isActive` | `boolean` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-category.schema.ts:47](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource-category.schema.ts#L47) |
| `category.placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource-category.schema.ts:83](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource-category.schema.ts#L83) |
| `category.placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L77) |
| `category.placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L24) |
| `category.placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L78) |
| `category.placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/display-order.ts#L79) |
