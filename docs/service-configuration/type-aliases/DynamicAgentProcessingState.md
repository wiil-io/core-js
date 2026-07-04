[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.82**](../../README.md)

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

Defined in: [src/core/service-configuration/base-agent-setup.ts:131](https://github.com/wiil-io/core-js/blob/bd0438e448b90642f1094f636002cc284d0a5bd6/src/core/service-configuration/base-agent-setup.ts#L131)

Agent processing state schema for tracking long-running setup operations.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="status"></a> `status` | `"pending"` \| `"completed"` \| `"failed"` \| `"in_progress"` | [src/core/service-configuration/base-agent-setup.ts:101](https://github.com/wiil-io/core-js/blob/bd0438e448b90642f1094f636002cc284d0a5bd6/src/core/service-configuration/base-agent-setup.ts#L101) |
| <a id="progresspercentage"></a> `progressPercentage` | `number` | [src/core/service-configuration/base-agent-setup.ts:102](https://github.com/wiil-io/core-js/blob/bd0438e448b90642f1094f636002cc284d0a5bd6/src/core/service-configuration/base-agent-setup.ts#L102) |
| <a id="message"></a> `message?` | `string` | [src/core/service-configuration/base-agent-setup.ts:103](https://github.com/wiil-io/core-js/blob/bd0438e448b90642f1094f636002cc284d0a5bd6/src/core/service-configuration/base-agent-setup.ts#L103) |
