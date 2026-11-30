[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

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

Defined in: src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:133
