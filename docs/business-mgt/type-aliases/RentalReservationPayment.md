[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalReservationPayment

# Type Alias: RentalReservationPayment

```ts
type RentalReservationPayment = {
  rentalCharge: number;
  securityDeposit: number;
  depositStatus: DepositStatus;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:330](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L330)

Rental reservation payment schema.
Captures rental charge and security deposit state for a rental booking.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="rentalcharge"></a> `rentalCharge` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:102](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L102) |
| <a id="securitydeposit"></a> `securityDeposit` | `number` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:103](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L103) |
| <a id="depositstatus"></a> `depositStatus` | [`DepositStatus`](../../type-definitions/enumerations/DepositStatus.md) | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:104](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L104) |
