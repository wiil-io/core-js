[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateResourceSchema

# Variable: UpdateResourceSchema

```ts
const UpdateResourceSchema: ZodObject<UpdateResource>;
```

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:493](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L493)

Schema for updating an existing reservation resource.
All fields optional except id. Physical instances are managed through the resource instance
schemas, so instances are neither created nor relinked by a resource update. The supplied
capacity, pricing, and deposit fields are checked against each other and the supplied resource type.
