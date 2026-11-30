[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RentalReservationSettings

# Type Alias: RentalReservationSettings

```ts
type RentalReservationSettings = {
  lateFeePolicy?: {
     enabled: boolean;
     graceMinutes: number;
     amount: number;
  };
  customerActivityPolicy: {
     creationLimits: {
        maxCount: number;
        windowMinutes: number;
     }[];
     maxOutstanding: number | null;
  };
  disableWebCatalog: boolean;
  requireWaiver: boolean;
  requireIdVerification: boolean;
  defaultDepositPercent?: number | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:281](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L281)

Rental reservation settings schema.
Configures late fees, customer limits, catalog visibility, waiver requirements, identity verification,
and deposits. Rental pricing is defined on each rental resource.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="latefeepolicy"></a> `lateFeePolicy?` | \{ `enabled`: `boolean`; `graceMinutes`: `number`; `amount`: `number`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:163](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L163) |
| `lateFeePolicy.enabled` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:69](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L69) |
| `lateFeePolicy.graceMinutes` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:70](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L70) |
| `lateFeePolicy.amount` | `number` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:71](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L71) |
| <a id="customeractivitypolicy"></a> `customerActivityPolicy` | \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \} | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:164](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L164) |
| `customerActivityPolicy.creationLimits` | \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[] | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:30](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L30) |
| `customerActivityPolicy.maxOutstanding` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:45](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L45) |
| <a id="disablewebcatalog"></a> `disableWebCatalog` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:165](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L165) |
| <a id="requirewaiver"></a> `requireWaiver` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:166](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L166) |
| <a id="requireidverification"></a> `requireIdVerification` | `boolean` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:167](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L167) |
| <a id="defaultdepositpercent"></a> `defaultDepositPercent?` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts:168](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/reservation-mgt/reservation-settings.schema.ts#L168) |
