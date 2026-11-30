[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / SeatParty

# Type Alias: SeatParty

```ts
type SeatParty = 
  | {
  reservationId: string;
}
  | {
  walkIn: {
     partySize: number;
     partyName?: string | null;
     customerId?: string | null;
  };
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:133](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L133)
