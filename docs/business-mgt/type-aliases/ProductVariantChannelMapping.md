[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ProductVariantChannelMapping

# Type Alias: ProductVariantChannelMapping

```ts
type ProductVariantChannelMapping = {
  externalVariantId: string;
  externalProductId?: string | null;
  externalInventoryItemId?: string | null;
  businessIntegrationConfigurationId: string;
  businessIntegrationProvider: BusinessIntegrationProvider;
};
```

Defined in: [src/core/business-mgt/product-management/product-variant.schema.ts:161](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L161)

Product variant channel mapping schema.
Maps variants to external platform identifiers for multi-channel synchronization.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="externalvariantid"></a> `externalVariantId` | `string` | [src/core/business-mgt/product-management/product-variant.schema.ts:35](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L35) |
| <a id="externalproductid"></a> `externalProductId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:36](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L36) |
| <a id="externalinventoryitemid"></a> `externalInventoryItemId?` | `string` \| `null` | [src/core/business-mgt/product-management/product-variant.schema.ts:37](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/product-management/product-variant.schema.ts#L37) |
| <a id="businessintegrationconfigurationid"></a> `businessIntegrationConfigurationId` | `string` | [src/core/type-definitions/business-definitions.ts:39](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/type-definitions/business-definitions.ts#L39) |
| <a id="businessintegrationprovider"></a> `businessIntegrationProvider` | [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md) | [src/core/type-definitions/business-definitions.ts:40](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/type-definitions/business-definitions.ts#L40) |
