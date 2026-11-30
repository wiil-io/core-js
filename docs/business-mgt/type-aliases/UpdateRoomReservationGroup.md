[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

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

Defined in: src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:54

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:7 |
| <a id="primarycontactid"></a> `primaryContactId?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:8 |
| <a id="source"></a> `source?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:9 |
| <a id="notes"></a> `notes?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:10 |
| <a id="externalref"></a> `externalRef?` | \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:11 |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:12 |
| <a id="id"></a> `id` | `string` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:28 |
