[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateBusinessLocation

# Type Alias: UpdateBusinessLocation

```ts
type UpdateBusinessLocation = {
  name?: string;
  code?: string;
  externalLocationId?: string | null;
  isPrimary?: boolean;
  isActive?: boolean;
  timezone?: string;
  businessHours?: Record<string, {
     isOpen: boolean;
     startTime: string;
     endTime: string;
     breakTimes?: {
        start: string;
        end: string;
     }[];
  }>;
  phoneNumber?: string;
  email?: string;
  address?: {
     street: string;
     street2?: string | null;
     city: string;
     state: string;
     country: string;
     postalCode?: string | null;
  };
  coordinates?:   | {
     latitude: number;
     longitude: number;
   }
     | null;
  metadata?: Record<string, any>;
  channelMappings?:   | {
     externalLocationId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
  id: string;
  appointmentSettings?:   | {
     minAdvanceMinutes?: number;
     maxAdvanceDays?: number;
     allowSameDayAppointment?: boolean;
     appointmentBuffer?: number;
     autoConfirmAppointments?: boolean;
     requireDeposit?: boolean;
     depositPercentage?: number;
     customerActivityPolicy?: {
        creationLimits: {
           maxCount: number;
           windowMinutes: number;
        }[];
        maxOutstanding: number | null;
     };
   }
     | null;
  productOrderSettings?:   | {
     customerActivityPolicy: {
        creationLimits: {
           maxCount: number;
           windowMinutes: number;
        }[];
        maxOutstanding: number | null;
     };
   }
     | null;
  inDiningOrderSettings?:   | {
     customerActivityPolicy: {
        creationLimits: {
           maxCount: number;
           windowMinutes: number;
        }[];
        maxOutstanding: number | null;
     };
   }
     | null;
  menuOrderSettings?:   | {
     lateAfterMinutes?: number | null;
     businessDayStartTime?: string;
     allowStaffOrdersWhenClosed?: boolean;
     customerActivityPolicy: {
        creationLimits: {
           maxCount: number;
           windowMinutes: number;
        }[];
        maxOutstanding: number | null;
     };
   }
     | null;
  propertySettings?: Record<string, never> | null;
  checkInSettings?:   | {
     selfCheckInEnabled?: boolean;
     selfCheckInRadiusMeters?: number;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/business-location.schema.ts:456](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L456)

Partial update payload (with required `id`) inferred from [UpdateBusinessLocationSchema](../variables/UpdateBusinessLocationSchema.md).

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="name"></a> `name?` | `string` | - | [src/core/business-mgt/business-location.schema.ts:319](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L319) |
| <a id="code"></a> `code?` | `string` | - | [src/core/business-mgt/business-location.schema.ts:320](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L320) |
| <a id="externallocationid"></a> `externalLocationId?` | `string` \| `null` | - | [src/core/business-mgt/business-location.schema.ts:321](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L321) |
| <a id="isprimary"></a> `isPrimary?` | `boolean` | - | [src/core/business-mgt/business-location.schema.ts:322](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L322) |
| <a id="isactive"></a> `isActive?` | `boolean` | - | [src/core/business-mgt/business-location.schema.ts:323](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L323) |
| <a id="timezone"></a> `timezone?` | `string` | - | [src/core/business-mgt/business-location.schema.ts:329](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L329) |
| <a id="businesshours"></a> `businessHours?` | `Record`\<`string`, \{ `isOpen`: `boolean`; `startTime`: `string`; `endTime`: `string`; `breakTimes?`: \{ `start`: `string`; `end`: `string`; \}[]; \}\> | - | [src/core/business-mgt/business-location.schema.ts:330](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L330) |
| <a id="phonenumber"></a> `phoneNumber?` | `string` | - | [src/core/business-mgt/business-location.schema.ts:331](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L331) |
| <a id="email"></a> `email?` | `string` | - | [src/core/business-mgt/business-location.schema.ts:332](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L332) |
| <a id="address"></a> `address?` | \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `country`: `string`; `postalCode?`: `string` \| `null`; \} | - | [src/core/business-mgt/business-location.schema.ts:333](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L333) |
| `address.street` | `string` | - | [src/core/base.schema.ts:26](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L26) |
| `address.street2?` | `string` \| `null` | - | [src/core/base.schema.ts:27](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L27) |
| `address.city` | `string` | - | [src/core/base.schema.ts:28](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L28) |
| `address.state` | `string` | - | [src/core/base.schema.ts:29](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L29) |
| `address.country` | `string` | `IsoCountryCodeSchema` | [src/core/base.schema.ts:31](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L31) |
| `address.postalCode?` | `string` \| `null` | `BusinessPostalCodeSchema` | [src/core/business-address.schema.ts:82](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-address.schema.ts#L82) |
| <a id="coordinates"></a> `coordinates?` | \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:334](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L334) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> | - | [src/core/business-mgt/business-location.schema.ts:335](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L335) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalLocationId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/business-location.schema.ts:336](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L336) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/business-location.schema.ts:407](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L407) |
| <a id="appointmentsettings"></a> `appointmentSettings?` | \| \{ `minAdvanceMinutes?`: `number`; `maxAdvanceDays?`: `number`; `allowSameDayAppointment?`: `boolean`; `appointmentBuffer?`: `number`; `autoConfirmAppointments?`: `boolean`; `requireDeposit?`: `boolean`; `depositPercentage?`: `number`; `customerActivityPolicy?`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:408](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L408) |
| <a id="productordersettings"></a> `productOrderSettings?` | \| \{ `customerActivityPolicy`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:410](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L410) |
| <a id="indiningordersettings"></a> `inDiningOrderSettings?` | \| \{ `customerActivityPolicy`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:412](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L412) |
| <a id="menuordersettings"></a> `menuOrderSettings?` | \| \{ `lateAfterMinutes?`: `number` \| `null`; `businessDayStartTime?`: `string`; `allowStaffOrdersWhenClosed?`: `boolean`; `customerActivityPolicy`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:414](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L414) |
| <a id="propertysettings"></a> `propertySettings?` | `Record`\<`string`, `never`\> \| `null` | - | [src/core/business-mgt/business-location.schema.ts:416](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L416) |
| <a id="checkinsettings"></a> `checkInSettings?` | \| \{ `selfCheckInEnabled?`: `boolean`; `selfCheckInRadiusMeters?`: `number`; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:418](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/business-location.schema.ts#L418) |
