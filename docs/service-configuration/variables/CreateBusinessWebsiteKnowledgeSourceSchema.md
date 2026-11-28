[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateBusinessWebsiteKnowledgeSourceSchema

# Variable: CreateBusinessWebsiteKnowledgeSourceSchema

```ts
const CreateBusinessWebsiteKnowledgeSourceSchema: ZodObject<CreateBusinessWebsiteKnowledgeSource>;
```

Defined in: [src/core/service-configuration/knowledge.schema.ts:180](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/knowledge.schema.ts#L180)

Zod schema for creating a knowledge source by crawling a business website.

The platform crawls the site from `websiteUrl`, following links up to `crawlDepth` levels and
processing at most `maxPages` pages, and stores the result as a `BUSINESS_WEBSITE`-type knowledge
source. All storage, processing, tier, and tracking fields are assigned by the system.

## Example

```typescript
const websiteSource: CreateBusinessWebsiteKnowledgeSource = {
  name: 'Company Website',
  sourceType: KnowledgeTypes.BUSINESS_WEBSITE,
  websiteUrl: 'https://www.example.com',
  crawlDepth: 2,
  maxPages: 25,
  merge_strategy: 'merge'
};
```
