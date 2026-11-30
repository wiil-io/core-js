[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateMenuPricingRule

# Type Alias: UpdateMenuPricingRule

```ts
type UpdateMenuPricingRule = {
  locationId?: string | null;
  name?: string;
  channelMappings?:   | {
     externalPricingRuleId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  discountId?: string;
  condition?: {
     menuSetId: string;
     daysOfWeek?: number[];
     startMinute?: number;
     endMinute?: number;
     customerSegmentIds?: string[];
     channel?:   | ALL
        | DIRECT
        | ONLINE
        | PHONE
        | WALK_IN;
  };
  effectiveFrom?: number | null;
  effectiveTo?: number | null;
  isActive?: boolean;
  placement?: {
     placementIntent: {
        mode:   | "BEGINNING"
           | "END"
           | "KEEP_CURRENT"
           | "BEFORE_ITEM"
           | "AFTER_ITEM"
           | "ABSOLUTE_INDEX";
     };
     anchorItemId?: string | null;
     absoluteIndex?: number | null;
  };
  id: string;
};
```

Defined in: [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:108](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L108)

Schema for updating an existing menu pricing rule.
All fields optional except id; omitted fields are left unchanged.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | - | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:55](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L55) |
| <a id="name"></a> `name?` | `string` | - | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:56](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L56) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalPricingRuleId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:57](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L57) |
| <a id="discountid"></a> `discountId?` | `string` | - | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:58](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L58) |
| <a id="condition"></a> `condition?` | \{ `menuSetId`: `string`; `daysOfWeek?`: `number`[]; `startMinute?`: `number`; `endMinute?`: `number`; `customerSegmentIds?`: `string`[]; `channel?`: \| [`ALL`](../../type-definitions/enumerations/PricingChannel.md#all) \| [`DIRECT`](../../type-definitions/enumerations/PricingChannel.md#direct) \| [`ONLINE`](../../type-definitions/enumerations/PricingChannel.md#online) \| [`PHONE`](../../type-definitions/enumerations/PricingChannel.md#phone) \| [`WALK_IN`](../../type-definitions/enumerations/PricingChannel.md#walk_in); \} | - | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:59](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L59) |
| `condition.menuSetId` | `string` | - | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:32](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L32) |
| `condition.daysOfWeek?` | `number`[] | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:52](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L52) |
| `condition.startMinute?` | `number` | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:53](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L53) |
| `condition.endMinute?` | `number` | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:54](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L54) |
| `condition.customerSegmentIds?` | `string`[] | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:55](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L55) |
| `condition.channel?` | \| [`ALL`](../../type-definitions/enumerations/PricingChannel.md#all) \| [`DIRECT`](../../type-definitions/enumerations/PricingChannel.md#direct) \| [`ONLINE`](../../type-definitions/enumerations/PricingChannel.md#online) \| [`PHONE`](../../type-definitions/enumerations/PricingChannel.md#phone) \| [`WALK_IN`](../../type-definitions/enumerations/PricingChannel.md#walk_in) | - | [src/core/business-mgt/pricing-rule.shared.schema.ts:56](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/pricing-rule.shared.schema.ts#L56) |
| <a id="effectivefrom"></a> `effectiveFrom?` | `number` \| `null` | - | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:60](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L60) |
| <a id="effectiveto"></a> `effectiveTo?` | `number` \| `null` | - | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:61](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L61) |
| <a id="isactive"></a> `isActive?` | `boolean` | - | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:62](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L62) |
| <a id="placement"></a> `placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:90](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L90) |
| `placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/type-definitions/display-order.ts#L77) |
| `placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/type-definitions/display-order.ts#L24) |
| `placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/type-definitions/display-order.ts#L78) |
| `placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/type-definitions/display-order.ts#L79) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts:98](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/menu-management/menu-pricing-rule.schema.ts#L98) |
