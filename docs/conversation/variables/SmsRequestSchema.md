[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / SmsRequestSchema

# Variable: SmsRequestSchema

```ts
const SmsRequestSchema: ZodObject<SmsRequest>;
```

Defined in: [src/core/conversation/outbound-sms.schema.ts:40](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/conversation/outbound-sms.schema.ts#L40)

SMS request schema.

## Remarks

`status` tracks the request lifecycle with the same values as outbound call requests
(`CallRequestStatus`): pending, scheduled, in_progress, completed, failed, cancelled.
