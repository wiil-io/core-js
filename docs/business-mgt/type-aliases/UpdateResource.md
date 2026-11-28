[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateResource

# Type Alias: UpdateResource

```ts
type UpdateResource = {
  locationId?: string | null;
  resourceType?:   | TABLE
     | ROOM
     | RENTAL
     | RESOURCE;
  categoryId?: string | null;
  name?: string;
  description?: string | null;
  imageUrls?: string[] | null;
  capacity?: number | null;
  capacityConfig?:   | {
     kind: "range";
     min: number;
     max: number;
   }
     | {
     kind: "occupancy";
     standard: number;
     max: number;
     extraFee?: number | null;
   }
     | {
     kind: "single";
     value: number;
     weightLimit?: number | null;
     skillLevel?: string | null;
   }
     | null;
  isAvailable?: boolean;
  channelMappings?:   | {
     externalResourceId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  location?: string;
  amenities?: string[];
  pricing?:   | {
     kind: "rentalHourly";
     currency?: string | null;
     pricePerHour: number;
     minimumDurationMinutes: number;
     maximumDurationMinutes?: number | null;
     incrementMinutes: number;
   }
     | {
     kind: "rentalFixed";
     currency?: string | null;
     options: {
        id: string;
        name: string;
        durationMinutes: number;
        price: number;
        sortOrder: number;
     }[];
   }
     | {
     kind: "none";
     holdPolicy?: string | null;
   }
     | {
     kind: "dayOfWeek";
     currency?: string | null;
     rates: {
        mon: number;
        tue: number;
        wed: number;
        thu: number;
        fri: number;
        sat: number;
        sun: number;
     };
   }
     | null;
  turnoverMinutes?: number | null;
  attributes?:   | {
     key: string;
     value: string;
   }[]
     | null;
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
  taxRuleIds?: string[] | null;
  reservationDuration?: number | null;
  reservationDurationUnit?:   | MINUTES
     | HOURS
     | NIGHTS
     | null;
  checklistTemplate?: {
     id: string;
     label: string;
     required?: boolean;
     phase?: "both" | "pickup" | "return";
  }[];
  displayOrder?: number | null;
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

Defined in: [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:504](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L504)

Schema for updating an existing reservation resource.
All fields optional except id. Physical instances are managed through the resource instance
schemas, so instances are neither created nor relinked by a resource update. The supplied
capacity, pricing, and deposit fields are checked against each other and the supplied resource type.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="locationid"></a> `locationId?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:302](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L302) |
| <a id="resourcetype"></a> `resourceType?` | \| [`TABLE`](../../type-definitions/enumerations/ResourceType.md#table) \| [`ROOM`](../../type-definitions/enumerations/ResourceType.md#room) \| [`RENTAL`](../../type-definitions/enumerations/ResourceType.md#rental) \| [`RESOURCE`](../../type-definitions/enumerations/ResourceType.md#resource) | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:303](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L303) |
| <a id="categoryid"></a> `categoryId?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:304](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L304) |
| <a id="name"></a> `name?` | `string` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:305](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L305) |
| <a id="description"></a> `description?` | `string` \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:306](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L306) |
| <a id="imageurls"></a> `imageUrls?` | `string`[] \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:307](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L307) |
| <a id="capacity"></a> `capacity?` | `number` \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:308](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L308) |
| <a id="capacityconfig"></a> `capacityConfig?` | \| \{ `kind`: `"range"`; `min`: `number`; `max`: `number`; \} \| \{ `kind`: `"occupancy"`; `standard`: `number`; `max`: `number`; `extraFee?`: `number` \| `null`; \} \| \{ `kind`: `"single"`; `value`: `number`; `weightLimit?`: `number` \| `null`; `skillLevel?`: `string` \| `null`; \} \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:309](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L309) |
| <a id="isavailable"></a> `isAvailable?` | `boolean` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:310](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L310) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalResourceId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:311](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L311) |
| <a id="location"></a> `location?` | `string` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:312](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L312) |
| <a id="amenities"></a> `amenities?` | `string`[] | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:313](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L313) |
| <a id="pricing"></a> `pricing?` | \| \{ `kind`: `"rentalHourly"`; `currency?`: `string` \| `null`; `pricePerHour`: `number`; `minimumDurationMinutes`: `number`; `maximumDurationMinutes?`: `number` \| `null`; `incrementMinutes`: `number`; \} \| \{ `kind`: `"rentalFixed"`; `currency?`: `string` \| `null`; `options`: \{ `id`: `string`; `name`: `string`; `durationMinutes`: `number`; `price`: `number`; `sortOrder`: `number`; \}[]; \} \| \{ `kind`: `"none"`; `holdPolicy?`: `string` \| `null`; \} \| \{ `kind`: `"dayOfWeek"`; `currency?`: `string` \| `null`; `rates`: \{ `mon`: `number`; `tue`: `number`; `wed`: `number`; `thu`: `number`; `fri`: `number`; `sat`: `number`; `sun`: `number`; \}; \} \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:315](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L315) |
| <a id="turnoverminutes"></a> `turnoverMinutes?` | `number` \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:316](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L316) |
| <a id="attributes"></a> `attributes?` | \| \{ `key`: `string`; `value`: `string`; \}[] \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:317](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L317) |
| <a id="bookingrules"></a> `bookingRules?` | \| \{ `onlineEnabled?`: `boolean`; `existingOnly?`: `boolean`; `requiresConsult?`: `boolean`; `maxDaysOut?`: `number`; `minNoticeHours?`: `number`; `lateCancelHours?`: `number`; \} \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:318](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L318) |
| <a id="depositstrategy"></a> `depositStrategy?` | \| [`NONE`](../enumerations/ServiceDepositStrategy.md#none) \| [`FIXED`](../enumerations/ServiceDepositStrategy.md#fixed) \| [`PERCENTAGE`](../enumerations/ServiceDepositStrategy.md#percentage) \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:319](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L319) |
| <a id="depositvalue"></a> `depositValue?` | `number` \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:320](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L320) |
| <a id="taxruleids"></a> `taxRuleIds?` | `string`[] \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:321](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L321) |
| <a id="reservationduration"></a> `reservationDuration?` | `number` \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:322](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L322) |
| <a id="reservationdurationunit"></a> `reservationDurationUnit?` | \| [`MINUTES`](../../type-definitions/enumerations/ResourceReservationDurationUnit.md#minutes) \| [`HOURS`](../../type-definitions/enumerations/ResourceReservationDurationUnit.md#hours) \| [`NIGHTS`](../../type-definitions/enumerations/ResourceReservationDurationUnit.md#nights) \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:323](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L323) |
| <a id="checklisttemplate"></a> `checklistTemplate?` | \{ `id`: `string`; `label`: `string`; `required?`: `boolean`; `phase?`: `"both"` \| `"pickup"` \| `"return"`; \}[] | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:324](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L324) |
| <a id="displayorder"></a> `displayOrder?` | `number` \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:325](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L325) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> \| `null` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:326](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L326) |
| <a id="placement"></a> `placement?` | \{ `placementIntent`: \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \}; `anchorItemId?`: `string` \| `null`; `absoluteIndex?`: `number` \| `null`; \} | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:464](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L464) |
| `placement.placementIntent` | \{ `mode`: \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"`; \} | `DisplayOrderPositionIntentSchema` | [src/core/type-definitions/display-order.ts:77](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/display-order.ts#L77) |
| `placement.placementIntent.mode` | \| `"BEGINNING"` \| `"END"` \| `"KEEP_CURRENT"` \| `"BEFORE_ITEM"` \| `"AFTER_ITEM"` \| `"ABSOLUTE_INDEX"` | - | [src/core/type-definitions/display-order.ts:24](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/display-order.ts#L24) |
| `placement.anchorItemId?` | `string` \| `null` | - | [src/core/type-definitions/display-order.ts:78](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/display-order.ts#L78) |
| `placement.absoluteIndex?` | `number` \| `null` | - | [src/core/type-definitions/display-order.ts:79](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/type-definitions/display-order.ts#L79) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts:494](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/reservation-mgt/resource/reservation-resource.schema.ts#L494) |
