[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / PropertyInquiry

# Type Alias: PropertyInquiry

```ts
type PropertyInquiry = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  propertyId: string;
  customerId?: string | null;
  customer?:   | {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     customerId?: string | null;
     customerGroupId?: string | null;
     phone_number?: string | null;
     firstname?: string | null;
     lastname?: string | null;
     photoUrl?: string | null;
     dateOfBirth?: string | null;
     company?: string;
     timezone?: string;
     email?: string;
     preferred_language: string;
     call_priority: CallPriority;
     preferred_contact_method: PreferredContactMethod;
     best_time_to_call?:   | MORNING
        | AFTERNOON
        | EVENING
        | ANYTIME;
     notes?: string;
     tags?: string[];
     custom_fields?: Record<string, any>;
     channelId?: string | null;
     address?: {
        street: string;
        street2?: string | null;
        city: string;
        state: string;
        postalCode: string;
        country: string;
     };
     isValidatedNames: boolean;
     nickname?: string | null;
     gender?:   | FEMALE
        | MALE
        | NON_BINARY
        | OTHER
        | PREFER_NOT_TO_SAY
        | null;
     emergencyContact?:   | {
        name: string;
        phone: string;
        relationship?: string | null;
      }
        | null;
     referralSource?: string | null;
     referredByCustomerId?: string | null;
     assignedUserAccountId?: string | null;
     lifecycleStage?:   | LEAD
        | CUSTOMER;
     customerSince?: string | null;
     channelMappings?:   | {
        externalCustomerId: string;
        businessIntegrationConfigurationId: string;
        businessIntegrationProvider: BusinessIntegrationProvider;
      }[]
        | null;
     isVerified: boolean;
     emailVerifiedAt?: number | null;
     paymentVerifiedAt?: number | null;
     isAnonymized?: boolean;
     anonymizedAt?: number | null;
     resolvedCustomerId?: string | null;
     resolvedAt?: number | null;
   }
     | null;
  inquiryType: PropertyInquiryType;
  message?: string | null;
  source: string;
  status: PropertyInquiryStatus;
  preferredViewingDate?: number | null;
  preferredViewingTime?: string | null;
  scheduledViewingDate?: number | null;
  viewingCompleted: boolean;
  viewingNotes?: string | null;
  followUpDate?: number | null;
  followUpNotes?: string | null;
  assignedAgentId?: string | null;
  convertedToTransaction: boolean;
  transactionId?: string | null;
  transactionType?: "purchase" | "lease" | null;
  interestedInBuying: boolean;
  interestedInRenting: boolean;
  budgetMin?: number | null;
  budgetMax?: number | null;
  notes?: string | null;
  appointmentRecordId?: string | null;
  cancelReason?: string | null;
  serviceConversationConfigId?: string | null;
};
```

Defined in: [src/core/business-mgt/property-management/property-inquiry.schema.ts:143](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L143)

Property Inquiry schema.
Tracks customer inquiries about properties with viewing and follow-up management.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/base.schema.ts#L10) |
| <a id="propertyid"></a> `propertyId` | `string` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:55](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L55) |
| <a id="customerid"></a> `customerId?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:58](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L58) |
| <a id="customer"></a> `customer?` | \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `customerId?`: `string` \| `null`; `customerGroupId?`: `string` \| `null`; `phone_number?`: `string` \| `null`; `firstname?`: `string` \| `null`; `lastname?`: `string` \| `null`; `photoUrl?`: `string` \| `null`; `dateOfBirth?`: `string` \| `null`; `company?`: `string`; `timezone?`: `string`; `email?`: `string`; `preferred_language`: `string`; `call_priority`: [`CallPriority`](../enumerations/CallPriority.md); `preferred_contact_method`: [`PreferredContactMethod`](../../type-definitions/enumerations/PreferredContactMethod.md); `best_time_to_call?`: \| [`MORNING`](../../type-definitions/enumerations/BestTimeToCall.md#morning) \| [`AFTERNOON`](../../type-definitions/enumerations/BestTimeToCall.md#afternoon) \| [`EVENING`](../../type-definitions/enumerations/BestTimeToCall.md#evening) \| [`ANYTIME`](../../type-definitions/enumerations/BestTimeToCall.md#anytime); `notes?`: `string`; `tags?`: `string`[]; `custom_fields?`: `Record`\<`string`, `any`\>; `channelId?`: `string` \| `null`; `address?`: \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `postalCode`: `string`; `country`: `string`; \}; `isValidatedNames`: `boolean`; `nickname?`: `string` \| `null`; `gender?`: \| [`FEMALE`](../enumerations/CustomerGender.md#female) \| [`MALE`](../enumerations/CustomerGender.md#male) \| [`NON_BINARY`](../enumerations/CustomerGender.md#non_binary) \| [`OTHER`](../enumerations/CustomerGender.md#other) \| [`PREFER_NOT_TO_SAY`](../enumerations/CustomerGender.md#prefer_not_to_say) \| `null`; `emergencyContact?`: \| \{ `name`: `string`; `phone`: `string`; `relationship?`: `string` \| `null`; \} \| `null`; `referralSource?`: `string` \| `null`; `referredByCustomerId?`: `string` \| `null`; `assignedUserAccountId?`: `string` \| `null`; `lifecycleStage?`: \| [`LEAD`](../enumerations/CustomerLifecycleStage.md#lead) \| [`CUSTOMER`](../enumerations/CustomerLifecycleStage.md#customer); `customerSince?`: `string` \| `null`; `channelMappings?`: \| \{ `externalCustomerId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null`; `isVerified`: `boolean`; `emailVerifiedAt?`: `number` \| `null`; `paymentVerifiedAt?`: `number` \| `null`; `isAnonymized?`: `boolean`; `anonymizedAt?`: `number` \| `null`; `resolvedCustomerId?`: `string` \| `null`; `resolvedAt?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:59](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L59) |
| <a id="inquirytype"></a> `inquiryType` | [`PropertyInquiryType`](../../type-definitions/enumerations/PropertyInquiryType.md) | [src/core/business-mgt/property-management/property-inquiry.schema.ts:62](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L62) |
| <a id="message"></a> `message?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:63](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L63) |
| <a id="source"></a> `source` | `string` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:64](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L64) |
| <a id="status"></a> `status` | [`PropertyInquiryStatus`](../../type-definitions/enumerations/PropertyInquiryStatus.md) | [src/core/business-mgt/property-management/property-inquiry.schema.ts:67](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L67) |
| <a id="preferredviewingdate"></a> `preferredViewingDate?` | `number` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:70](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L70) |
| <a id="preferredviewingtime"></a> `preferredViewingTime?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:71](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L71) |
| <a id="scheduledviewingdate"></a> `scheduledViewingDate?` | `number` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:72](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L72) |
| <a id="viewingcompleted"></a> `viewingCompleted` | `boolean` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:73](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L73) |
| <a id="viewingnotes"></a> `viewingNotes?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:74](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L74) |
| <a id="followupdate"></a> `followUpDate?` | `number` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:77](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L77) |
| <a id="followupnotes"></a> `followUpNotes?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:78](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L78) |
| <a id="assignedagentid"></a> `assignedAgentId?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:79](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L79) |
| <a id="convertedtotransaction"></a> `convertedToTransaction` | `boolean` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:82](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L82) |
| <a id="transactionid"></a> `transactionId?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:83](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L83) |
| <a id="transactiontype"></a> `transactionType?` | `"purchase"` \| `"lease"` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:84](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L84) |
| <a id="interestedinbuying"></a> `interestedInBuying` | `boolean` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:87](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L87) |
| <a id="interestedinrenting"></a> `interestedInRenting` | `boolean` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:88](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L88) |
| <a id="budgetmin"></a> `budgetMin?` | `number` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:89](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L89) |
| <a id="budgetmax"></a> `budgetMax?` | `number` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:90](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L90) |
| <a id="notes"></a> `notes?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:93](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L93) |
| <a id="appointmentrecordid"></a> `appointmentRecordId?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:96](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L96) |
| <a id="cancelreason"></a> `cancelReason?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:97](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L97) |
| <a id="serviceconversationconfigid"></a> `serviceConversationConfigId?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:98](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/property-management/property-inquiry.schema.ts#L98) |
