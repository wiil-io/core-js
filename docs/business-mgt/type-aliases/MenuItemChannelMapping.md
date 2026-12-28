[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuItemChannelMapping

# Type Alias: MenuItemChannelMapping

```ts
type MenuItemChannelMapping = {
  externalMenuItemId: string;
  externalCategoryId?: string | null;
  businessIntegrationConfigurationId: string;
  businessIntegrationProvider: BusinessIntegrationProvider;
};
```

Defined in: [src/core/business-mgt/menu-management/menu-config.schema.ts:237](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/menu-management/menu-config.schema.ts#L237)

Menu item channel mapping schema.
Maps a menu item to its ID on an external platform integration.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="externalmenuitemid"></a> `externalMenuItemId` | `string` | [src/core/business-mgt/menu-management/menu-config.schema.ts:49](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/menu-management/menu-config.schema.ts#L49) |
| <a id="externalcategoryid"></a> `externalCategoryId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu-config.schema.ts:50](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/menu-management/menu-config.schema.ts#L50) |
| <a id="businessintegrationconfigurationid"></a> `businessIntegrationConfigurationId` | `string` | [src/core/type-definitions/business-definitions.ts:46](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/business-definitions.ts#L46) |
| <a id="businessintegrationprovider"></a> `businessIntegrationProvider` | [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md) | [src/core/type-definitions/business-definitions.ts:47](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/type-definitions/business-definitions.ts#L47) |
