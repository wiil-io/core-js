[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateTaxRuleSchema

# Variable: UpdateTaxRuleSchema

```ts
const UpdateTaxRuleSchema: ZodObject<UpdateTaxRule>;
```

Defined in: [src/core/business-mgt/tax-rule.schema.ts:127](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/tax-rule.schema.ts#L127)

Schema for updating an existing tax rule.
All fields optional except id. An update carries only the fields it changes,
so the rate and effective-window rules are checked by the service against the
stored rule with the change applied.
