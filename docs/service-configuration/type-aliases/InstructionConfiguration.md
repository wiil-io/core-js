[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / InstructionConfiguration

# Type Alias: InstructionConfiguration

```ts
type InstructionConfiguration = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  instructionName: string;
  role: string;
  introductionMessage?: string;
  instructions: string;
  guardrails: string;
  requiredSkills?: string[];
  validationRules?: Record<string, any>;
  serviceId?: string;
  supportedServices: BusinessSupportServices[];
  tools?: string[];
  isTemplate: boolean;
  isPrimary: boolean;
  metadata?: Record<string, any>;
  knowledgeSourceIds: string[];
  knowledgeSources: {
     id: string;
     updatedAt?: number;
     name: string;
     sourceType: KnowledgeTypes;
     request_success: boolean;
     processingStatus: KnowledgeBaseProcessingStatus;
     content?: string | null;
     prepped_content?: string | null;
     content_path?: string | null;
     prepped_content_path?: string | null;
     original_content_url?: string | null;
     stored_content_url?: string | null;
     prepped_content_url?: string | null;
     content_size?: number;
     prepped_content_size?: number;
     storage_tier: StorageTier;
     createdAt: number | null;
     last_accessed?: number;
     access_count: number;
     is_compressed: boolean;
     compression_ratio?: number;
     metadata: Record<string, any>;
     original_content_type?: string | null;
     content_hash?: string | null;
  }[];
  activeDeployments: number;
  isSystemManaged?: boolean | null;
};
```

Defined in: [src/core/service-configuration/instruction-config.schema.ts:105](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L105)

Type definition for Instruction Configuration.

Represents a complete instruction configuration including all metadata,
behavioral guidelines, and knowledge sources.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |
| <a id="instructionname"></a> `instructionName` | `string` | [src/core/service-configuration/instruction-config.schema.ts:80](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L80) |
| <a id="role"></a> `role` | `string` | [src/core/service-configuration/instruction-config.schema.ts:81](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L81) |
| <a id="introductionmessage"></a> `introductionMessage?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:82](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L82) |
| <a id="instructions"></a> `instructions` | `string` | [src/core/service-configuration/instruction-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L83) |
| <a id="guardrails"></a> `guardrails` | `string` | [src/core/service-configuration/instruction-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L84) |
| <a id="requiredskills"></a> `requiredSkills?` | `string`[] | [src/core/service-configuration/instruction-config.schema.ts:85](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L85) |
| <a id="validationrules"></a> `validationRules?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/instruction-config.schema.ts:86](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L86) |
| <a id="serviceid"></a> `serviceId?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L87) |
| <a id="supportedservices"></a> `supportedServices` | [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[] | [src/core/service-configuration/instruction-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L88) |
| <a id="tools"></a> `tools?` | `string`[] | [src/core/service-configuration/instruction-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L89) |
| <a id="istemplate"></a> `isTemplate` | `boolean` | [src/core/service-configuration/instruction-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L90) |
| <a id="isprimary"></a> `isPrimary` | `boolean` | [src/core/service-configuration/instruction-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L91) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/instruction-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L92) |
| <a id="knowledgesourceids"></a> `knowledgeSourceIds` | `string`[] | [src/core/service-configuration/instruction-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L93) |
| <a id="knowledgesources"></a> `knowledgeSources` | \{ `id`: `string`; `updatedAt?`: `number`; `name`: `string`; `sourceType`: [`KnowledgeTypes`](../../type-definitions/enumerations/KnowledgeTypes.md); `request_success`: `boolean`; `processingStatus`: [`KnowledgeBaseProcessingStatus`](../../type-definitions/enumerations/KnowledgeBaseProcessingStatus.md); `content?`: `string` \| `null`; `prepped_content?`: `string` \| `null`; `content_path?`: `string` \| `null`; `prepped_content_path?`: `string` \| `null`; `original_content_url?`: `string` \| `null`; `stored_content_url?`: `string` \| `null`; `prepped_content_url?`: `string` \| `null`; `content_size?`: `number`; `prepped_content_size?`: `number`; `storage_tier`: [`StorageTier`](../../type-definitions/enumerations/StorageTier.md); `createdAt`: `number` \| `null`; `last_accessed?`: `number`; `access_count`: `number`; `is_compressed`: `boolean`; `compression_ratio?`: `number`; `metadata`: `Record`\<`string`, `any`\>; `original_content_type?`: `string` \| `null`; `content_hash?`: `string` \| `null`; \}[] | [src/core/service-configuration/instruction-config.schema.ts:94](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L94) |
| <a id="activedeployments"></a> `activeDeployments` | `number` | [src/core/service-configuration/instruction-config.schema.ts:95](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L95) |
| <a id="issystemmanaged"></a> `isSystemManaged?` | `boolean` \| `null` | [src/core/service-configuration/instruction-config.schema.ts:96](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/instruction-config.schema.ts#L96) |
