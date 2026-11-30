[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateResourceSchema

# Variable: UpdateResourceSchema

```ts
const UpdateResourceSchema: ZodObject<UpdateResource>;
```

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:493](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L493)

Schema for updating an existing reservation resource.
All fields optional except id. Physical instances are managed through the resource instance
schemas, so instances are neither created nor relinked by a resource update. The supplied
capacity, pricing, and deposit fields are checked against each other and the supplied resource type.
