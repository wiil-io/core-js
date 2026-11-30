[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalReAssignment

# Type Alias: RentalReAssignment

```ts
type RentalReAssignment = {
  reservationId: string;
  toRentalInstanceId: string;
  fromRentalInstanceId?: string | null;
  reason?: string | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:340](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L340)

Schema for reassigning a rental reservation to a different rental instance.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="reservationid"></a> `reservationId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:320](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L320) |
| <a id="torentalinstanceid"></a> `toRentalInstanceId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:321](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L321) |
| <a id="fromrentalinstanceid"></a> `fromRentalInstanceId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:322](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L322) |
| <a id="reason"></a> `reason?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:323](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L323) |
