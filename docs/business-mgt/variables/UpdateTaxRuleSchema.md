[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateTaxRuleSchema

# Variable: UpdateTaxRuleSchema

```ts
const UpdateTaxRuleSchema: ZodObject<UpdateTaxRule>;
```

Defined in: [src/core/business-mgt/tax-rule.schema.ts:127](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/tax-rule.schema.ts#L127)

Schema for updating an existing tax rule.
All fields optional except id. An update carries only the fields it changes,
so the rate and effective-window rules are checked by the service against the
stored rule with the change applied.
