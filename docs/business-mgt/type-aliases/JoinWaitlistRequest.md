[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / JoinWaitlistRequest

# Type Alias: JoinWaitlistRequest

```ts
type JoinWaitlistRequest = {
  locationId: string;
  partySize: number;
  partyName?: string | null;
  customerId?: string | null;
  time?: number;
  notes?: string | null;
};
```

Defined in: src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:137

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId` | `string` | src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:53 |
| <a id="partysize"></a> `partySize` | `number` | src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:54 |
| <a id="partyname"></a> `partyName?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:55 |
| <a id="customerid"></a> `customerId?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:56 |
| <a id="time"></a> `time?` | `number` | src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:57 |
| <a id="notes"></a> `notes?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:58 |
