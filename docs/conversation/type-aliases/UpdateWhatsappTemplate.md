[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / UpdateWhatsappTemplate

# Type Alias: UpdateWhatsappTemplate

```ts
type UpdateWhatsappTemplate = {
  name?: string;
  code?: string;
  isActive?: boolean;
  description?: string | null;
  variables?: {
     key: string;
     required?: boolean;
     description?: string | null;
     defaultValue?: string | null;
  }[];
  tags?: string[];
  metadata?: Record<string, unknown>;
  channel?: WHATSAPP;
  bodyTemplate?: string;
  id: string;
};
```

Defined in: [src/core/conversation/outbound-template.schema.ts:192](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-template.schema.ts#L192)

Schema for updating an existing WhatsApp template.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="name"></a> `name?` | `string` | [src/core/conversation/outbound-template.schema.ts:54](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-template.schema.ts#L54) |
| <a id="code"></a> `code?` | `string` | [src/core/conversation/outbound-template.schema.ts:55](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-template.schema.ts#L55) |
| <a id="isactive"></a> `isActive?` | `boolean` | [src/core/conversation/outbound-template.schema.ts:57](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-template.schema.ts#L57) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/conversation/outbound-template.schema.ts:58](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-template.schema.ts#L58) |
| <a id="variables"></a> `variables?` | \{ `key`: `string`; `required?`: `boolean`; `description?`: `string` \| `null`; `defaultValue?`: `string` \| `null`; \}[] | [src/core/conversation/outbound-template.schema.ts:59](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-template.schema.ts#L59) |
| <a id="tags"></a> `tags?` | `string`[] | [src/core/conversation/outbound-template.schema.ts:60](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-template.schema.ts#L60) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> | [src/core/conversation/outbound-template.schema.ts:61](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-template.schema.ts#L61) |
| <a id="channel"></a> `channel?` | [`WHATSAPP`](../../type-definitions/enumerations/OutboundTemplateChannel.md#whatsapp) | [src/core/conversation/outbound-template.schema.ts:112](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-template.schema.ts#L112) |
| <a id="bodytemplate"></a> `bodyTemplate?` | `string` | [src/core/conversation/outbound-template.schema.ts:113](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-template.schema.ts#L113) |
| <a id="id"></a> `id` | `string` | [src/core/conversation/outbound-template.schema.ts:174](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/conversation/outbound-template.schema.ts#L174) |
