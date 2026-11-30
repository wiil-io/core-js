[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / MenuItemVariantChannelMapping

# Type Alias: MenuItemVariantChannelMapping

```ts
type MenuItemVariantChannelMapping = {
  externalVariantId: string;
  externalMenuItemId?: string | null;
  businessIntegrationConfigurationId: string;
  businessIntegrationProvider: BusinessIntegrationProvider;
};
```

Defined in: [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:112](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L112)

Menu item variant channel mapping schema.
Maps a menu item variant to its ID on an external platform integration.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="externalvariantid"></a> `externalVariantId` | `string` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:29](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L29) |
| <a id="externalmenuitemid"></a> `externalMenuItemId?` | `string` \| `null` | [src/core/business-mgt/menu-management/menu-item-variant.schema.ts:30](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/menu-management/menu-item-variant.schema.ts#L30) |
| <a id="businessintegrationconfigurationid"></a> `businessIntegrationConfigurationId` | `string` | [src/core/type-definitions/business-definitions.ts:39](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/business-definitions.ts#L39) |
| <a id="businessintegrationprovider"></a> `businessIntegrationProvider` | [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md) | [src/core/type-definitions/business-definitions.ts:40](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/type-definitions/business-definitions.ts#L40) |
