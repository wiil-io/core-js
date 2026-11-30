[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CreateTaxRuleSchema

# Variable: CreateTaxRuleSchema

```ts
const CreateTaxRuleSchema: ZodObject<CreateTaxRule>;
```

Defined in: [src/core/business-mgt/tax-rule.schema.ts:119](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/tax-rule.schema.ts#L119)

Schema for creating a new tax rule.
Omits auto-generated fields. Zod drops refinements on omit/partial, so the
rate and effective-window rules are applied again here.
