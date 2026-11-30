[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomRatePlan

# Type Alias: RoomRatePlan

```ts
type RoomRatePlan = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  locationId?: string | null;
  code: string;
  name: string;
  description?: string | null;
  currency: string;
  mealPlan?:   | ROOM_ONLY
     | BREAKFAST_INCLUDED
     | HALF_BOARD
     | FULL_BOARD
     | ALL_INCLUSIVE
     | OTHER
     | null;
  cancellationPolicyId?: string | null;
  depositPolicyId?: string | null;
  isRefundable?: boolean | null;
  status: RoomRatePlanStatus;
  channelMappings: {
     externalRatePlanId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
  }[];
};
```

Defined in: [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:58](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L58)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:30](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L30) |
| <a id="code"></a> `code` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:31](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L31) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:32](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L32) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:33](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L33) |
| <a id="currency"></a> `currency` | `string` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:34](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L34) |
| <a id="mealplan"></a> `mealPlan?` | \| [`ROOM_ONLY`](../enumerations/RoomMealPlan.md#room_only) \| [`BREAKFAST_INCLUDED`](../enumerations/RoomMealPlan.md#breakfast_included) \| [`HALF_BOARD`](../enumerations/RoomMealPlan.md#half_board) \| [`FULL_BOARD`](../enumerations/RoomMealPlan.md#full_board) \| [`ALL_INCLUSIVE`](../enumerations/RoomMealPlan.md#all_inclusive) \| [`OTHER`](../enumerations/RoomMealPlan.md#other) \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:35](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L35) |
| <a id="cancellationpolicyid"></a> `cancellationPolicyId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:36](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L36) |
| <a id="depositpolicyid"></a> `depositPolicyId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:37](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L37) |
| <a id="isrefundable"></a> `isRefundable?` | `boolean` \| `null` | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:38](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L38) |
| <a id="status"></a> `status` | [`RoomRatePlanStatus`](../enumerations/RoomRatePlanStatus.md) | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:39](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L39) |
| <a id="channelmappings"></a> `channelMappings` | \{ `externalRatePlanId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] | [src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts:40](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/room-rates/room-rate-plan.schema.ts#L40) |
