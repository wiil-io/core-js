[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / OutboundTemplateFilters

# Interface: OutboundTemplateFilters

Defined in: [src/core/conversation/outbound-template.schema.ts:202](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-template.schema.ts#L202)

Outbound template filter options.
 OutboundTemplateFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> `search?` | `string` | Text search across name/code/description | [src/core/conversation/outbound-template.schema.ts:204](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-template.schema.ts#L204) |
| <a id="channel"></a> `channel?` | [`OutboundTemplateChannel`](../../type-definitions/enumerations/OutboundTemplateChannel.md) | Filter by channel type | [src/core/conversation/outbound-template.schema.ts:206](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-template.schema.ts#L206) |
| <a id="isactive"></a> `isActive?` | `boolean` | Filter by active status | [src/core/conversation/outbound-template.schema.ts:208](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-template.schema.ts#L208) |
| <a id="tags"></a> `tags?` | `string`[] | Filter by tags | [src/core/conversation/outbound-template.schema.ts:210](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-template.schema.ts#L210) |
