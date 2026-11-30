[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServicePerson

# Type Alias: ServicePerson

```ts
type ServicePerson = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  locationId?: string | null;
  userAccountId?: string | null;
  name: string;
  avatar?: string | null;
  description?: string | null;
  skills?: string[] | null;
  commissionPercent?: number | null;
  scheduleId?: string | null;
  workingHours?:   | Record<string, {
     isOpen: boolean;
     startTime: string;
     endTime: string;
     breakTimes?: {
        start: string;
        end: string;
     }[];
   }>
     | null;
  bookableOnline: boolean;
  bookableByStaff: boolean;
  isActive: boolean;
  showInCatalog?: boolean | null;
  channelMappings?:   | {
     externalServicePersonId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
};
```

Defined in: [src/core/business-mgt/service-management/service-person.schema.ts:91](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L91)

Service Person schema.
Represents a staff member or provider who can perform services.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L10) |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-person.schema.ts:49](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L49) |
| <a id="useraccountid"></a> `userAccountId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-person.schema.ts:50](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L50) |
| <a id="name"></a> `name` | `string` | [src/core/business-mgt/service-management/service-person.schema.ts:51](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L51) |
| <a id="avatar"></a> `avatar?` | `string` \| `null` | [src/core/business-mgt/service-management/service-person.schema.ts:52](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L52) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/business-mgt/service-management/service-person.schema.ts:53](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L53) |
| <a id="skills"></a> `skills?` | `string`[] \| `null` | [src/core/business-mgt/service-management/service-person.schema.ts:54](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L54) |
| <a id="commissionpercent"></a> `commissionPercent?` | `number` \| `null` | [src/core/business-mgt/service-management/service-person.schema.ts:55](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L55) |
| <a id="scheduleid"></a> `scheduleId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-person.schema.ts:56](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L56) |
| <a id="workinghours"></a> `workingHours?` | \| `Record`\<`string`, \{ `isOpen`: `boolean`; `startTime`: `string`; `endTime`: `string`; `breakTimes?`: \{ `start`: `string`; `end`: `string`; \}[]; \}\> \| `null` | [src/core/business-mgt/service-management/service-person.schema.ts:57](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L57) |
| <a id="bookableonline"></a> `bookableOnline` | `boolean` | [src/core/business-mgt/service-management/service-person.schema.ts:58](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L58) |
| <a id="bookablebystaff"></a> `bookableByStaff` | `boolean` | [src/core/business-mgt/service-management/service-person.schema.ts:59](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L59) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/service-management/service-person.schema.ts:60](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L60) |
| <a id="showincatalog"></a> `showInCatalog?` | `boolean` \| `null` | [src/core/business-mgt/service-management/service-person.schema.ts:61](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L61) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalServicePersonId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/service-management/service-person.schema.ts:62](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/service-management/service-person.schema.ts#L62) |
