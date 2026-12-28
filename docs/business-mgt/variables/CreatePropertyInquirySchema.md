[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreatePropertyInquirySchema

# Variable: CreatePropertyInquirySchema

```ts
const CreatePropertyInquirySchema: ZodObject<CreatePropertyInquiry>;
```

Defined in: [src/core/business-mgt/property-management/property-inquiry.schema.ts:111](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/property-management/property-inquiry.schema.ts#L111)

Schema for creating a new property inquiry.

## Remarks

The populated `customer` record is read-only: link the inquirer with `customerId`.
