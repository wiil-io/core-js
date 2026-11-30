[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / BusinessLocation

# Type Alias: BusinessLocation

```ts
type BusinessLocation = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  name: string;
  code?: string;
  externalLocationId?: string | null;
  isPrimary: boolean;
  isActive: boolean;
  isVerified: boolean;
  verifiedAt?: number | null;
  verificationProvider?: string | null;
  verificationReferenceId?: string | null;
  verificationExpiresAt?: number | null;
  timezone?: string;
  businessHours: Record<string, {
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
  appointmentSettings?:   | {
     customerActivityPolicy: {
        creationLimits: {
           maxCount: number;
           windowMinutes: number;
        }[];
        maxOutstanding: number | null;
     };
     minAdvanceMinutes: number;
     maxAdvanceDays: number;
     allowSameDayAppointment: boolean;
     appointmentBuffer: number;
     autoConfirmAppointments: boolean;
     requireDeposit: boolean;
     depositPercentage?: number;
     externalMaster?:   | {
        provider: BusinessIntegrationProvider;
        integrationConfigId: string;
        assignedAt: number;
      }
        | null;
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
     externalMaster?:   | {
        provider: BusinessIntegrationProvider;
        integrationConfigId: string;
        assignedAt: number;
      }
        | null;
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
     customerActivityPolicy: {
        creationLimits: {
           maxCount: number;
           windowMinutes: number;
        }[];
        maxOutstanding: number | null;
     };
     businessDayStartTime: string;
     allowStaffOrdersWhenClosed: boolean;
     externalMaster?:   | {
        provider: BusinessIntegrationProvider;
        integrationConfigId: string;
        assignedAt: number;
      }
        | null;
   }
     | null;
  propertySettings?:   | {
     externalMaster?:   | {
        provider: BusinessIntegrationProvider;
        integrationConfigId: string;
        assignedAt: number;
      }
        | null;
   }
     | null;
  checkInSettings?:   | {
     selfCheckInEnabled: boolean;
     selfCheckInRadiusMeters: number;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/business-location.schema.ts:446](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L446)

Complete business location record inferred from [BusinessLocationSchema](../variables/BusinessLocationSchema.md).

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | - | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | - | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | - | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L10) |
| <a id="name"></a> `name` | `string` | - | [src/core/business-mgt/business-location.schema.ts:319](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L319) |
| <a id="code"></a> `code?` | `string` | - | [src/core/business-mgt/business-location.schema.ts:320](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L320) |
| <a id="externallocationid"></a> `externalLocationId?` | `string` \| `null` | - | [src/core/business-mgt/business-location.schema.ts:321](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L321) |
| <a id="isprimary"></a> `isPrimary` | `boolean` | - | [src/core/business-mgt/business-location.schema.ts:322](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L322) |
| <a id="isactive"></a> `isActive` | `boolean` | - | [src/core/business-mgt/business-location.schema.ts:323](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L323) |
| <a id="isverified"></a> `isVerified` | `boolean` | - | [src/core/business-mgt/business-location.schema.ts:324](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L324) |
| <a id="verifiedat"></a> `verifiedAt?` | `number` \| `null` | - | [src/core/business-mgt/business-location.schema.ts:325](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L325) |
| <a id="verificationprovider"></a> `verificationProvider?` | `string` \| `null` | - | [src/core/business-mgt/business-location.schema.ts:326](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L326) |
| <a id="verificationreferenceid"></a> `verificationReferenceId?` | `string` \| `null` | - | [src/core/business-mgt/business-location.schema.ts:327](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L327) |
| <a id="verificationexpiresat"></a> `verificationExpiresAt?` | `number` \| `null` | - | [src/core/business-mgt/business-location.schema.ts:328](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L328) |
| <a id="timezone"></a> `timezone?` | `string` | - | [src/core/business-mgt/business-location.schema.ts:329](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L329) |
| <a id="businesshours"></a> `businessHours` | `Record`\<`string`, \{ `isOpen`: `boolean`; `startTime`: `string`; `endTime`: `string`; `breakTimes?`: \{ `start`: `string`; `end`: `string`; \}[]; \}\> | - | [src/core/business-mgt/business-location.schema.ts:330](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L330) |
| <a id="phonenumber"></a> `phoneNumber?` | `string` | - | [src/core/business-mgt/business-location.schema.ts:331](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L331) |
| <a id="email"></a> `email?` | `string` | - | [src/core/business-mgt/business-location.schema.ts:332](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L332) |
| <a id="address"></a> `address?` | \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `country`: `string`; `postalCode?`: `string` \| `null`; \} | - | [src/core/business-mgt/business-location.schema.ts:333](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L333) |
| `address.street` | `string` | - | [src/core/base.schema.ts:26](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L26) |
| `address.street2?` | `string` \| `null` | - | [src/core/base.schema.ts:27](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L27) |
| `address.city` | `string` | - | [src/core/base.schema.ts:28](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L28) |
| `address.state` | `string` | - | [src/core/base.schema.ts:29](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L29) |
| `address.country` | `string` | `IsoCountryCodeSchema` | [src/core/base.schema.ts:31](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L31) |
| `address.postalCode?` | `string` \| `null` | `BusinessPostalCodeSchema` | [src/core/business-address.schema.ts:82](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-address.schema.ts#L82) |
| <a id="coordinates"></a> `coordinates?` | \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:334](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L334) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> | - | [src/core/business-mgt/business-location.schema.ts:335](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L335) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalLocationId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/business-location.schema.ts:336](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L336) |
| <a id="appointmentsettings"></a> `appointmentSettings?` | \| \{ `customerActivityPolicy`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `minAdvanceMinutes`: `number`; `maxAdvanceDays`: `number`; `allowSameDayAppointment`: `boolean`; `appointmentBuffer`: `number`; `autoConfirmAppointments`: `boolean`; `requireDeposit`: `boolean`; `depositPercentage?`: `number`; `externalMaster?`: \| \{ `provider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `integrationConfigId`: `string`; `assignedAt`: `number`; \} \| `null`; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:340](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L340) |
| <a id="productordersettings"></a> `productOrderSettings?` | \| \{ `customerActivityPolicy`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `externalMaster?`: \| \{ `provider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `integrationConfigId`: `string`; `assignedAt`: `number`; \} \| `null`; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:341](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L341) |
| <a id="indiningordersettings"></a> `inDiningOrderSettings?` | \| \{ `customerActivityPolicy`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:342](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L342) |
| <a id="menuordersettings"></a> `menuOrderSettings?` | \| \{ `lateAfterMinutes?`: `number` \| `null`; `customerActivityPolicy`: \{ `creationLimits`: \{ `maxCount`: `number`; `windowMinutes`: `number`; \}[]; `maxOutstanding`: `number` \| `null`; \}; `businessDayStartTime`: `string`; `allowStaffOrdersWhenClosed`: `boolean`; `externalMaster?`: \| \{ `provider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `integrationConfigId`: `string`; `assignedAt`: `number`; \} \| `null`; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:343](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L343) |
| <a id="propertysettings"></a> `propertySettings?` | \| \{ `externalMaster?`: \| \{ `provider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); `integrationConfigId`: `string`; `assignedAt`: `number`; \} \| `null`; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:344](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L344) |
| <a id="checkinsettings"></a> `checkInSettings?` | \| \{ `selfCheckInEnabled`: `boolean`; `selfCheckInRadiusMeters`: `number`; \} \| `null` | - | [src/core/business-mgt/business-location.schema.ts:345](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/business-location.schema.ts#L345) |
