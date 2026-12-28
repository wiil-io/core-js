[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [type-definitions](../README.md) / CatalogItemDraftState

# Enumeration: CatalogItemDraftState

Defined in: [src/core/type-definitions/business-definitions.ts:68](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/business-definitions.ts#L68)

Pending change a working draft holds on a catalog item.

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="created"></a> `CREATED` | `"CREATED"` | The item was created in the draft and is not live until the draft is published. | [src/core/type-definitions/business-definitions.ts:70](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/business-definitions.ts#L70) |
| <a id="updated"></a> `UPDATED` | `"UPDATED"` | The item is live; the draft holds its pending content. | [src/core/type-definitions/business-definitions.ts:72](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/business-definitions.ts#L72) |
| <a id="deleted"></a> `DELETED` | `"DELETED"` | The item is live; publishing the draft deletes it. | [src/core/type-definitions/business-definitions.ts:74](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/business-definitions.ts#L74) |
