[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [type-definitions](../README.md) / ScheduleType

# Enumeration: ScheduleType

Defined in: [src/core/type-definitions/conversation.type.definition.ts:50](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/conversation.type.definition.ts#L50)

Schedule type for outbound call timing configuration.

Determines when and how outbound calls are executed relative
to the call request creation time.

## See

BusinessCallRequestSchema - Uses this for call scheduling

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="immediate"></a> `IMMEDIATE` | `"immediate"` | Execute call as soon as possible within calling hours | [src/core/type-definitions/conversation.type.definition.ts:52](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/conversation.type.definition.ts#L52) |
| <a id="scheduled"></a> `SCHEDULED` | `"scheduled"` | Execute call at specific scheduledAt timestamp | [src/core/type-definitions/conversation.type.definition.ts:54](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/conversation.type.definition.ts#L54) |
| <a id="recurring"></a> `RECURRING` | `"recurring"` | Execute call on recurring schedule based on callingHours | [src/core/type-definitions/conversation.type.definition.ts:56](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/conversation.type.definition.ts#L56) |
