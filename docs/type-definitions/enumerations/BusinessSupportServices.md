[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [type-definitions](../README.md) / BusinessSupportServices

# Enumeration: BusinessSupportServices

Defined in: [src/core/type-definitions/account-definitions.ts:70](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/account-definitions.ts#L70)

Business support services enumeration.

Defines the types of business support services available in the platform
for organizations to enable specific industry-focused features.

## Example

```typescript
const enabledServices: BusinessSupportServices[] = [
  BusinessSupportServices.APPOINTMENT_MANAGEMENT
];
```

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="appointment_management"></a> `APPOINTMENT_MANAGEMENT` | `"appointment_management"` | Appointment scheduling and management functionality | [src/core/type-definitions/account-definitions.ts:72](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/account-definitions.ts#L72) |
| <a id="menu_order_management"></a> `MENU_ORDER_MANAGEMENT` | `"menu_order_management"` | Restaurant menu and food order management functionality | [src/core/type-definitions/account-definitions.ts:74](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/account-definitions.ts#L74) |
| <a id="product_order_management"></a> `PRODUCT_ORDER_MANAGEMENT` | `"product_order_management"` | E-commerce product order management functionality | [src/core/type-definitions/account-definitions.ts:76](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/account-definitions.ts#L76) |
| <a id="table_reservation_management"></a> `TABLE_RESERVATION_MANAGEMENT` | `"table_reservation_management"` | Table reservation management functionality | [src/core/type-definitions/account-definitions.ts:78](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/account-definitions.ts#L78) |
| <a id="room_reservation_management"></a> `ROOM_RESERVATION_MANAGEMENT` | `"room_reservation_management"` | Room reservation management functionality | [src/core/type-definitions/account-definitions.ts:80](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/account-definitions.ts#L80) |
| <a id="rental_reservation_management"></a> `RENTAL_RESERVATION_MANAGEMENT` | `"rental_reservation_management"` | Rental reservation management functionality | [src/core/type-definitions/account-definitions.ts:82](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/account-definitions.ts#L82) |
| <a id="reservation_management"></a> `RESERVATION_MANAGEMENT` | `"reservation_management"` | Combined reservation management functionality; still carried by existing organizations | [src/core/type-definitions/account-definitions.ts:84](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/account-definitions.ts#L84) |
| <a id="property_management"></a> `PROPERTY_MANAGEMENT` | `"property_management"` | Property listing and rental management functionality | [src/core/type-definitions/account-definitions.ts:86](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/account-definitions.ts#L86) |
| <a id="membership_management"></a> `MEMBERSHIP_MANAGEMENT` | `"membership_management"` | Membership and subscription management functionality | [src/core/type-definitions/account-definitions.ts:88](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/account-definitions.ts#L88) |
| <a id="none"></a> `NONE` | `"none"` | No business support services enabled | [src/core/type-definitions/account-definitions.ts:90](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/account-definitions.ts#L90) |
