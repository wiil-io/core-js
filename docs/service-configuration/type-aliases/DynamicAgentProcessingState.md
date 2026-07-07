[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.84**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / DynamicAgentProcessingState

# Type Alias: DynamicAgentProcessingState

```ts
type DynamicAgentProcessingState = {
  status: "pending" | "completed" | "failed" | "in_progress";
  progressPercentage: number;
  message?: string;
};
```

Defined in: [src/core/service-configuration/base-agent-setup.ts:131](https://github.com/wiil-io/core-js/blob/4521ad41802c814feb781bd245fa370931672e1f/src/core/service-configuration/base-agent-setup.ts#L131)

Agent processing state schema for tracking long-running setup operations.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="status"></a> `status` | `"pending"` \| `"completed"` \| `"failed"` \| `"in_progress"` | [src/core/service-configuration/base-agent-setup.ts:101](https://github.com/wiil-io/core-js/blob/4521ad41802c814feb781bd245fa370931672e1f/src/core/service-configuration/base-agent-setup.ts#L101) |
| <a id="progresspercentage"></a> `progressPercentage` | `number` | [src/core/service-configuration/base-agent-setup.ts:102](https://github.com/wiil-io/core-js/blob/4521ad41802c814feb781bd245fa370931672e1f/src/core/service-configuration/base-agent-setup.ts#L102) |
| <a id="message"></a> `message?` | `string` | [src/core/service-configuration/base-agent-setup.ts:103](https://github.com/wiil-io/core-js/blob/4521ad41802c814feb781bd245fa370931672e1f/src/core/service-configuration/base-agent-setup.ts#L103) |
