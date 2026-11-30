[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceSlotQueryRequestSchema

# Variable: ServiceSlotQueryRequestSchema

```ts
const ServiceSlotQueryRequestSchema: ZodObject<ServiceSlotQueryRequest>;
```

Defined in: [src/core/business-mgt/service-management/service-slot-query.schema.ts:55](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-slot-query.schema.ts#L55)

Service slot query request schema.
Used to request available appointment slots for a service.

Duration, buffers, capacity, and price are resolved by the platform from the
service, location, and provider configuration; they are not request parameters.
