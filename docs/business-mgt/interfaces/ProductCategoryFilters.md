[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductCategoryFilters

# Interface: ProductCategoryFilters

Defined in: [src/core/business-mgt/product-management/product-config.schema.ts:383](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L383)

Product category filter options.
 ProductCategoryFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> `search?` | `string` | Text search across name/description | [src/core/business-mgt/product-management/product-config.schema.ts:385](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L385) |
| <a id="parentid"></a> `parentId?` | `string` \| `null` | Filter by parent category ID (null = root categories only) | [src/core/business-mgt/product-management/product-config.schema.ts:387](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L387) |
| <a id="includedescendants"></a> `includeDescendants?` | `boolean` | Whether to include descendant categories in search | [src/core/business-mgt/product-management/product-config.schema.ts:389](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L389) |
| <a id="locationscope"></a> `locationScope?` | [`CategoryLocationScope`](../enumerations/CategoryLocationScope.md) | Filter by location scope | [src/core/business-mgt/product-management/product-config.schema.ts:391](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L391) |
| <a id="agerestricted"></a> `ageRestricted?` | `boolean` | Filter by age-restricted status | [src/core/business-mgt/product-management/product-config.schema.ts:393](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-config.schema.ts#L393) |
