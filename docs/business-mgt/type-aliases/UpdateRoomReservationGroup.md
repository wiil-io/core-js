[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateRoomReservationGroup

# Type Alias: UpdateRoomReservationGroup

```ts
type UpdateRoomReservationGroup = {
  locationId?: string | null;
  primaryContactId?: string | null;
  source?: string | null;
  notes?: string | null;
  externalRef?:   | {
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
     externalId: string;
     url?: string | null;
     syncedAt?: number | null;
   }
     | null;
  metadata?: Record<string, unknown> | null;
  id: string;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:54](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts#L54)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:7](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts#L7) |
| <a id="primarycontactid"></a> `primaryContactId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts#L8) |
| <a id="source"></a> `source?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:9](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts#L9) |
| <a id="notes"></a> `notes?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts#L10) |
| <a id="externalref"></a> `externalRef?` | \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:11](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts#L11) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | [src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:12](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts#L12) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:28](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts#L28) |
