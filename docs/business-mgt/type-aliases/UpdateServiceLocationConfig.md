[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateServiceLocationConfig

# Type Alias: UpdateServiceLocationConfig

```ts
type UpdateServiceLocationConfig = {
  serviceId?: string;
  locationId?: string;
  isAvailable?: boolean;
  isBookable?: boolean;
  priceOverride?: number | null;
  durationOverride?: number | null;
  bufferTimeOverride?: number | null;
  assignedStaffIds?: string[];
  primaryStaffId?: string | null;
  displayOrderOverride?: number | null;
  availableFrom?: number | null;
  availableUntil?: number | null;
  schedulingConfiguration?:   | {
     mode: FLEXIBLE_APPOINTMENT;
   }
     | {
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
     exceptions?: {
        providerId?: string | null;
        serviceProviderId?: string | null;
        scheduleEntryId: string;
        localDate: string;
        isCancelled?: boolean;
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
        isCancelled?: boolean;
     }[];
   }
     | null;
  id: string;
};
```

Defined in: [src/core/business-mgt/service-management/service-location-config.schema.ts:134](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L134)

Schema for updating an existing service location configuration.
All fields optional except id (required); omitted fields, including those with a default
on create, are left unchanged.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="serviceid"></a> `serviceId?` | `string` | [src/core/business-mgt/service-management/service-location-config.schema.ts:65](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L65) |
| <a id="locationid"></a> `locationId?` | `string` | [src/core/business-mgt/service-management/service-location-config.schema.ts:66](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L66) |
| <a id="isavailable"></a> `isAvailable?` | `boolean` | [src/core/business-mgt/service-management/service-location-config.schema.ts:69](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L69) |
| <a id="isbookable"></a> `isBookable?` | `boolean` | [src/core/business-mgt/service-management/service-location-config.schema.ts:70](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L70) |
| <a id="priceoverride"></a> `priceOverride?` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:73](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L73) |
| <a id="durationoverride"></a> `durationOverride?` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:76](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L76) |
| <a id="buffertimeoverride"></a> `bufferTimeOverride?` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:77](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L77) |
| <a id="assignedstaffids"></a> `assignedStaffIds?` | `string`[] | [src/core/business-mgt/service-management/service-location-config.schema.ts:80](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L80) |
| <a id="primarystaffid"></a> `primaryStaffId?` | `string` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:81](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L81) |
| <a id="displayorderoverride"></a> `displayOrderOverride?` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L84) |
| <a id="availablefrom"></a> `availableFrom?` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L87) |
| <a id="availableuntil"></a> `availableUntil?` | `number` \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L88) |
| <a id="schedulingconfiguration"></a> `schedulingConfiguration?` | \| \{ `mode`: [`FLEXIBLE_APPOINTMENT`](../enumerations/ServiceSchedulingMode.md#flexible_appointment); \} \| \{ `mode`: [`RECURRING_TIMETABLE`](../enumerations/ServiceSchedulingMode.md#recurring_timetable); `entries`: \{ `providerId?`: `string` \| `null`; `serviceProviderId?`: `string` \| `null`; `id`: `string`; `startTime`: `string`; `durationMinutes?`: `number` \| `null`; `capacity?`: `number` \| `null`; `daysOfWeek`: `number`[]; `effectiveFrom?`: `string` \| `null`; `effectiveUntil?`: `string` \| `null`; \}[]; `exceptions?`: \{ `providerId?`: `string` \| `null`; `serviceProviderId?`: `string` \| `null`; `scheduleEntryId`: `string`; `localDate`: `string`; `isCancelled?`: `boolean`; `startTimeOverride?`: `string` \| `null`; `durationMinutesOverride?`: `number` \| `null`; `capacityOverride?`: `number` \| `null`; \}[]; \} \| \{ `mode`: [`SINGLE_EVENT`](../enumerations/ServiceSchedulingMode.md#single_event); `events`: \{ `providerId?`: `string` \| `null`; `serviceProviderId?`: `string` \| `null`; `id`: `string`; `startTime`: `string`; `durationMinutes?`: `number` \| `null`; `capacity?`: `number` \| `null`; `localDate`: `string`; `isCancelled?`: `boolean`; \}[]; \} \| `null` | [src/core/business-mgt/service-management/service-location-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L89) |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/service-management/service-location-config.schema.ts:124](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/service-location-config.schema.ts#L124) |
