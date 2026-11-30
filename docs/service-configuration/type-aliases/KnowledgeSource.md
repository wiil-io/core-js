[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / KnowledgeSource

# Type Alias: KnowledgeSource

```ts
type KnowledgeSource = {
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
};
```

Defined in: [src/core/service-configuration/knowledge.schema.ts:121](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L121)

Type definition for Knowledge Source.

Represents a complete knowledge source including all metadata,
content storage, and processing information.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L8) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L10) |
| <a id="name"></a> `name` | `string` | [src/core/service-configuration/knowledge.schema.ts:79](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L79) |
| <a id="sourcetype"></a> `sourceType` | [`KnowledgeTypes`](../../type-definitions/enumerations/KnowledgeTypes.md) | [src/core/service-configuration/knowledge.schema.ts:80](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L80) |
| <a id="request_success"></a> `request_success` | `boolean` | [src/core/service-configuration/knowledge.schema.ts:81](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L81) |
| <a id="processingstatus"></a> `processingStatus` | [`KnowledgeBaseProcessingStatus`](../../type-definitions/enumerations/KnowledgeBaseProcessingStatus.md) | [src/core/service-configuration/knowledge.schema.ts:82](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L82) |
| <a id="content"></a> `content?` | `string` \| `null` | [src/core/service-configuration/knowledge.schema.ts:85](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L85) |
| <a id="prepped_content"></a> `prepped_content?` | `string` \| `null` | [src/core/service-configuration/knowledge.schema.ts:86](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L86) |
| <a id="content_path"></a> `content_path?` | `string` \| `null` | [src/core/service-configuration/knowledge.schema.ts:87](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L87) |
| <a id="prepped_content_path"></a> `prepped_content_path?` | `string` \| `null` | [src/core/service-configuration/knowledge.schema.ts:88](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L88) |
| <a id="original_content_url"></a> `original_content_url?` | `string` \| `null` | [src/core/service-configuration/knowledge.schema.ts:91](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L91) |
| <a id="stored_content_url"></a> `stored_content_url?` | `string` \| `null` | [src/core/service-configuration/knowledge.schema.ts:92](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L92) |
| <a id="prepped_content_url"></a> `prepped_content_url?` | `string` \| `null` | [src/core/service-configuration/knowledge.schema.ts:93](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L93) |
| <a id="content_size"></a> `content_size?` | `number` | [src/core/service-configuration/knowledge.schema.ts:96](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L96) |
| <a id="prepped_content_size"></a> `prepped_content_size?` | `number` | [src/core/service-configuration/knowledge.schema.ts:97](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L97) |
| <a id="storage_tier"></a> `storage_tier` | [`StorageTier`](../../type-definitions/enumerations/StorageTier.md) | [src/core/service-configuration/knowledge.schema.ts:98](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L98) |
| <a id="createdat"></a> `createdAt` | `number` \| `null` | [src/core/service-configuration/knowledge.schema.ts:100](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L100) |
| <a id="last_accessed"></a> `last_accessed?` | `number` | [src/core/service-configuration/knowledge.schema.ts:103](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L103) |
| <a id="access_count"></a> `access_count` | `number` | [src/core/service-configuration/knowledge.schema.ts:104](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L104) |
| <a id="is_compressed"></a> `is_compressed` | `boolean` | [src/core/service-configuration/knowledge.schema.ts:107](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L107) |
| <a id="compression_ratio"></a> `compression_ratio?` | `number` | [src/core/service-configuration/knowledge.schema.ts:108](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L108) |
| <a id="metadata"></a> `metadata` | `Record`\<`string`, `any`\> | [src/core/service-configuration/knowledge.schema.ts:109](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L109) |
| <a id="original_content_type"></a> `original_content_type?` | `string` \| `null` | [src/core/service-configuration/knowledge.schema.ts:111](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L111) |
| <a id="content_hash"></a> `content_hash?` | `string` \| `null` | [src/core/service-configuration/knowledge.schema.ts:112](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/knowledge.schema.ts#L112) |
