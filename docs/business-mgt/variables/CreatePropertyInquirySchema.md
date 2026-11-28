[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreatePropertyInquirySchema

# Variable: CreatePropertyInquirySchema

```ts
const CreatePropertyInquirySchema: ZodObject<CreatePropertyInquiry>;
```

Defined in: [src/core/business-mgt/property-management/property-inquiry.schema.ts:111](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/property-management/property-inquiry.schema.ts#L111)

Schema for creating a new property inquiry.

## Remarks

The populated `customer` record is read-only: link the inquirer with `customerId`.
