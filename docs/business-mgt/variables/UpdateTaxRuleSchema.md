[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateTaxRuleSchema

# Variable: UpdateTaxRuleSchema

```ts
const UpdateTaxRuleSchema: ZodObject<UpdateTaxRule>;
```

Defined in: [src/core/business-mgt/tax-rule.schema.ts:127](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/tax-rule.schema.ts#L127)

Schema for updating an existing tax rule.
All fields optional except id. An update carries only the fields it changes,
so the rate and effective-window rules are checked by the service against the
stored rule with the change applied.
