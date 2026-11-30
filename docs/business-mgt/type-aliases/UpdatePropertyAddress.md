[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdatePropertyAddress

# Type Alias: UpdatePropertyAddress

```ts
type UpdatePropertyAddress = {
  street?: string;
  unit?: string | null;
  city?: string;
  state?: string;
  postalCode?: string | null;
  country?: string;
  coordinates?:   | {
     latitude: number;
     longitude: number;
   }
     | null;
  neighborhood?: string | null;
  district?: string | null;
  isVerified?: boolean;
  primaryUserAccountId?: string | null;
  id: string;
};
```

Defined in: [src/core/business-mgt/property-management/property-config.schema.ts:409](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L409)

Schema for updating an existing property address.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="street"></a> `street?` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:72](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L72) |
| <a id="unit"></a> `unit?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:73](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L73) |
| <a id="city"></a> `city?` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:74](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L74) |
| <a id="state"></a> `state?` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:75](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L75) |
| <a id="postalcode"></a> `postalCode?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:76](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L76) |
| <a id="country"></a> `country?` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:77](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L77) |
| <a id="coordinates"></a> `coordinates?` | \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:78](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L78) |
| <a id="neighborhood"></a> `neighborhood?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:82](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L82) |
| <a id="district"></a> `district?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L83) |
| <a id="isverified"></a> `isVerified?` | `boolean` | [src/core/business-mgt/property-management/property-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L84) |
| <a id="primaryuseraccountid"></a> `primaryUserAccountId?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:86](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L86) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:377](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-config.schema.ts#L377) |
