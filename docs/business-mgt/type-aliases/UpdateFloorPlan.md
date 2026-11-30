[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateFloorPlan

# Type Alias: UpdateFloorPlan

```ts
type UpdateFloorPlan = {
  locationId?: string | null;
  name?: string;
  description?: string;
  imageUrls?: string[] | null;
  isActive?: boolean;
  canvasDimensions?: {
     width: number;
     height: number;
     unit?:   | PX
        | FT
        | M;
  };
  capacity?: number;
  metadata?: Record<string, any> | null;
  id: string;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:98](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L98)

Schema for updating an existing floor plan.
All fields optional except id.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:59](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L59) |
| <a id="name"></a> `name?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:60](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L60) |
| <a id="description"></a> `description?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:61](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L61) |
| <a id="imageurls"></a> `imageUrls?` | `string`[] \| `null` | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:62](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L62) |
| <a id="isactive"></a> `isActive?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:63](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L63) |
| <a id="canvasdimensions"></a> `canvasDimensions?` | \{ `width`: `number`; `height`: `number`; `unit?`: \| [`PX`](../enumerations/CanvasUnit.md#px) \| [`FT`](../enumerations/CanvasUnit.md#ft) \| [`M`](../enumerations/CanvasUnit.md#m); \} | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:64](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L64) |
| `canvasDimensions.width` | `number` | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:39](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L39) |
| `canvasDimensions.height` | `number` | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:40](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L40) |
| `canvasDimensions.unit?` | \| [`PX`](../enumerations/CanvasUnit.md#px) \| [`FT`](../enumerations/CanvasUnit.md#ft) \| [`M`](../enumerations/CanvasUnit.md#m) | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:41](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L41) |
| <a id="capacity"></a> `capacity?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:65](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L65) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:66](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L66) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts:88](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-table-layout.schema.ts#L88) |
