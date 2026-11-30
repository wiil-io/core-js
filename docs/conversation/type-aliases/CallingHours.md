[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / CallingHours

# Type Alias: CallingHours

```ts
type CallingHours = {
  startTime: string;
  endTime: string;
  daysOfWeek: number[];
};
```

Defined in: [src/core/conversation/outbound-call.schema.ts:44](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-call.schema.ts#L44)

Calling hours configuration for outbound calls.

This schema represents the **Time Window** configuration:

```
Call Request
     â”‚
     â–¼ restricted by
Calling Hours â† THIS SCHEMA
     â”‚
     â–¼ queued until
Next Available Window
```

Ensures compliance with TCPA regulations and respects customer preferences.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="starttime"></a> `startTime` | `string` | [src/core/conversation/outbound-call.schema.ts:39](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-call.schema.ts#L39) |
| <a id="endtime"></a> `endTime` | `string` | [src/core/conversation/outbound-call.schema.ts:40](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-call.schema.ts#L40) |
| <a id="daysofweek"></a> `daysOfWeek` | `number`[] | [src/core/conversation/outbound-call.schema.ts:41](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/conversation/outbound-call.schema.ts#L41) |

## See

BusinessCallRequestSchema - Uses this for time-restricted campaigns
