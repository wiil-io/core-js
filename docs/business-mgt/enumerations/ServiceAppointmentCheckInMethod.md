[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceAppointmentCheckInMethod

# Enumeration: ServiceAppointmentCheckInMethod

Defined in: [src/core/business-mgt/service-management/service-check-in.schema.ts:19](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-check-in.schema.ts#L19)

How an attendee was checked in.

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="staff"></a> `STAFF` | `"staff"` | Staff checked the attendee in, for example from the class roster | [src/core/business-mgt/service-management/service-check-in.schema.ts:21](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-check-in.schema.ts#L21) |
| <a id="qr_pass"></a> `QR_PASS` | `"qr_pass"` | The member's QR access pass was scanned at the class | [src/core/business-mgt/service-management/service-check-in.schema.ts:23](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-check-in.schema.ts#L23) |
| <a id="kiosk"></a> `KIOSK` | `"kiosk"` | The attendee, or their guardian, found their name on the location's check-in kiosk | [src/core/business-mgt/service-management/service-check-in.schema.ts:25](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-check-in.schema.ts#L25) |
| <a id="self_portal"></a> `SELF_PORTAL` | `"self_portal"` | The member checked in from the customer portal, at the location | [src/core/business-mgt/service-management/service-check-in.schema.ts:27](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-check-in.schema.ts#L27) |
| <a id="external"></a> `EXTERNAL` | `"external"` | Attendance recorded by the appointment's linked external provider | [src/core/business-mgt/service-management/service-check-in.schema.ts:29](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-check-in.schema.ts#L29) |
