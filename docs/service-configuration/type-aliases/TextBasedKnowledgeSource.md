[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.84**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / TextBasedKnowledgeSource

# Type Alias: TextBasedKnowledgeSource

```ts
type TextBasedKnowledgeSource = {
  name?: string | null;
  content: string;
};
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:133](https://github.com/wiil-io/core-js/blob/4521ad41802c814feb781bd245fa370931672e1f/src/core/service-configuration/base-agent-setup.ts#L133)

Text-based knowledge source schema.
Used to create a new knowledge source from raw text during a web agent update.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="name"></a> `name?` | `string` \| `null` | [src/core/service-configuration/base-agent-setup.ts:22](https://github.com/wiil-io/core-js/blob/4521ad41802c814feb781bd245fa370931672e1f/src/core/service-configuration/base-agent-setup.ts#L22) |
| <a id="content"></a> `content` | `string` | [src/core/service-configuration/base-agent-setup.ts:23](https://github.com/wiil-io/core-js/blob/4521ad41802c814feb781bd245fa370931672e1f/src/core/service-configuration/base-agent-setup.ts#L23) |
