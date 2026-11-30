[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateChainDeploymentConfiguration

# Type Alias: CreateChainDeploymentConfiguration

```ts
type CreateChainDeploymentConfiguration = {
  projectId: string;
  locationId?: string | null;
  deploymentChannelId: string;
  deploymentName?: string;
  agentConfigurationId: string;
  instructionConfigurationId: string;
  isActive?: boolean;
  widgetFaqs?: string[] | null;
  supportDataCatalog?: boolean;
  provisioningConfigChainId: string;
  deploymentStatus: PENDING;
  provisioningType?:   | DIRECT
     | CHAINED;
};
```

Defined in: [src/core/service-configuration/deployment-config.schema.ts:190](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L190)

Type definition for creating a chained deployment configuration.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="projectid"></a> `projectId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L88) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/service-configuration/deployment-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L89) |
| <a id="deploymentchannelid"></a> `deploymentChannelId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L90) |
| <a id="deploymentname"></a> `deploymentName?` | `string` | [src/core/service-configuration/deployment-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L91) |
| <a id="agentconfigurationid"></a> `agentConfigurationId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L92) |
| <a id="instructionconfigurationid"></a> `instructionConfigurationId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L93) |
| <a id="isactive"></a> `isActive?` | `boolean` | [src/core/service-configuration/deployment-config.schema.ts:97](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L97) |
| <a id="widgetfaqs"></a> `widgetFaqs?` | `string`[] \| `null` | [src/core/service-configuration/deployment-config.schema.ts:98](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L98) |
| <a id="supportdatacatalog"></a> `supportDataCatalog?` | `boolean` | [src/core/service-configuration/deployment-config.schema.ts:99](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L99) |
| <a id="provisioningconfigchainid"></a> `provisioningConfigChainId` | `string` | [src/core/service-configuration/deployment-config.schema.ts:182](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L182) |
| <a id="deploymentstatus"></a> `deploymentStatus` | [`PENDING`](../../type-definitions/enumerations/DeploymentStatus.md#pending) | [src/core/service-configuration/deployment-config.schema.ts:183](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L183) |
| <a id="provisioningtype"></a> `provisioningType?` | \| [`DIRECT`](../../type-definitions/enumerations/DeploymentProvisioningType.md#direct) \| [`CHAINED`](../../type-definitions/enumerations/DeploymentProvisioningType.md#chained) | [src/core/service-configuration/deployment-config.schema.ts:184](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/deployment-config.schema.ts#L184) |
