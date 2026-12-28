[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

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

Defined in: [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:133](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L133)
