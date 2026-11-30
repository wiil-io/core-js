[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:134](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L134)

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="party"></a> `party` | \| \{ `reservationId`: `string`; \} \| \{ `walkIn`: \{ `partySize`: `number`; `partyName?`: `string` \| `null`; `customerId?`: `string` \| `null`; \}; \} | `SeatPartySchema` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:29](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L29) |
| <a id="tableplacementids"></a> `tablePlacementIds` | `string`[] | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:30](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L30) |
| <a id="serverid"></a> `serverId?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:32](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L32) |
