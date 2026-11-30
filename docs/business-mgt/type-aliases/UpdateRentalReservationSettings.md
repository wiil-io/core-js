[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateRentalReservationSettings

# Type Alias: UpdateRentalReservationSettings

```ts
type UpdateRentalReservationSettings = {
  defaultDepositPercent?: number | null;
  lateFeePolicy?: {
     enabled?: boolean;
     graceMinutes?: number;
     amount?: number;
  };
  customerActivityPolicy?: {
     creationLimits: {
        maxCount: number;
        windowMinutes: number;
     }[];
     maxOutstanding: number | null;
  };
  disableWebCatalog?: boolean;
  requireWaiver?: boolean;
  requireIdVerification?: boolean;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:284](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L284)

Partial rental reservation settings update.
Omitted fields are left unchanged; no defaults are applied.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="defaultdepositpercent"></a> `defaultDepositPercent?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:168](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L168) |
| <a id="latefeepolicy"></a> `lateFeePolicy?` | \{ `enabled?`: `boolean`; `graceMinutes?`: `number`; `amount?`: `number`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:211](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L211) |
| `lateFeePolicy.enabled?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:69](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L69) |
| `lateFeePolicy.graceMinutes?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:70](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L70) |
| `lateFeePolicy.amount?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:71](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L71) |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy?` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:212](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L212) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:30](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L30) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:45](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L45) |
| <a id="disablewebcatalog"></a> `disableWebCatalog?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:213](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L213) |
| <a id="requirewaiver"></a> `requireWaiver?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:214](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L214) |
| <a id="requireidverification"></a> `requireIdVerification?` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:215](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L215) |
