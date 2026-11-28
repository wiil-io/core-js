[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateSection

# Type Alias: UpdateSection

```ts
type UpdateSection = {
  locationId?: string;
  floorPlanId?: string;
  name?: string;
  capacity?: number;
  color?: string;
  isActive?: boolean;
  sortOrder?: number;
  tables?: {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     tableResourceId: string;
     floorPlanSectionId: string;
     number: string;
     x: number;
     y: number;
     width: number;
     height: number;
     shape: TableShape;
     rotation?: number | null;
     minParty: number;
     maxParty: number;
     combinableWith?: string[];
     serverSectionId?: string | null;
  }[];
  geometry?:   | {
     kind: "auto";
   }
     | {
     kind: "rect";
     x: number;
     y: number;
     width: number;
     height: number;
     rotation?: number;
   }
     | {
     kind: "polygon";
     points: {
        x: number;
        y: number;
     }[];
     rotation?: number;
   }
     | null;
  id: string;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-section.schema.ts:194](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-section.schema.ts#L194)

Schema for updating an existing floor plan section.
All fields optional except id.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-section.schema.ts:157](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-section.schema.ts#L157) |
| <a id="floorplanid"></a> `floorPlanId?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-section.schema.ts:158](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-section.schema.ts#L158) |
| <a id="name"></a> `name?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-section.schema.ts:159](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-section.schema.ts#L159) |
| <a id="capacity"></a> `capacity?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-section.schema.ts:160](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-section.schema.ts#L160) |
| <a id="color"></a> `color?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-section.schema.ts:161](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-section.schema.ts#L161) |
| <a id="isactive"></a> `isActive?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-section.schema.ts:162](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-section.schema.ts#L162) |
| <a id="sortorder"></a> `sortOrder?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-section.schema.ts:163](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-section.schema.ts#L163) |
| <a id="tables"></a> `tables?` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `tableResourceId`: `string`; `floorPlanSectionId`: `string`; `number`: `string`; `x`: `number`; `y`: `number`; `width`: `number`; `height`: `number`; `shape`: [`TableShape`](../enumerations/TableShape.md); `rotation?`: `number` \| `null`; `minParty`: `number`; `maxParty`: `number`; `combinableWith?`: `string`[]; `serverSectionId?`: `string` \| `null`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-section.schema.ts:164](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-section.schema.ts#L164) |
| <a id="geometry"></a> `geometry?` | \| \{ `kind`: `"auto"`; \} \| \{ `kind`: `"rect"`; `x`: `number`; `y`: `number`; `width`: `number`; `height`: `number`; `rotation?`: `number`; \} \| \{ `kind`: `"polygon"`; `points`: \{ `x`: `number`; `y`: `number`; \}[]; `rotation?`: `number`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-section.schema.ts:165](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-section.schema.ts#L165) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/reservation-mgt/reservation-section.schema.ts:183](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/reservation-section.schema.ts#L183) |
