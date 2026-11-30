[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceSlotQueryRequestSchema

# Variable: ServiceSlotQueryRequestSchema

```ts
const ServiceSlotQueryRequestSchema: ZodObject<ServiceSlotQueryRequest>;
```

Defined in: [src/core/business-mgt/service-management/service-slot-query.schema.ts:55](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-slot-query.schema.ts#L55)

Service slot query request schema.
Used to request available appointment slots for a service.

Duration, buffers, capacity, and price are resolved by the platform from the
service, location, and provider configuration; they are not request parameters.
