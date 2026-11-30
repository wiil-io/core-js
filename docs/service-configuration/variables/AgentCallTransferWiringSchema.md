[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / AgentCallTransferWiringSchema

# Variable: AgentCallTransferWiringSchema

```ts
const AgentCallTransferWiringSchema: ZodObject<AgentCallTransferWiring>;
```

Defined in: [src/core/service-configuration/call-transfer-config.schema.ts:47](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/call-transfer-config.schema.ts#L47)

Zod schema for one phone-reachable handover destination an agent is wired to.

## Remarks

Read-only. The wiring is resolved by the platform from the agent's handover policy assignments
and is never supplied when creating or updating an agent. The transfer number lives on the
destination bridge, not on the agent.

## Example

```typescript
const wiring: AgentCallTransferWiring = {
  bridgeId: 'bridge_sales_desk',
  destinationType: HandoverDestinationType.HUMAN_UNIT
};
```
