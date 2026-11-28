[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [type-definitions](../README.md) / SmsStatus

# Enumeration: SmsStatus

Defined in: [src/core/type-definitions/conversation.type.definition.ts:123](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L123)

SMS delivery status for tracking message lifecycle.

Tracks the progression of an outbound SMS from queue through
delivery or failure, updated by carrier delivery reports.

## Remarks

**Status Lifecycle:**
```
QUEUED → SENT → DELIVERED
             ↘ UNDELIVERED
      ↘ FAILED
```

## See

SmsRequestSchema - Uses this for delivery tracking

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="queued"></a> `QUEUED` | `"queued"` | SMS request created, awaiting sending | [src/core/type-definitions/conversation.type.definition.ts:125](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L125) |
| <a id="sent"></a> `SENT` | `"sent"` | SMS successfully submitted to carrier | [src/core/type-definitions/conversation.type.definition.ts:127](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L127) |
| <a id="delivered"></a> `DELIVERED` | `"delivered"` | SMS confirmed delivered to recipient device | [src/core/type-definitions/conversation.type.definition.ts:129](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L129) |
| <a id="failed"></a> `FAILED` | `"failed"` | SMS failed to send due to technical error | [src/core/type-definitions/conversation.type.definition.ts:131](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L131) |
| <a id="undelivered"></a> `UNDELIVERED` | `"undelivered"` | SMS could not be delivered (invalid number, blocked, etc.) | [src/core/type-definitions/conversation.type.definition.ts:133](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/conversation.type.definition.ts#L133) |
