[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ChecklistCompletion

# Type Alias: ChecklistCompletion

```ts
type ChecklistCompletion = {
  itemId: string;
  completed: boolean;
  completedAt?: number | null;
  completedBy?: string | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:334](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L334)

Checklist completion schema.
Tracks completion of checklist items defined on Resource.checklistTemplate.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="itemid"></a> `itemId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:118](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L118) |
| <a id="completed"></a> `completed` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:119](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L119) |
| <a id="completedat"></a> `completedAt?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:120](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L120) |
| <a id="completedby"></a> `completedBy?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:121](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L121) |
