[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateBusinessService

# Type Alias: UpdateBusinessService

```ts
type UpdateBusinessService = {
  name?: string;
  description?: string | null;
  imageUrl?: string | null;
  categoryId?: string | null;
  bookingCode?: string | null;
  duration?: number;
  bufferTime?: number;
  durationSegments?:   | {
     prep?: number;
     active?: number;
     processing?: number;
     finish?: number;
     turnover?: number;
   }
     | null;
  bufferBefore?: number;
  bufferAfter?: number;
  isBookable?: boolean;
  allowsProcessingChairSwap?: boolean | null;
  schedulingMode?:   | FLEXIBLE_APPOINTMENT
     | RECURRING_TIMETABLE
     | SINGLE_EVENT;
  serviceAvailability?:   | {
     mode?:   | ALWAYS
        | SCHEDULED
        | INHERIT;
     weeklySchedule?: Record<string, {
        isOpen: boolean;
        startTime: string;
        endTime: string;
     }>;
     dateRanges?: {
        startDate: string;
        endDate: string;
        isExclusion?: boolean;
     }[];
   }
     | null;
  maxConcurrentBookings?: number | null;
  checkInSettings?:   | {
     requireConfirmedBooking?: boolean;
     opensMinutesBefore?: number;
     closesMinutesAfterEnd?: number;
     attendance?:   | BOOKING_REQUIRED
        | OPEN;
   }
     | null;
  taxRuleIds?: string[] | null;
  price?: number | null;
  basePrice?: number;
  priceMode?:   | FIXED
     | STARTS_AT
     | VARIABLE
     | null;
  gratuityMode?:   | NONE
     | OPTIONAL
     | REQUIRED
     | null;
  isActive?: boolean;
  displayOrder?: number | null;
  channelMappings?:   | {
     externalServiceId: string;
     externalCategoryId?: string | null;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  primaryServiceUserAccountId?: string | null;
  requiredResources?: string[];
  bookingRules?:   | {
     onlineEnabled?: boolean;
     existingOnly?: boolean;
     requiresConsult?: boolean;
     maxDaysOut?: number;
     minNoticeHours?: number;
     lateCancelHours?: number;
   }
     | null;
  depositStrategy?:   | NONE
     | FIXED
     | PERCENTAGE
     | null;
  depositValue?: number | null;
  lateCancelFeePercent?: number;
  noShowFeePercent?: number;
  ageGroup?:   | ALL
     | KIDS
     | ADULTS;
  minAge?: number | null;
  maxAge?: number | null;
  requiredDatafieldConfig?:   | {
     inheritedFieldKeys?: string[];
     fieldOverrides?: {
        fieldKey: string;
        label?: string;
        validation?: {
           required?: boolean;
           minLength?: number;
           maxLength?: number;
           min?: number;
           max?: number;
           pattern?: string;
           patternMessage?: string;
        };
        uiHints?: {
           placeholder?: string;
           helpText?: string;
           displayOrder?: number;
           width?: "full" | "half" | "third";
        };
        defaultValue?: any;
        isActive?: boolean;
     }[];
     additionalFields?: {
        fieldKey: string;
        fieldType: DynamicFieldType;
        label: string;
        description?: string;
        validation?: {
           required?: boolean;
           minLength?: number;
           maxLength?: number;
           min?: number;
           max?: number;
           pattern?: string;
           patternMessage?: string;
        };
        uiHints?: {
           placeholder?: string;
           helpText?: string;
           displayOrder?: number;
           width?: "full" | "half" | "third";
        };
        options?: {
           value: string;
           label: string;
           displayOrder?: number;
        }[];
        defaultValue?: any;
        isActive?: boolean;
        condition?: {
           dependsOn: string;
           operator:   | "equals"
              | "notEquals"
              | "contains"
              | "isEmpty"
              | "isNotEmpty"
              | "greaterThan"
              | "lessThan";
           value?: any;
        };
        groupKey?: string;
     }[];
     isActive?: boolean;
     reuseDetails?: boolean;
   }
     | null;
  metadata?: Record<string, any> | null;
  placement?: {
     placementIntent: {
        mode:   | "BEGINNING"
           | "END"
           | "KEEP_CURRENT"
           | "BEFORE_ITEM"
           | "AFTER_ITEM"
           | "ABSOLUTE_INDEX";
     };
     anchorItemId?: string | null;
     absoluteIndex?: number | null;
  };
  id: string;
};
```

Defined in: [src/core/business-mgt/service-management/business-service-config.schema.ts:389](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L389)

Schema for updating an existing business service.
All fields optional except id (required).

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="name"></a> `name?` | `string` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:310](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L310) |
| <a id="description"></a> `description?` | `string` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:311](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L311) |
| <a id="imageurl"></a> `imageUrl?` | `string` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:312](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L312) |
| <a id="categoryid"></a> `categoryId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:313](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L313) |
| <a id="bookingcode"></a> `bookingCode?` | `string` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:314](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L314) |
| <a id="duration"></a> `duration?` | `number` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:317](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L317) |
| <a id="buffertime"></a> `bufferTime?` | `number` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:318](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L318) |
| <a id="durationsegments"></a> `durationSegments?` | \| \{ `prep?`: `number`; `active?`: `number`; `processing?`: `number`; `finish?`: `number`; `turnover?`: `number`; \} \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:319](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L319) |
| <a id="bufferbefore"></a> `bufferBefore?` | `number` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:320](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L320) |
| <a id="bufferafter"></a> `bufferAfter?` | `number` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:321](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L321) |
| <a id="isbookable"></a> `isBookable?` | `boolean` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:322](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L322) |
| <a id="allowsprocessingchairswap"></a> `allowsProcessingChairSwap?` | `boolean` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:323](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L323) |
| <a id="schedulingmode"></a> `schedulingMode?` | \| [`FLEXIBLE_APPOINTMENT`](../enumerations/ServiceSchedulingMode.md#flexible_appointment) \| [`RECURRING_TIMETABLE`](../enumerations/ServiceSchedulingMode.md#recurring_timetable) \| [`SINGLE_EVENT`](../enumerations/ServiceSchedulingMode.md#single_event) | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:324](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L324) |
| <a id="serviceavailability"></a> `serviceAvailability?` | \| \{ `mode?`: \| [`ALWAYS`](../enumerations/ServiceAvailabilityMode.md#always) \| [`SCHEDULED`](../enumerations/ServiceAvailabilityMode.md#scheduled) \| [`INHERIT`](../enumerations/ServiceAvailabilityMode.md#inherit); `weeklySchedule?`: `Record`\<`string`, \{ `isOpen`: `boolean`; `startTime`: `string`; `endTime`: `string`; \}\>; `dateRanges?`: \{ `startDate`: `string`; `endDate`: `string`; `isExclusion?`: `boolean`; \}[]; \} \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:327](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L327) |
| <a id="maxconcurrentbookings"></a> `maxConcurrentBookings?` | `number` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:328](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L328) |
| <a id="checkinsettings"></a> `checkInSettings?` | \| \{ `requireConfirmedBooking?`: `boolean`; `opensMinutesBefore?`: `number`; `closesMinutesAfterEnd?`: `number`; `attendance?`: \| [`BOOKING_REQUIRED`](../enumerations/ServiceCheckInAttendance.md#booking_required) \| [`OPEN`](../enumerations/ServiceCheckInAttendance.md#open); \} \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:329](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L329) |
| <a id="taxruleids"></a> `taxRuleIds?` | `string`[] \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:332](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L332) |
| <a id="price"></a> `price?` | `number` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:333](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L333) |
| <a id="baseprice"></a> `basePrice?` | `number` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:334](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L334) |
| <a id="pricemode"></a> `priceMode?` | \| [`FIXED`](../enumerations/ServicePriceMode.md#fixed) \| [`STARTS_AT`](../enumerations/ServicePriceMode.md#starts_at) \| [`VARIABLE`](../enumerations/ServicePriceMode.md#variable) \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:335](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L335) |
| <a id="gratuitymode"></a> `gratuityMode?` | \| [`NONE`](../enumerations/ServiceGratuityMode.md#none) \| [`OPTIONAL`](../enumerations/ServiceGratuityMode.md#optional) \| [`REQUIRED`](../enumerations/ServiceGratuityMode.md#required) \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:336](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L336) |
| <a id="isactive"></a> `isActive?` | `boolean` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:339](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L339) |
| <a id="displayorder"></a> `displayOrder?` | `number` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:340](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L340) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalServiceId`: `string`; `externalCategoryId?`: `string` \| `null`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:341](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L341) |
| <a id="primaryserviceuseraccountid"></a> `primaryServiceUserAccountId?` | `string` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:343](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L343) |
| <a id="requiredresources"></a> `requiredResources?` | `string`[] | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:344](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L344) |
| <a id="bookingrules"></a> `bookingRules?` | \| \{ `onlineEnabled?`: `boolean`; `existingOnly?`: `boolean`; `requiresConsult?`: `boolean`; `maxDaysOut?`: `number`; `minNoticeHours?`: `number`; `lateCancelHours?`: `number`; \} \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:345](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L345) |
| <a id="depositstrategy"></a> `depositStrategy?` | \| [`NONE`](../enumerations/ServiceDepositStrategy.md#none) \| [`FIXED`](../enumerations/ServiceDepositStrategy.md#fixed) \| [`PERCENTAGE`](../enumerations/ServiceDepositStrategy.md#percentage) \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:346](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L346) |
| <a id="depositvalue"></a> `depositValue?` | `number` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:347](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L347) |
| <a id="latecancelfeepercent"></a> `lateCancelFeePercent?` | `number` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:348](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L348) |
| <a id="noshowfeepercent"></a> `noShowFeePercent?` | `number` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:349](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L349) |
| <a id="agegroup"></a> `ageGroup?` | \| [`ALL`](../enumerations/ServiceAgeGroup.md#all) \| [`KIDS`](../enumerations/ServiceAgeGroup.md#kids) \| [`ADULTS`](../enumerations/ServiceAgeGroup.md#adults) | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:352](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L352) |
| <a id="minage"></a> `minAge?` | `number` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:353](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L353) |
| <a id="maxage"></a> `maxAge?` | `number` \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:354](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L354) |
| <a id="requireddatafieldconfig"></a> `requiredDatafieldConfig?` | \| \{ `inheritedFieldKeys?`: `string`[]; `fieldOverrides?`: \{ `fieldKey`: `string`; `label?`: `string`; `validation?`: \{ `required?`: `boolean`; `minLength?`: `number`; `maxLength?`: `number`; `min?`: `number`; `max?`: `number`; `pattern?`: `string`; `patternMessage?`: `string`; \}; `uiHints?`: \{ `placeholder?`: `string`; `helpText?`: `string`; `displayOrder?`: `number`; `width?`: `"full"` \| `"half"` \| `"third"`; \}; `defaultValue?`: `any`; `isActive?`: `boolean`; \}[]; `additionalFields?`: \{ `fieldKey`: `string`; `fieldType`: [`DynamicFieldType`](../../type-definitions/enumerations/DynamicFieldType.md); `label`: `string`; `description?`: `string`; `validation?`: \{ `required?`: `boolean`; `minLength?`: `number`; `maxLength?`: `number`; `min?`: `number`; `max?`: `number`; `pattern?`: `string`; `patternMessage?`: `string`; \}; `uiHints?`: \{ `placeholder?`: `string`; `helpText?`: `string`; `displayOrder?`: `number`; `width?`: `"full"` \| `"half"` \| `"third"`; \}; `options?`: \{ `value`: `string`; `label`: `string`; `displayOrder?`: `number`; \}[]; `defaultValue?`: `any`; `isActive?`: `boolean`; `condition?`: \{ `dependsOn`: `string`; `operator`: \| `"equals"` \| `"notEquals"` \| `"contains"` \| `"isEmpty"` \| `"isNotEmpty"` \| `"greaterThan"` \| `"lessThan"`; `value?`: `any`; \}; `groupKey?`: `string`; \}[]; `isActive?`: `boolean`; `reuseDetails?`: `boolean`; \} \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:357](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L357) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:358](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L358) |
| <a id="placement"></a> `placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:376](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L376) |
| `placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/display-order.ts#L77) |
| `placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/display-order.ts#L24) |
| `placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/display-order.ts#L78) |
| `placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/type-definitions/display-order.ts#L79) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/service-management/business-service-config.schema.ts:384](https://github.com/wiil-io/core-js/blob/67134ff739b605610774f71e2597cb10a3197bf2/src/core/business-mgt/service-management/business-service-config.schema.ts#L384) |
