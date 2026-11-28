[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateBusinessWebsiteKnowledgeSource

# Type Alias: CreateBusinessWebsiteKnowledgeSource

```ts
type CreateBusinessWebsiteKnowledgeSource = {
  name: string;
  sourceType: BUSINESS_WEBSITE;
  websiteUrl: string;
  crawlDepth?: number;
  maxPages?: number;
  merge_strategy?: "merge" | "overwrite";
};
```

Defined in: [src/core/service-configuration/knowledge.schema.ts:192](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/knowledge.schema.ts#L192)

Type definition for the create-business-website-knowledge-source payload.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="name"></a> `name` | `string` | - | [src/core/service-configuration/knowledge.schema.ts:181](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/knowledge.schema.ts#L181) |
| <a id="sourcetype"></a> `sourceType` | [`BUSINESS_WEBSITE`](../../type-definitions/enumerations/KnowledgeTypes.md#business_website) | - | [src/core/service-configuration/knowledge.schema.ts:182](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/knowledge.schema.ts#L182) |
| <a id="websiteurl"></a> `websiteUrl` | `string` | - | [src/core/service-configuration/knowledge.schema.ts:183](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/knowledge.schema.ts#L183) |
| <a id="crawldepth"></a> `crawlDepth?` | `number` | - | [src/core/service-configuration/knowledge.schema.ts:184](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/knowledge.schema.ts#L184) |
| <a id="maxpages"></a> `maxPages?` | `number` | - | [src/core/service-configuration/knowledge.schema.ts:185](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/knowledge.schema.ts#L185) |
| <a id="merge_strategy"></a> `merge_strategy?` | `"merge"` \| `"overwrite"` | `KnowledgeMergeStrategySchema` | [src/core/service-configuration/knowledge.schema.ts:186](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/knowledge.schema.ts#L186) |
