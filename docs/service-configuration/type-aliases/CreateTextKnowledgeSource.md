[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateTextKnowledgeSource

# Type Alias: CreateTextKnowledgeSource

```ts
type CreateTextKnowledgeSource = {
  name?: string | null;
  content: string;
  metadata?: Record<string, any>;
  merge_strategy?: "merge" | "overwrite";
};
```

Defined in: [src/core/service-configuration/knowledge.schema.ts:151](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/knowledge.schema.ts#L151)

Type definition for the create-text-knowledge-source payload.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="name"></a> `name?` | `string` \| `null` | - | [src/core/service-configuration/knowledge.schema.ts:142](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/knowledge.schema.ts#L142) |
| <a id="content"></a> `content` | `string` | - | [src/core/service-configuration/knowledge.schema.ts:143](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/knowledge.schema.ts#L143) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> | - | [src/core/service-configuration/knowledge.schema.ts:144](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/knowledge.schema.ts#L144) |
| <a id="merge_strategy"></a> `merge_strategy?` | `"merge"` \| `"overwrite"` | `KnowledgeMergeStrategySchema` | [src/core/service-configuration/knowledge.schema.ts:145](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/knowledge.schema.ts#L145) |
