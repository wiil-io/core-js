[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreatePropertyInquirySchema

# Variable: CreatePropertyInquirySchema

```ts
const CreatePropertyInquirySchema: ZodObject<CreatePropertyInquiry>;
```

Defined in: [src/core/business-mgt/property-management/property-inquiry.schema.ts:111](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-inquiry.schema.ts#L111)

Schema for creating a new property inquiry.

## Remarks

The populated `customer` record is read-only: link the inquirer with `customerId`.
