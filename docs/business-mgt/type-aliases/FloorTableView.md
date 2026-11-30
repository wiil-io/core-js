[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / FloorTableView

# Type Alias: FloorTableView

```ts
type FloorTableView = {
  tablePlacementId: string;
  number: string;
  sectionId: string;
  minParty: number;
  maxParty: number;
  combinableWith: string[];
  serverSectionId: string | null;
  state: FloorTableState;
  hold:   | {
     reservationId: string;
     partyName: string | null;
     partySize: number;
     at: number;
   }
     | null;
  tab:   | {
     tabId: string;
     guestCount: number | null;
     openedAt: number;
     serverId: string | null;
     reservationId: string | null;
   }
     | null;
  since: number | null;
  reason: string | null;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:140](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L140)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="tableplacementid"></a> `tablePlacementId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:77](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L77) |
| <a id="number"></a> `number` | `string` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:78](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L78) |
| <a id="sectionid"></a> `sectionId` | `string` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:79](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L79) |
| <a id="minparty"></a> `minParty` | `number` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:80](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L80) |
| <a id="maxparty"></a> `maxParty` | `number` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:81](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L81) |
| <a id="combinablewith"></a> `combinableWith` | `string`[] | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:82](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L82) |
| <a id="serversectionid"></a> `serverSectionId` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:83](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L83) |
| <a id="state"></a> `state` | [`FloorTableState`](../enumerations/FloorTableState.md) | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:84](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L84) |
| <a id="hold"></a> `hold` | \| \{ `reservationId`: `string`; `partyName`: `string` \| `null`; `partySize`: `number`; `at`: `number`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:85](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L85) |
| <a id="tab"></a> `tab` | \| \{ `tabId`: `string`; `guestCount`: `number` \| `null`; `openedAt`: `number`; `serverId`: `string` \| `null`; `reservationId`: `string` \| `null`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:91](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L91) |
| <a id="since"></a> `since` | `number` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:98](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L98) |
| <a id="reason"></a> `reason` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts:99](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-seating.schema.ts#L99) |
