[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateCustomerGroup

# Type Alias: UpdateCustomerGroup

```ts
type UpdateCustomerGroup = {
  name?: string;
  description?: string | null;
  code?: string | null;
  defaultPriceListId?: string | null;
  discountPercent?: number | null;
  paymentTerms?:   | IMMEDIATE
     | NET_7
     | NET_15
     | NET_30
     | NET_45
     | NET_60
     | NET_90
     | CUSTOM;
  customPaymentTermsDays?: number | null;
  creditLimit?: number | null;
  minOrderAmount?: number | null;
  freeShippingThreshold?: number | null;
  isDefault?: boolean;
  isActive?: boolean;
  priority?: number;
  channelMappings?:   | {
     externalCustomerGroupId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  id: string;
};
```

Defined in: [src/core/business-mgt/customer-management/customer-group.schema.ts:136](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L136)

Schema for updating an existing customer group.
All fields optional except id (required).

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="name"></a> `name?` | `string` | [src/core/business-mgt/customer-management/customer-group.schema.ts:81](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L81) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/business-mgt/customer-management/customer-group.schema.ts:82](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L82) |
| <a id="code"></a> `code?` | `string` \| `null` | [src/core/business-mgt/customer-management/customer-group.schema.ts:83](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L83) |
| <a id="defaultpricelistid"></a> `defaultPriceListId?` | `string` \| `null` | [src/core/business-mgt/customer-management/customer-group.schema.ts:86](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L86) |
| <a id="discountpercent"></a> `discountPercent?` | `number` \| `null` | [src/core/business-mgt/customer-management/customer-group.schema.ts:87](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L87) |
| <a id="paymentterms"></a> `paymentTerms?` | \| [`IMMEDIATE`](../enumerations/PaymentTerms.md#immediate) \| [`NET_7`](../enumerations/PaymentTerms.md#net_7) \| [`NET_15`](../enumerations/PaymentTerms.md#net_15) \| [`NET_30`](../enumerations/PaymentTerms.md#net_30) \| [`NET_45`](../enumerations/PaymentTerms.md#net_45) \| [`NET_60`](../enumerations/PaymentTerms.md#net_60) \| [`NET_90`](../enumerations/PaymentTerms.md#net_90) \| [`CUSTOM`](../enumerations/PaymentTerms.md#custom) | [src/core/business-mgt/customer-management/customer-group.schema.ts:90](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L90) |
| <a id="custompaymenttermsdays"></a> `customPaymentTermsDays?` | `number` \| `null` | [src/core/business-mgt/customer-management/customer-group.schema.ts:91](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L91) |
| <a id="creditlimit"></a> `creditLimit?` | `number` \| `null` | [src/core/business-mgt/customer-management/customer-group.schema.ts:92](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L92) |
| <a id="minorderamount"></a> `minOrderAmount?` | `number` \| `null` | [src/core/business-mgt/customer-management/customer-group.schema.ts:95](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L95) |
| <a id="freeshippingthreshold"></a> `freeShippingThreshold?` | `number` \| `null` | [src/core/business-mgt/customer-management/customer-group.schema.ts:96](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L96) |
| <a id="isdefault"></a> `isDefault?` | `boolean` | [src/core/business-mgt/customer-management/customer-group.schema.ts:99](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L99) |
| <a id="isactive"></a> `isActive?` | `boolean` | [src/core/business-mgt/customer-management/customer-group.schema.ts:100](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L100) |
| <a id="priority"></a> `priority?` | `number` | [src/core/business-mgt/customer-management/customer-group.schema.ts:101](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L101) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalCustomerGroupId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/customer-management/customer-group.schema.ts:104](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L104) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/customer-management/customer-group.schema.ts:126](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/customer-management/customer-group.schema.ts#L126) |
