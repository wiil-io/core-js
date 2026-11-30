[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ServiceLocationConfig

# Type Alias: ServiceLocationConfig

```ts
type ServiceLocationConfig = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  serviceId: string;
  locationId: string;
  isAvailable: boolean;
  isBookable: boolean;
  priceOverride: number | null;
  durationOverride: number | null;
  bufferTimeOverride: number | null;
  assignedStaffIds: string[];
  primaryStaffId: string | null;
  displayOrderOverride: number | null;
  availableFrom: number | null;
  availableUntil: number | null;
  schedulingConfiguration?:   | {
     mode: RECURRING_TIMETABLE;
     entries: {
        providerId?: string | null;
        serviceProviderId?: string | null;
        id: string;
        startTime: string;
        durationMinutes?: number | null;
        capacity?: number | null;
        daysOfWeek: number[];
        effectiveFrom?: string | null;
        effectiveUntil?: string | null;
     }[];
     exceptions: {
        providerId?: string | null;
        serviceProviderId?: string | null;
        scheduleEntryId: string;
        localDate: string;
        isCancelled: boolean;
        startTimeOverride?: string | null;
        durationMinutesOverride?: number | null;
        capacityOverride?: number | null;
     }[];
   }
     | {
     mode: SINGLE_EVENT;
     events: {
        providerId?: string | null;
        serviceProviderId?: string | null;
        id: string;
        startTime: string;
        durationMinutes?: number | null;
        capacity?: number | null;
        localDate: string;
        isCancelled: boolean;
     }[];
   }
     | {
     mode: FLEXIBLE_APPOINTMENT;
   }
     | null;
  publishedServiceEvents?: {
     occurrenceKey: string;
     localDate: string;
     venue?:   | {
        name: string;
        address: {
           street: string;
           street2?: string | null;
           city: string;
           state: string;
           country: string;
           postalCode?: string | null;
        };
      }
        | null;
  }[];
  draft?:   | {
     state: CatalogItemDraftState;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/service-management/service-location-config.schema.ts:132](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L132)

Service Location Configuration schema.
Location-specific availability and overrides for a business service.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L10) |
| <a id="serviceid"></a> `serviceId` | `string` | [src/core/business-mgt/service-management/service-location-config.schema.ts:65](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L65) |
| <a id="locationid"></a> `locationId` | `string` | [src/core/business-mgt/service-management/service-location-config.schema.ts:66](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L66) |
| <a id="isavailable"></a> `isAvailable` | `boolean` | [src/core/business-mgt/service-management/service-location-config.schema.ts:69](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L69) |
| <a id="isbookable"></a> `isBookable` | `boolean` | [src/core/business-mgt/service-management/service-location-config.schema.ts:70](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L70) |
| <a id="priceoverride"></a> `priceOverride` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:73](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L73) |
| <a id="durationoverride"></a> `durationOverride` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:76](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L76) |
| <a id="buffertimeoverride"></a> `bufferTimeOverride` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:77](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L77) |
| <a id="assignedstaffids"></a> `assignedStaffIds` | `string`[] | [src/core/business-mgt/service-management/service-location-config.schema.ts:80](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L80) |
| <a id="primarystaffid"></a> `primaryStaffId` | `string` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:81](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L81) |
| <a id="displayorderoverride"></a> `displayOrderOverride` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L84) |
| <a id="availablefrom"></a> `availableFrom` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L87) |
| <a id="availableuntil"></a> `availableUntil` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L88) |
| <a id="schedulingconfiguration"></a> `schedulingConfiguration?` | \| \{ `mode`: [`RECURRING_TIMETABLE`](../enumerations/ServiceSchedulingMode.md#recurring_timetable); `entries`: \{ `providerId?`: `string` \| `null`; `serviceProviderId?`: `string` \| `null`; `id`: `string`; `startTime`: `string`; `durationMinutes?`: `number` \| `null`; `capacity?`: `number` \| `null`; `daysOfWeek`: `number`[]; `effectiveFrom?`: `string` \| `null`; `effectiveUntil?`: `string` \| `null`; \}[]; `exceptions`: \{ `providerId?`: `string` \| `null`; `serviceProviderId?`: `string` \| `null`; `scheduleEntryId`: `string`; `localDate`: `string`; `isCancelled`: `boolean`; `startTimeOverride?`: `string` \| `null`; `durationMinutesOverride?`: `number` \| `null`; `capacityOverride?`: `number` \| `null`; \}[]; \} \| \{ `mode`: [`SINGLE_EVENT`](../enumerations/ServiceSchedulingMode.md#single_event); `events`: \{ `providerId?`: `string` \| `null`; `serviceProviderId?`: `string` \| `null`; `id`: `string`; `startTime`: `string`; `durationMinutes?`: `number` \| `null`; `capacity?`: `number` \| `null`; `localDate`: `string`; `isCancelled`: `boolean`; \}[]; \} \| \{ `mode`: [`FLEXIBLE_APPOINTMENT`](../enumerations/ServiceSchedulingMode.md#flexible_appointment); \} \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L89) |
| <a id="publishedserviceevents"></a> `publishedServiceEvents?` | \{ `occurrenceKey`: `string`; `localDate`: `string`; `venue?`: \| \{ `name`: `string`; `address`: \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `country`: `string`; `postalCode?`: `string` \| `null`; \}; \} \| `null`; \}[] | [src/core/business-mgt/service-management/service-location-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L93) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:99](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/service-management/service-location-config.schema.ts#L99) |
