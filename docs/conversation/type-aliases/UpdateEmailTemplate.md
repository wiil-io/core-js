[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / UpdateEmailTemplate

# Type Alias: UpdateEmailTemplate

```ts
type UpdateEmailTemplate = {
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
  channel?: EMAIL;
  subjectTemplate?: string;
  bodyHtmlTemplate?: string;
  bodyTextTemplate?: string | null;
  defaultReplyTo?: string | null;
  id: string;
};
```

Defined in: [src/core/conversation/outbound-template.schema.ts:190](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L190)

Schema for updating an existing email template.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="name"></a> `name?` | `string` | [src/core/conversation/outbound-template.schema.ts:54](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L54) |
| <a id="code"></a> `code?` | `string` | [src/core/conversation/outbound-template.schema.ts:55](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L55) |
| <a id="isactive"></a> `isActive?` | `boolean` | [src/core/conversation/outbound-template.schema.ts:57](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L57) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/conversation/outbound-template.schema.ts:58](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L58) |
| <a id="variables"></a> `variables?` | \{ `key`: `string`; `required?`: `boolean`; `description?`: `string` \| `null`; `defaultValue?`: `string` \| `null`; \}[] | [src/core/conversation/outbound-template.schema.ts:59](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L59) |
| <a id="tags"></a> `tags?` | `string`[] | [src/core/conversation/outbound-template.schema.ts:60](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L60) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> | [src/core/conversation/outbound-template.schema.ts:61](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L61) |
| <a id="channel"></a> `channel?` | [`EMAIL`](../../type-definitions/enumerations/OutboundTemplateChannel.md#email) | [src/core/conversation/outbound-template.schema.ts:81](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L81) |
| <a id="subjecttemplate"></a> `subjectTemplate?` | `string` | [src/core/conversation/outbound-template.schema.ts:82](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L82) |
| <a id="bodyhtmltemplate"></a> `bodyHtmlTemplate?` | `string` | [src/core/conversation/outbound-template.schema.ts:83](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L83) |
| <a id="bodytexttemplate"></a> `bodyTextTemplate?` | `string` \| `null` | [src/core/conversation/outbound-template.schema.ts:84](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L84) |
| <a id="defaultreplyto"></a> `defaultReplyTo?` | `string` \| `null` | [src/core/conversation/outbound-template.schema.ts:85](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L85) |
| <a id="id"></a> `id` | `string` | [src/core/conversation/outbound-template.schema.ts:160](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/conversation/outbound-template.schema.ts#L160) |
