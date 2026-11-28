[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / SmsRequestSchema

# Variable: SmsRequestSchema

```ts
const SmsRequestSchema: ZodObject<SmsRequest>;
```

Defined in: [src/core/conversation/outbound-sms.schema.ts:40](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/conversation/outbound-sms.schema.ts#L40)

SMS request schema.

## Remarks

`status` tracks the request lifecycle with the same values as outbound call requests
(`CallRequestStatus`): pending, scheduled, in_progress, completed, failed, cancelled.
