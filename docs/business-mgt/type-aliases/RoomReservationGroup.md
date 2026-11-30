[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / RoomReservationGroup

# Type Alias: RoomReservationGroup

```ts
type RoomReservationGroup = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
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
};
```

Defined in: src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:50

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:7 |
| <a id="primarycontactid"></a> `primaryContactId?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:8 |
| <a id="source"></a> `source?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:9 |
| <a id="notes"></a> `notes?` | `string` \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:10 |
| <a id="externalref"></a> `externalRef?` | \| \{ `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `externalId`: `string`; `url?`: `string` \| `null`; `syncedAt?`: `number` \| `null`; \} \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:11 |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> \| `null` | src/core/business-mgt/reservation-mgt/reservation-room-group.schema.ts:12 |
