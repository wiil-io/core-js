[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / FloorSectionView

# Type Alias: FloorSectionView

```ts
type FloorSectionView = {
  sectionId: string;
  name: string;
  color: string | null;
  isActive: boolean;
  tables: {
     tablePlacementId: string;
     number: string;
     sectionId: string;
     minParty: number;
     maxParty: number;
     combinableWith: string[];
     serverSectionId: string | null;
     state: FloorTableState;
     hold:   | {
        reservationId: string;
        partyName: string | null;
        partySize: number;
        at: number;
      }
        | null;
     tab:   | {
        tabId: string;
        guestCount: number | null;
        openedAt: number;
        serverId: string | null;
        reservationId: string | null;
      }
        | null;
     since: number | null;
     reason: string | null;
  }[];
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:141](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L141)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="sectionid"></a> `sectionId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:103](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L103) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:104](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L104) |
| <a id="color"></a> `color` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:105](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L105) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:106](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L106) |
| <a id="tables"></a> `tables` | \{ `tablePlacementId`: `string`; `number`: `string`; `sectionId`: `string`; `minParty`: `number`; `maxParty`: `number`; `combinableWith`: `string`[]; `serverSectionId`: `string` \| `null`; `state`: [`FloorTableState`](../enumerations/FloorTableState.md); `hold`: \| \{ `reservationId`: `string`; `partyName`: `string` \| `null`; `partySize`: `number`; `at`: `number`; \} \| `null`; `tab`: \| \{ `tabId`: `string`; `guestCount`: `number` \| `null`; `openedAt`: `number`; `serverId`: `string` \| `null`; `reservationId`: `string` \| `null`; \} \| `null`; `since`: `number` \| `null`; `reason`: `string` \| `null`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:107](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L107) |
