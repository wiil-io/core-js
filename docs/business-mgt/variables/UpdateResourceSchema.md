[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateResourceSchema

# Variable: UpdateResourceSchema

```ts
const UpdateResourceSchema: ZodObject<UpdateResource>;
```

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:493](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L493)

Schema for updating an existing reservation resource.
All fields optional except id. Physical instances are managed through the resource instance
schemas, so instances are neither created nor relinked by a resource update. The supplied
capacity, pricing, and deposit fields are checked against each other and the supplied resource type.
