[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdateCustomer

# Type Alias: UpdateCustomer

```ts
type UpdateCustomer = {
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
  preferred_language?: string;
  call_priority?:   | HIGH
     | MEDIUM
     | LOW;
  preferred_contact_method?:   | EMAIL
     | PHONE
     | SMS;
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
  isValidatedNames?: boolean;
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
  id: string;
};
```

Defined in: [src/core/business-mgt/customer-management/customer.schema.ts:220](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L220)

Schema for updating an existing customer.
All fields optional except id (required).

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="customerid"></a> `customerId?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:140](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L140) |
| <a id="customergroupid"></a> `customerGroupId?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:141](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L141) |
| <a id="phone_number"></a> `phone_number?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:142](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L142) |
| <a id="firstname"></a> `firstname?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:143](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L143) |
| <a id="lastname"></a> `lastname?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:144](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L144) |
| <a id="photourl"></a> `photoUrl?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:145](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L145) |
| <a id="dateofbirth"></a> `dateOfBirth?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:146](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L146) |
| <a id="company"></a> `company?` | `string` | - | [src/core/business-mgt/customer-management/customer.schema.ts:147](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L147) |
| <a id="timezone"></a> `timezone?` | `string` | - | [src/core/business-mgt/customer-management/customer.schema.ts:148](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L148) |
| <a id="email"></a> `email?` | `string` | - | [src/core/business-mgt/customer-management/customer.schema.ts:149](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L149) |
| <a id="preferred_language"></a> `preferred_language?` | `string` | - | [src/core/business-mgt/customer-management/customer.schema.ts:150](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L150) |
| <a id="call_priority"></a> `call_priority?` | \| [`HIGH`](../enumerations/CallPriority.md#high) \| [`MEDIUM`](../enumerations/CallPriority.md#medium) \| [`LOW`](../enumerations/CallPriority.md#low) | - | [src/core/business-mgt/customer-management/customer.schema.ts:151](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L151) |
| <a id="preferred_contact_method"></a> `preferred_contact_method?` | \| [`EMAIL`](../../type-definitions/enumerations/PreferredContactMethod.md#email) \| [`PHONE`](../../type-definitions/enumerations/PreferredContactMethod.md#phone) \| [`SMS`](../../type-definitions/enumerations/PreferredContactMethod.md#sms) | - | [src/core/business-mgt/customer-management/customer.schema.ts:152](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L152) |
| <a id="best_time_to_call"></a> `best_time_to_call?` | \| [`MORNING`](../../type-definitions/enumerations/BestTimeToCall.md#morning) \| [`AFTERNOON`](../../type-definitions/enumerations/BestTimeToCall.md#afternoon) \| [`EVENING`](../../type-definitions/enumerations/BestTimeToCall.md#evening) \| [`ANYTIME`](../../type-definitions/enumerations/BestTimeToCall.md#anytime) | - | [src/core/business-mgt/customer-management/customer.schema.ts:153](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L153) |
| <a id="notes"></a> `notes?` | `string` | - | [src/core/business-mgt/customer-management/customer.schema.ts:154](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L154) |
| <a id="tags"></a> `tags?` | `string`[] | - | [src/core/business-mgt/customer-management/customer.schema.ts:155](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L155) |
| <a id="custom_fields"></a> `custom_fields?` | `Record`\<`string`, `any`\> | - | [src/core/business-mgt/customer-management/customer.schema.ts:156](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L156) |
| <a id="channelid"></a> `channelId?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:157](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L157) |
| <a id="address"></a> `address?` | \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `postalCode`: `string`; `country`: `string`; \} | - | [src/core/business-mgt/customer-management/customer.schema.ts:158](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L158) |
| `address.street` | `string` | - | [src/core/base.schema.ts:26](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L26) |
| `address.street2?` | `string` \| `null` | - | [src/core/base.schema.ts:27](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L27) |
| `address.city` | `string` | - | [src/core/base.schema.ts:28](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L28) |
| `address.state` | `string` | - | [src/core/base.schema.ts:29](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L29) |
| `address.postalCode` | `string` | - | [src/core/base.schema.ts:30](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L30) |
| `address.country` | `string` | `IsoCountryCodeSchema` | [src/core/base.schema.ts:31](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L31) |
| <a id="isvalidatednames"></a> `isValidatedNames?` | `boolean` | - | [src/core/business-mgt/customer-management/customer.schema.ts:159](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L159) |
| <a id="nickname"></a> `nickname?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:160](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L160) |
| <a id="gender"></a> `gender?` | \| [`FEMALE`](../enumerations/CustomerGender.md#female) \| [`MALE`](../enumerations/CustomerGender.md#male) \| [`NON_BINARY`](../enumerations/CustomerGender.md#non_binary) \| [`OTHER`](../enumerations/CustomerGender.md#other) \| [`PREFER_NOT_TO_SAY`](../enumerations/CustomerGender.md#prefer_not_to_say) \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:161](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L161) |
| <a id="emergencycontact"></a> `emergencyContact?` | \| \{ `name`: `string`; `phone`: `string`; `relationship?`: `string` \| `null`; \} \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:162](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L162) |
| <a id="referralsource"></a> `referralSource?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:163](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L163) |
| <a id="referredbycustomerid"></a> `referredByCustomerId?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:164](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L164) |
| <a id="assigneduseraccountid"></a> `assignedUserAccountId?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:165](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L165) |
| <a id="lifecyclestage"></a> `lifecycleStage?` | \| [`LEAD`](../enumerations/CustomerLifecycleStage.md#lead) \| [`CUSTOMER`](../enumerations/CustomerLifecycleStage.md#customer) | - | [src/core/business-mgt/customer-management/customer.schema.ts:166](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L166) |
| <a id="customersince"></a> `customerSince?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:167](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L167) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalCustomerId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:168](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L168) |
| <a id="id"></a> `id` | `string` | - | [src/core/business-mgt/customer-management/customer.schema.ts:209](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L209) |
