[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateReservationSettingsSchema

# Variable: UpdateReservationSettingsSchema

```ts
const UpdateReservationSettingsSchema: ZodObject<UpdateReservationSettings>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:275](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L275)

Schema for updating reservation settings.
All fields optional except id. Supplied table, room, and rental sections are partial:
omitted nested fields are left unchanged and no defaults are applied.
