[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / AppointmentFieldConfig

# Type Alias: AppointmentFieldConfig

```ts
type AppointmentFieldConfig = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  fields: {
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
  groups: {
     groupKey: string;
     label: string;
     description?: string;
     displayOrder?: number;
     collapsible?: boolean;
     defaultCollapsed?: boolean;
  }[];
  reuseDetails: boolean;
  ensureEmail: boolean;
  ensurePhone: boolean;
  supportService?:   | APPOINTMENT_MANAGEMENT
     | MENU_ORDER_MANAGEMENT
     | PRODUCT_ORDER_MANAGEMENT
     | TABLE_RESERVATION_MANAGEMENT
     | ROOM_RESERVATION_MANAGEMENT
     | RENTAL_RESERVATION_MANAGEMENT
     | RESERVATION_MANAGEMENT
     | PROPERTY_MANAGEMENT
     | MEMBERSHIP_MANAGEMENT
     | NONE
     | null;
  channelMappings?:   | {
     externalFieldConfigId: string;
     businessIntegrationConfigurationId: string;
     businessIntegrationProvider: BusinessIntegrationProvider;
   }[]
     | null;
};
```

Defined in: [src/core/business-mgt/service-management/appointment-field-config.schema.ts:100](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/appointment-field-config.schema.ts#L100)

Appointment Field Config schema.
Organization-level field library for appointment booking forms.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |
| <a id="fields"></a> `fields` | \{ `fieldKey`: `string`; `fieldType`: [`DynamicFieldType`](../../type-definitions/enumerations/DynamicFieldType.md); `label`: `string`; `description?`: `string`; `validation?`: \{ `required?`: `boolean`; `minLength?`: `number`; `maxLength?`: `number`; `min?`: `number`; `max?`: `number`; `pattern?`: `string`; `patternMessage?`: `string`; \}; `uiHints?`: \{ `placeholder?`: `string`; `helpText?`: `string`; `displayOrder?`: `number`; `width?`: `"full"` \| `"half"` \| `"third"`; \}; `options?`: \{ `value`: `string`; `label`: `string`; `displayOrder?`: `number`; \}[]; `defaultValue?`: `any`; `isActive?`: `boolean`; `condition?`: \{ `dependsOn`: `string`; `operator`: \| `"equals"` \| `"notEquals"` \| `"contains"` \| `"isEmpty"` \| `"isNotEmpty"` \| `"greaterThan"` \| `"lessThan"`; `value?`: `any`; \}; `groupKey?`: `string`; \}[] | [src/core/business-mgt/service-management/appointment-field-config.schema.ts:65](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/appointment-field-config.schema.ts#L65) |
| <a id="groups"></a> `groups` | \{ `groupKey`: `string`; `label`: `string`; `description?`: `string`; `displayOrder?`: `number`; `collapsible?`: `boolean`; `defaultCollapsed?`: `boolean`; \}[] | [src/core/business-mgt/service-management/appointment-field-config.schema.ts:66](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/appointment-field-config.schema.ts#L66) |
| <a id="reusedetails"></a> `reuseDetails` | `boolean` | [src/core/business-mgt/service-management/appointment-field-config.schema.ts:67](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/appointment-field-config.schema.ts#L67) |
| <a id="ensureemail"></a> `ensureEmail` | `boolean` | [src/core/business-mgt/service-management/appointment-field-config.schema.ts:68](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/appointment-field-config.schema.ts#L68) |
| <a id="ensurephone"></a> `ensurePhone` | `boolean` | [src/core/business-mgt/service-management/appointment-field-config.schema.ts:69](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/appointment-field-config.schema.ts#L69) |
| <a id="supportservice"></a> `supportService?` | \| [`APPOINTMENT_MANAGEMENT`](../../type-definitions/enumerations/BusinessSupportServices.md#appointment_management) \| [`MENU_ORDER_MANAGEMENT`](../../type-definitions/enumerations/BusinessSupportServices.md#menu_order_management) \| [`PRODUCT_ORDER_MANAGEMENT`](../../type-definitions/enumerations/BusinessSupportServices.md#product_order_management) \| [`TABLE_RESERVATION_MANAGEMENT`](../../type-definitions/enumerations/BusinessSupportServices.md#table_reservation_management) \| [`ROOM_RESERVATION_MANAGEMENT`](../../type-definitions/enumerations/BusinessSupportServices.md#room_reservation_management) \| [`RENTAL_RESERVATION_MANAGEMENT`](../../type-definitions/enumerations/BusinessSupportServices.md#rental_reservation_management) \| [`RESERVATION_MANAGEMENT`](../../type-definitions/enumerations/BusinessSupportServices.md#reservation_management) \| [`PROPERTY_MANAGEMENT`](../../type-definitions/enumerations/BusinessSupportServices.md#property_management) \| [`MEMBERSHIP_MANAGEMENT`](../../type-definitions/enumerations/BusinessSupportServices.md#membership_management) \| [`NONE`](../../type-definitions/enumerations/BusinessSupportServices.md#none) \| `null` | [src/core/business-mgt/service-management/appointment-field-config.schema.ts:70](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/appointment-field-config.schema.ts#L70) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalFieldConfigId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | [src/core/business-mgt/service-management/appointment-field-config.schema.ts:71](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/service-management/appointment-field-config.schema.ts#L71) |
