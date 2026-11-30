[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateReservationSettingsSchema

# Variable: UpdateReservationSettingsSchema

```ts
const UpdateReservationSettingsSchema: ZodObject<UpdateReservationSettings>;
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:267](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L267)

Schema for updating reservation settings.
All fields optional except id. Supplied table, room, and rental sections are partial:
omitted nested fields are left unchanged and no defaults are applied.
