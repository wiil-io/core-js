[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ModifierOptionChannelMapping

# Type Alias: ModifierOptionChannelMapping

```ts
type ModifierOptionChannelMapping = {
  externalModifierOptionId: string;
  externalModifierGroupId?: string | null;
  businessIntegrationConfigurationId: string;
  businessIntegrationProvider: BusinessIntegrationProvider;
};
```

Defined in: [src/core/business-mgt/menu-management/modifier.schema.ts:402](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/modifier.schema.ts#L402)

Modifier option channel mapping schema.
Maps a modifier option to its ID on an external platform integration.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="externalmodifieroptionid"></a> `externalModifierOptionId` | `string` | [src/core/business-mgt/menu-management/modifier.schema.ts:46](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/modifier.schema.ts#L46) |
| <a id="externalmodifiergroupid"></a> `externalModifierGroupId?` | `string` \| `null` | [src/core/business-mgt/menu-management/modifier.schema.ts:47](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/menu-management/modifier.schema.ts#L47) |
| <a id="businessintegrationconfigurationid"></a> `businessIntegrationConfigurationId` | `string` | [src/core/type-definitions/business-definitions.ts:39](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/business-definitions.ts#L39) |
| <a id="businessintegrationprovider"></a> `businessIntegrationProvider` | [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md) | [src/core/type-definitions/business-definitions.ts:40](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/business-definitions.ts#L40) |
