[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ChecklistTemplateItem

# Type Alias: ChecklistTemplateItem

```ts
type ChecklistTemplateItem = {
  id: string;
  label: string;
  required: boolean;
  phase: "both" | "pickup" | "return";
};
```

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:292](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L292)

Checklist template item schema.
Defines a pickup or return inspection item used by rental reservations.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:286](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L286) |
| <a id="label"></a> `label` | `string` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:287](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L287) |
| <a id="required"></a> `required` | `boolean` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:288](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L288) |
| <a id="phase"></a> `phase` | `"both"` \| `"pickup"` \| `"return"` | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:289](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L289) |
