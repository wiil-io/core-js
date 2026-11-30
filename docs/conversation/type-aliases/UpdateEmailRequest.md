[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / UpdateEmailRequest

# Type Alias: UpdateEmailRequest

```ts
type UpdateEmailRequest = {
  emailConfigurationId?: string;
  configuredEmailAddress?: string;
  templateId?: string;
  to?: {
     email: string;
     name?: string;
  }[];
  cc?:   | {
     email: string;
     name?: string;
   }[]
     | null;
  bcc?:   | {
     email: string;
     name?: string;
   }[]
     | null;
  replyTo?: string | null;
  subject?: string;
  bodyHtml?: string;
  bodyText?: string;
  variables?: Record<string, any>;
  attachments?:   | {
     filename: string;
     content: string;
     contentType: string;
   }[]
     | null;
  scheduledAt?: number;
  serviceConversationConfigId?: string | null;
  status?:   | PENDING
     | SCHEDULED
     | IN_PROGRESS
     | QUEUED
     | SENT
     | RECEIVED
     | DELIVERED
     | OPENED
     | CLICKED
     | BOUNCED
     | FAILED
     | COMPLAINED
     | CANCELLED;
  maxRetries?: number;
  retryDelayMinutes?: number;
  metadata?: Record<string, any>;
  id: string;
};
```

Defined in: [src/core/conversation/outbound-email.schema.ts:166](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L166)

Schema for updating an existing email request.
All fields optional except id (required).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="emailconfigurationid"></a> `emailConfigurationId?` | `string` | [src/core/conversation/outbound-email.schema.ts:103](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L103) |
| <a id="configuredemailaddress"></a> `configuredEmailAddress?` | `string` | [src/core/conversation/outbound-email.schema.ts:104](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L104) |
| <a id="templateid"></a> `templateId?` | `string` | [src/core/conversation/outbound-email.schema.ts:105](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L105) |
| <a id="to"></a> `to?` | \{ `email`: `string`; `name?`: `string`; \}[] | [src/core/conversation/outbound-email.schema.ts:108](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L108) |
| <a id="cc"></a> `cc?` | \| \{ `email`: `string`; `name?`: `string`; \}[] \| `null` | [src/core/conversation/outbound-email.schema.ts:109](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L109) |
| <a id="bcc"></a> `bcc?` | \| \{ `email`: `string`; `name?`: `string`; \}[] \| `null` | [src/core/conversation/outbound-email.schema.ts:110](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L110) |
| <a id="replyto"></a> `replyTo?` | `string` \| `null` | [src/core/conversation/outbound-email.schema.ts:111](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L111) |
| <a id="subject"></a> `subject?` | `string` | [src/core/conversation/outbound-email.schema.ts:114](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L114) |
| <a id="bodyhtml"></a> `bodyHtml?` | `string` | [src/core/conversation/outbound-email.schema.ts:115](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L115) |
| <a id="bodytext"></a> `bodyText?` | `string` | [src/core/conversation/outbound-email.schema.ts:116](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L116) |
| <a id="variables"></a> `variables?` | `Record`\<`string`, `any`\> | [src/core/conversation/outbound-email.schema.ts:117](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L117) |
| <a id="attachments"></a> `attachments?` | \| \{ `filename`: `string`; `content`: `string`; `contentType`: `string`; \}[] \| `null` | [src/core/conversation/outbound-email.schema.ts:118](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L118) |
| <a id="scheduledat"></a> `scheduledAt?` | `number` | [src/core/conversation/outbound-email.schema.ts:121](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L121) |
| <a id="serviceconversationconfigid"></a> `serviceConversationConfigId?` | `string` \| `null` | [src/core/conversation/outbound-email.schema.ts:122](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L122) |
| <a id="status"></a> `status?` | \| [`PENDING`](../../type-definitions/enumerations/EmailStatus.md#pending) \| [`SCHEDULED`](../../type-definitions/enumerations/EmailStatus.md#scheduled) \| [`IN_PROGRESS`](../../type-definitions/enumerations/EmailStatus.md#in_progress) \| [`QUEUED`](../../type-definitions/enumerations/EmailStatus.md#queued) \| [`SENT`](../../type-definitions/enumerations/EmailStatus.md#sent) \| [`RECEIVED`](../../type-definitions/enumerations/EmailStatus.md#received) \| [`DELIVERED`](../../type-definitions/enumerations/EmailStatus.md#delivered) \| [`OPENED`](../../type-definitions/enumerations/EmailStatus.md#opened) \| [`CLICKED`](../../type-definitions/enumerations/EmailStatus.md#clicked) \| [`BOUNCED`](../../type-definitions/enumerations/EmailStatus.md#bounced) \| [`FAILED`](../../type-definitions/enumerations/EmailStatus.md#failed) \| [`COMPLAINED`](../../type-definitions/enumerations/EmailStatus.md#complained) \| [`CANCELLED`](../../type-definitions/enumerations/EmailStatus.md#cancelled) | [src/core/conversation/outbound-email.schema.ts:125](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L125) |
| <a id="maxretries"></a> `maxRetries?` | `number` | [src/core/conversation/outbound-email.schema.ts:128](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L128) |
| <a id="retrydelayminutes"></a> `retryDelayMinutes?` | `number` | [src/core/conversation/outbound-email.schema.ts:130](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L130) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> | [src/core/conversation/outbound-email.schema.ts:133](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L133) |
| <a id="id"></a> `id` | `string` | [src/core/conversation/outbound-email.schema.ts:157](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-email.schema.ts#L157) |
