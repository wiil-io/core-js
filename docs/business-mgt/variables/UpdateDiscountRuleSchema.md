[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateDiscountRuleSchema

# Variable: UpdateDiscountRuleSchema

```ts
const UpdateDiscountRuleSchema: ZodObject<UpdateDiscountRule>;
```

Defined in: [src/core/business-mgt/discount-rule.schema.ts:124](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/business-mgt/discount-rule.schema.ts#L124)

Schema for updating an existing discount rule.
All fields optional except id. Fields that carry a default on create
(scope, type, currency, catalogScope, firstOrderOnly, isStackable, priority,
isActive) accept a value but not null. Display placement is set on create only.
