[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / SeatPartyRequest

# Type Alias: SeatPartyRequest

```ts
type SeatPartyRequest = {
  party:   | {
     reservationId: string;
   }
     | {
     walkIn: {
        partySize: number;
        partyName?: string | null;
        customerId?: string | null;
     };
   };
  tablePlacementIds: string[];
  serverId?: string | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:134](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L134)

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="party"></a> `party` | \| \{ `reservationId`: `string`; \} \| \{ `walkIn`: \{ `partySize`: `number`; `partyName?`: `string` \| `null`; `customerId?`: `string` \| `null`; \}; \} | `SeatPartySchema` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:29](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L29) |
| <a id="tableplacementids"></a> `tablePlacementIds` | `string`[] | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:30](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L30) |
| <a id="serverid"></a> `serverId?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:32](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L32) |
