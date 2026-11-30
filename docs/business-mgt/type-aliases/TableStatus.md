[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / TableStatus

# Type Alias: TableStatus

```ts
type TableStatus = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  locationId: string;
  tablePlacementId: string;
  state: OUT_OF_SERVICE;
  since: number;
  reason: string | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:131](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L131)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L10) |
| <a id="tableplacementid"></a> `tablePlacementId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:11](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L11) |
| <a id="state"></a> `state` | [`OUT_OF_SERVICE`](../enumerations/TableStatusState.md#out_of_service) | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:12](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L12) |
| <a id="since"></a> `since` | `number` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:13](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L13) |
| <a id="reason"></a> `reason` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:14](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L14) |
