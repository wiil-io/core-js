[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateDiscountRuleSchema

# Variable: UpdateDiscountRuleSchema

```ts
const UpdateDiscountRuleSchema: ZodObject<UpdateDiscountRule>;
```

Defined in: [src/core/business-mgt/discount-rule.schema.ts:124](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/discount-rule.schema.ts#L124)

Schema for updating an existing discount rule.
All fields optional except id. Fields that carry a default on create
(scope, type, currency, catalogScope, firstOrderOnly, isStackable, priority,
isActive) accept a value but not null. Display placement is set on create only.
