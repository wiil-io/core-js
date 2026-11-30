[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreatePropertyInquirySchema

# Variable: CreatePropertyInquirySchema

```ts
const CreatePropertyInquirySchema: ZodObject<CreatePropertyInquiry>;
```

Defined in: [src/core/business-mgt/property-management/property-inquiry.schema.ts:111](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L111)

Schema for creating a new property inquiry.

## Remarks

The populated `customer` record is read-only: link the inquirer with `customerId`.
