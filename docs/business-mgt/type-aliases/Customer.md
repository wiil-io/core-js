[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / Customer

# Type Alias: Customer

```ts
type Customer = {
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
};
```

Defined in: [src/core/business-mgt/customer-management/customer.schema.ts:218](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L218)

Customer schema.
Individual customer record with contact info and preferences.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | - | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | - | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | - | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/base.schema.ts#L10) |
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
| <a id="preferred_language"></a> `preferred_language` | `string` | - | [src/core/business-mgt/customer-management/customer.schema.ts:150](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L150) |
| <a id="call_priority"></a> `call_priority` | [`CallPriority`](../enumerations/CallPriority.md) | - | [src/core/business-mgt/customer-management/customer.schema.ts:151](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L151) |
| <a id="preferred_contact_method"></a> `preferred_contact_method` | [`PreferredContactMethod`](../../type-definitions/enumerations/PreferredContactMethod.md) | - | [src/core/business-mgt/customer-management/customer.schema.ts:152](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L152) |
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
| <a id="isvalidatednames"></a> `isValidatedNames` | `boolean` | - | [src/core/business-mgt/customer-management/customer.schema.ts:159](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L159) |
| <a id="nickname"></a> `nickname?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:160](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L160) |
| <a id="gender"></a> `gender?` | \| [`FEMALE`](../enumerations/CustomerGender.md#female) \| [`MALE`](../enumerations/CustomerGender.md#male) \| [`NON_BINARY`](../enumerations/CustomerGender.md#non_binary) \| [`OTHER`](../enumerations/CustomerGender.md#other) \| [`PREFER_NOT_TO_SAY`](../enumerations/CustomerGender.md#prefer_not_to_say) \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:161](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L161) |
| <a id="emergencycontact"></a> `emergencyContact?` | \| \{ `name`: `string`; `phone`: `string`; `relationship?`: `string` \| `null`; \} \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:162](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L162) |
| <a id="referralsource"></a> `referralSource?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:163](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L163) |
| <a id="referredbycustomerid"></a> `referredByCustomerId?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:164](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L164) |
| <a id="assigneduseraccountid"></a> `assignedUserAccountId?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:165](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L165) |
| <a id="lifecyclestage"></a> `lifecycleStage?` | \| [`LEAD`](../enumerations/CustomerLifecycleStage.md#lead) \| [`CUSTOMER`](../enumerations/CustomerLifecycleStage.md#customer) | - | [src/core/business-mgt/customer-management/customer.schema.ts:166](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L166) |
| <a id="customersince"></a> `customerSince?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:167](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L167) |
| <a id="channelmappings"></a> `channelMappings?` | \| \{ `externalCustomerId`: `string`; `businessIntegrationConfigurationId`: `string`; `businessIntegrationProvider`: [`BusinessIntegrationProvider`](../../type-definitions/enumerations/BusinessIntegrationProvider.md); \}[] \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:168](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L168) |
| <a id="isverified"></a> `isVerified` | `boolean` | - | [src/core/business-mgt/customer-management/customer.schema.ts:171](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L171) |
| <a id="emailverifiedat"></a> `emailVerifiedAt?` | `number` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:172](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L172) |
| <a id="paymentverifiedat"></a> `paymentVerifiedAt?` | `number` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:173](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L173) |
| <a id="isanonymized"></a> `isAnonymized?` | `boolean` | - | [src/core/business-mgt/customer-management/customer.schema.ts:176](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L176) |
| <a id="anonymizedat"></a> `anonymizedAt?` | `number` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:177](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L177) |
| <a id="resolvedcustomerid"></a> `resolvedCustomerId?` | `string` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:178](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L178) |
| <a id="resolvedat"></a> `resolvedAt?` | `number` \| `null` | - | [src/core/business-mgt/customer-management/customer.schema.ts:179](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/customer-management/customer.schema.ts#L179) |
