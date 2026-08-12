[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.87**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / ConversationSummary

# ~~Type Alias: ConversationSummary~~

```ts
type ConversationSummary = {
  summary: string;
  key_points: string[];
  action_items: string[];
  sentiment: ConversationSummarySentiment;
};
```

Defined in: [src/core/conversation/conversation-config.schema.ts:295](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L295)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="summary"></a> `summary` | `string` | [src/core/conversation/conversation-config.schema.ts:42](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L42) |
| <a id="key_points"></a> `key_points` | `string`[] | [src/core/conversation/conversation-config.schema.ts:43](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L43) |
| <a id="action_items"></a> `action_items` | `string`[] | [src/core/conversation/conversation-config.schema.ts:44](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L44) |
| <a id="sentiment"></a> `sentiment` | [`ConversationSummarySentiment`](../../type-definitions/enumerations/ConversationSummarySentiment.md) | [src/core/conversation/conversation-config.schema.ts:45](https://github.com/wiil-io/core-js/blob/a3fbb6877bc211552fb5e6d3fbaa8c1c62241099/src/core/conversation/conversation-config.schema.ts#L45) |

## Deprecated

No longer supported; scheduled for removal in a future major version.
