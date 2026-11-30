[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalReservationFilters

# Interface: RentalReservationFilters

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:350](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L350)

Rental reservation filter options.
 RentalReservationFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> `search?` | `string` | Text search across rental reservation fields | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:352](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L352) |
| <a id="locationid"></a> `locationId?` | `string` | Filter by business location ID | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:354](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L354) |
| <a id="channelid"></a> `channelId?` | `string` | Filter by booking channel ID | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:356](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L356) |
| <a id="customerid"></a> `customerId?` | `string` | Filter by customer ID | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:358](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L358) |
| <a id="resourceid"></a> `resourceId?` | `string` | Filter by rental resource ID | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:360](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L360) |
| <a id="pricingoptionid"></a> `pricingOptionId?` | `string`[] | Filter by selected fixed-price option IDs | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:362](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L362) |
| <a id="status"></a> `status?` | [`RentalReservationStatus`](../enumerations/RentalReservationStatus.md)[] | Filter by rental reservation statuses | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:364](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L364) |
| <a id="depositstatus"></a> `depositStatus?` | [`DepositStatus`](../../type-definitions/enumerations/DepositStatus.md)[] | Filter by security deposit statuses | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:366](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L366) |
| <a id="daterange"></a> `dateRange?` | \{ `start?`: `number`; `end?`: `number`; \} | Filter by rental start timestamp range | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:368](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L368) |
| `dateRange.start?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:368](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L368) |
| `dateRange.end?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:368](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L368) |
| <a id="enddaterange"></a> `endDateRange?` | \{ `start?`: `number`; `end?`: `number`; \} | Filter by scheduled return (endAt) timestamp range, inclusive; not actualReturnAt | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:370](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L370) |
| `endDateRange.start?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:370](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L370) |
| `endDateRange.end?` | `number` | - | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:370](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L370) |
| <a id="returned"></a> `returned?` | `boolean` | true: actualReturnAt is recorded; false: actualReturnAt is absent. Omit for both. | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:372](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L372) |
| <a id="externalsource"></a> `externalSource?` | `string` | Filter by external source platform | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:374](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L374) |
