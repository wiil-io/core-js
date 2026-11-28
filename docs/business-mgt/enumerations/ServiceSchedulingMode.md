[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceSchedulingMode

# Enumeration: ServiceSchedulingMode

Defined in: [src/core/business-mgt/service-management/business-service-config.schema.ts:69](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/business-service-config.schema.ts#L69)

How bookable times are produced for a service.

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="flexible_appointment"></a> `FLEXIBLE_APPOINTMENT` | `"FLEXIBLE_APPOINTMENT"` | Appointment slots are generated from provider and business availability | [src/core/business-mgt/service-management/business-service-config.schema.ts:71](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/business-service-config.schema.ts#L71) |
| <a id="recurring_timetable"></a> `RECURRING_TIMETABLE` | `"RECURRING_TIMETABLE"` | The service publishes repeating weekly occurrences | [src/core/business-mgt/service-management/business-service-config.schema.ts:73](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/business-service-config.schema.ts#L73) |
| <a id="single_event"></a> `SINGLE_EVENT` | `"SINGLE_EVENT"` | The service publishes explicitly dated one-off occurrences | [src/core/business-mgt/service-management/business-service-config.schema.ts:75](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/service-management/business-service-config.schema.ts#L75) |
