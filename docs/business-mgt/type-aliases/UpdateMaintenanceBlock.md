[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateMaintenanceBlock

# Type Alias: UpdateMaintenanceBlock

```ts
type UpdateMaintenanceBlock = {
  locationId?: string | null;
  resourceInstanceId?: string;
  startDate?: number;
  endDate?: number;
  reason?: string | null;
  channelMappings?: {
     externalMaintenanceBlockId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
  }[];
  id: string;
};
```

Defined in: [src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts:90](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts#L90)

Schema for updating an existing maintenance block.
All fields optional except id.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts:45](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts#L45) |
| <a id="resourceinstanceid"></a> `resourceInstanceId?` | `string` | [src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts:46](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts#L46) |
| <a id="startdate"></a> `startDate?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts:47](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts#L47) |
| <a id="enddate"></a> `endDate?` | `number` | [src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts:48](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts#L48) |
| <a id="reason"></a> `reason?` | `string` \| `null` | [src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts:49](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts#L49) |
| <a id="channelmappings"></a> `channelMappings?` | \{ `externalMaintenanceBlockId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] | [src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts:50](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts#L50) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts:80](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/reservation-mgt/reservation-maintenance-block.schema.ts#L80) |
