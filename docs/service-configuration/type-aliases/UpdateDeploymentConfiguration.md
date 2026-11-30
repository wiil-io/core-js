[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDeploymentConfiguration

# Type Alias: UpdateDeploymentConfiguration

```ts
type UpdateDeploymentConfiguration = {
  projectId?: string;
  locationId?: string | null;
  deploymentChannelId?: string;
  deploymentName?: string;
  agentConfigurationId?: string;
  instructionConfigurationId?: string;
  isActive?: boolean;
  widgetFaqs?: string[] | null;
  supportDataCatalog?: boolean;
  id: string;
  provisioningConfigChainId?: string;
};
```

Defined in: [src/core/service-configuration/deployment-config.schema.ts:215](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L215)

Type definition for updating a deployment configuration.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="projectid"></a> `projectId?` | `string` | [src/core/service-configuration/deployment-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L88) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L89) |
| <a id="deploymentchannelid"></a> `deploymentChannelId?` | `string` | [src/core/service-configuration/deployment-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L90) |
| <a id="deploymentname"></a> `deploymentName?` | `string` | [src/core/service-configuration/deployment-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L91) |
| <a id="agentconfigurationid"></a> `agentConfigurationId?` | `string` | [src/core/service-configuration/deployment-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L92) |
| <a id="instructionconfigurationid"></a> `instructionConfigurationId?` | `string` | [src/core/service-configuration/deployment-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L93) |
| <a id="isactive"></a> `isActive?` | `boolean` | [src/core/service-configuration/deployment-config.schema.ts:97](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L97) |
| <a id="widgetfaqs"></a> `widgetFaqs?` | `string`[] \| `null` | [src/core/service-configuration/deployment-config.schema.ts:98](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L98) |
| <a id="supportdatacatalog"></a> `supportDataCatalog?` | `boolean` | [src/core/service-configuration/deployment-config.schema.ts:99](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L99) |
| <a id="id"></a> `id` | `string` | [src/core/service-configuration/deployment-config.schema.ts:208](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L208) |
| <a id="provisioningconfigchainid"></a> `provisioningConfigChainId?` | `string` | [src/core/service-configuration/deployment-config.schema.ts:209](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/deployment-config.schema.ts#L209) |
