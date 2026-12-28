[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:133](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L133)
