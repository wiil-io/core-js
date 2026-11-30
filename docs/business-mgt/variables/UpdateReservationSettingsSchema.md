[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateReservationSettingsSchema

# Variable: UpdateReservationSettingsSchema

```ts
const UpdateReservationSettingsSchema: ZodObject<UpdateReservationSettings>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:267](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L267)

Schema for updating reservation settings.
All fields optional except id. Supplied table, room, and rental sections are partial:
omitted nested fields are left unchanged and no defaults are applied.
