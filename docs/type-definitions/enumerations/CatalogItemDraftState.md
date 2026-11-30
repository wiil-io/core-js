[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [type-definitions](../README.md) / CatalogItemDraftState

# Enumeration: CatalogItemDraftState

Defined in: [src/core/type-definitions/business-definitions.ts:61](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/business-definitions.ts#L61)

Pending change a working draft holds on a catalog item.

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="created"></a> `CREATED` | `"CREATED"` | The item was created in the draft and is not live until the draft is published. | [src/core/type-definitions/business-definitions.ts:63](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/business-definitions.ts#L63) |
| <a id="updated"></a> `UPDATED` | `"UPDATED"` | The item is live; the draft holds its pending content. | [src/core/type-definitions/business-definitions.ts:65](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/business-definitions.ts#L65) |
| <a id="deleted"></a> `DELETED` | `"DELETED"` | The item is live; publishing the draft deletes it. | [src/core/type-definitions/business-definitions.ts:67](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/type-definitions/business-definitions.ts#L67) |
