[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / UpdateSmsRequest

# Type Alias: UpdateSmsRequest

```ts
type UpdateSmsRequest = {
  phoneConfigurationId?: string | null;
  to?: string;
  from?: string | null;
  body?: string;
  templateId?: string | null;
  variables?: Record<string, any> | null;
  scheduledAt?: number;
  serviceConversationConfigId?: string | null;
  status?:   | PENDING
     | SCHEDULED
     | IN_PROGRESS
     | COMPLETED
     | FAILED
     | CANCELLED;
  maxRetries?: number;
  retryDelayMinutes?: number;
  metadata?: Record<string, any> | null;
  id: string;
};
```

Defined in: [src/core/conversation/outbound-sms.schema.ts:95](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L95)

Schema for updating an existing SMS request.
All fields optional except id (required).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="phoneconfigurationid"></a> `phoneConfigurationId?` | `string` \| `null` | [src/core/conversation/outbound-sms.schema.ts:41](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L41) |
| <a id="to"></a> `to?` | `string` | [src/core/conversation/outbound-sms.schema.ts:42](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L42) |
| <a id="from"></a> `from?` | `string` \| `null` | [src/core/conversation/outbound-sms.schema.ts:43](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L43) |
| <a id="body"></a> `body?` | `string` | [src/core/conversation/outbound-sms.schema.ts:46](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L46) |
| <a id="templateid"></a> `templateId?` | `string` \| `null` | [src/core/conversation/outbound-sms.schema.ts:47](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L47) |
| <a id="variables"></a> `variables?` | `Record`\<`string`, `any`\> \| `null` | [src/core/conversation/outbound-sms.schema.ts:48](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L48) |
| <a id="scheduledat"></a> `scheduledAt?` | `number` | [src/core/conversation/outbound-sms.schema.ts:51](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L51) |
| <a id="serviceconversationconfigid"></a> `serviceConversationConfigId?` | `string` \| `null` | [src/core/conversation/outbound-sms.schema.ts:52](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L52) |
| <a id="status"></a> `status?` | \| [`PENDING`](../../type-definitions/enumerations/CallRequestStatus.md#pending) \| [`SCHEDULED`](../../type-definitions/enumerations/CallRequestStatus.md#scheduled) \| [`IN_PROGRESS`](../../type-definitions/enumerations/CallRequestStatus.md#in_progress) \| [`COMPLETED`](../../type-definitions/enumerations/CallRequestStatus.md#completed) \| [`FAILED`](../../type-definitions/enumerations/CallRequestStatus.md#failed) \| [`CANCELLED`](../../type-definitions/enumerations/CallRequestStatus.md#cancelled) | [src/core/conversation/outbound-sms.schema.ts:55](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L55) |
| <a id="maxretries"></a> `maxRetries?` | `number` | [src/core/conversation/outbound-sms.schema.ts:58](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L58) |
| <a id="retrydelayminutes"></a> `retryDelayMinutes?` | `number` | [src/core/conversation/outbound-sms.schema.ts:60](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L60) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/conversation/outbound-sms.schema.ts:63](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L63) |
| <a id="id"></a> `id` | `string` | [src/core/conversation/outbound-sms.schema.ts:86](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L86) |
