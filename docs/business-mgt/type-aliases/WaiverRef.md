[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / WaiverRef

# Type Alias: WaiverRef

```ts
type WaiverRef = {
  waiverId: string;
  signedAt?: number | null;
  status: "required" | "signed" | "waived";
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:335](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L335)

Waiver reference schema.
Captures waiver document status for rental reservations that require signed waivers.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="waiverid"></a> `waiverId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:134](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L134) |
| <a id="signedat"></a> `signedAt?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:135](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L135) |
| <a id="status"></a> `status` | `"required"` \| `"signed"` \| `"waived"` | [src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts:136](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/reservation-rental.schema.ts#L136) |
