[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateDiscountRuleSchema

# Variable: UpdateDiscountRuleSchema

```ts
const UpdateDiscountRuleSchema: ZodObject<UpdateDiscountRule>;
```

Defined in: [src/core/business-mgt/discount-rule.schema.ts:124](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/discount-rule.schema.ts#L124)

Schema for updating an existing discount rule.
All fields optional except id. Fields that carry a default on create
(scope, type, currency, catalogScope, firstOrderOnly, isStackable, priority,
isActive) accept a value but not null. Display placement is set on create only.
