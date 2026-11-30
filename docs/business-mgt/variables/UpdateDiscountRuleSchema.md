[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateDiscountRuleSchema

# Variable: UpdateDiscountRuleSchema

```ts
const UpdateDiscountRuleSchema: ZodObject<UpdateDiscountRule>;
```

Defined in: [src/core/business-mgt/discount-rule.schema.ts:124](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/discount-rule.schema.ts#L124)

Schema for updating an existing discount rule.
All fields optional except id. Fields that carry a default on create
(scope, type, currency, catalogScope, firstOrderOnly, isStackable, priority,
isActive) accept a value but not null. Display placement is set on create only.
