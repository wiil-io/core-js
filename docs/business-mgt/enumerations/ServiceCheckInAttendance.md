[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceCheckInAttendance

# Enumeration: ServiceCheckInAttendance

Defined in: [src/core/business-mgt/service-management/service-check-in.schema.ts:37](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-check-in.schema.ts#L37)

Whether a class admits attendees who did not book first. With `open`, checking in to an
occurrence the attendee has no booking for creates the booking and checks it in.

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="booking_required"></a> `BOOKING_REQUIRED` | `"booking_required"` | A booking must exist before check-in; without one the check-in is refused | [src/core/business-mgt/service-management/service-check-in.schema.ts:39](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-check-in.schema.ts#L39) |
| <a id="open"></a> `OPEN` | `"open"` | Checking in creates the booking when there is none | [src/core/business-mgt/service-management/service-check-in.schema.ts:41](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-check-in.schema.ts#L41) |
