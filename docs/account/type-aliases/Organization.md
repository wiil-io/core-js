[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [account](../README.md) / Organization

# Type Alias: Organization

```ts
type Organization = {
  companyName: string;
  primaryRegionId?: string;
  businessVerticalId?: string | null;
  address?: {
     street: string;
     street2?: string | null;
     city: string;
     state: string;
     country: string;
     postalCode?: string | null;
  };
  metadata?: Record<string, any>;
  serviceStatus: ServiceStatus;
  lastServiceStatusChanged?: number | null;
  serviceStatusHistory?:   | {
     status: ServiceStatus;
     previousStatus:   | ACTIVE
        | INACTIVE
        | SUSPENDED
        | null;
     suspensionType:   | MANUAL
        | AUTOMATIC
        | SUBSCRIPTION_QUOTA_EXCEEDED
        | QUOTA_EXCEEDED
        | PAYMENT_FAILED
        | null;
     timestamp: number;
     reason: string;
     changedBy: string;
     isCurrent: boolean;
     id: string;
     createdAt?: number;
     updatedAt?: number;
   }[]
     | null;
  platformEmail?: string | null;
  primaryEmail?: string;
  primaryPhone?: string;
  primarySlug?: string | null;
  primaryWiilUrl?: string | null;
  transactionsCurrency?: string | null;
  primaryLanguage?: string | null;
  businessInformation?: string | null;
  detailedBusinessInformation?: string | null;
  logoImageUrl?: string | null;
  bannerImageUrl?: string | null;
  isVerified: boolean;
  kybVerifiedAt?: number | null;
  kybVerificationExpiresAt?: number | null;
  id: string;
  createdAt?: number;
  updatedAt?: number;
};
```

Defined in: [src/core/account/organization.schema.ts:135](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L135)

Zod schema for organization entity.

Represents a complete organization (company/business account) within the platform,
including identity, contact details, service status tracking, and KYB verification status.

## Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="companyname"></a> `companyName` | `string` | - | [src/core/account/organization.schema.ts:110](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L110) |
| <a id="primaryregionid"></a> `primaryRegionId?` | `string` | - | [src/core/account/organization.schema.ts:111](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L111) |
| <a id="businessverticalid"></a> `businessVerticalId?` | `string` \| `null` | - | [src/core/account/organization.schema.ts:112](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L112) |
| <a id="address"></a> `address?` | \{ `street`: `string`; `street2?`: `string` \| `null`; `city`: `string`; `state`: `string`; `country`: `string`; `postalCode?`: `string` \| `null`; \} | - | [src/core/account/organization.schema.ts:113](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L113) |
| `address.street` | `string` | - | [src/core/base.schema.ts:26](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L26) |
| `address.street2?` | `string` \| `null` | - | [src/core/base.schema.ts:27](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L27) |
| `address.city` | `string` | - | [src/core/base.schema.ts:28](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L28) |
| `address.state` | `string` | - | [src/core/base.schema.ts:29](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L29) |
| `address.country` | `string` | `IsoCountryCodeSchema` | [src/core/base.schema.ts:31](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L31) |
| `address.postalCode?` | `string` \| `null` | `BusinessPostalCodeSchema` | [src/core/business-address.schema.ts:82](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-address.schema.ts#L82) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> | - | [src/core/account/organization.schema.ts:114](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L114) |
| <a id="servicestatus"></a> `serviceStatus` | [`ServiceStatus`](../../type-definitions/enumerations/ServiceStatus.md) | - | [src/core/account/organization.schema.ts:115](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L115) |
| <a id="lastservicestatuschanged"></a> `lastServiceStatusChanged?` | `number` \| `null` | - | [src/core/account/organization.schema.ts:116](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L116) |
| <a id="servicestatushistory"></a> `serviceStatusHistory?` | \| \{ `status`: [`ServiceStatus`](../../type-definitions/enumerations/ServiceStatus.md); `previousStatus`: \| [`ACTIVE`](../../type-definitions/enumerations/ServiceStatus.md#active) \| [`INACTIVE`](../../type-definitions/enumerations/ServiceStatus.md#inactive) \| [`SUSPENDED`](../../type-definitions/enumerations/ServiceStatus.md#suspended) \| `null`; `suspensionType`: \| [`MANUAL`](../../type-definitions/enumerations/ServiceSuspensionType.md#manual) \| [`AUTOMATIC`](../../type-definitions/enumerations/ServiceSuspensionType.md#automatic) \| [`SUBSCRIPTION_QUOTA_EXCEEDED`](../../type-definitions/enumerations/ServiceSuspensionType.md#subscription_quota_exceeded) \| [`QUOTA_EXCEEDED`](../../type-definitions/enumerations/ServiceSuspensionType.md#quota_exceeded) \| [`PAYMENT_FAILED`](../../type-definitions/enumerations/ServiceSuspensionType.md#payment_failed) \| `null`; `timestamp`: `number`; `reason`: `string`; `changedBy`: `string`; `isCurrent`: `boolean`; `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; \}[] \| `null` | - | [src/core/account/organization.schema.ts:117](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L117) |
| <a id="platformemail"></a> `platformEmail?` | `string` \| `null` | - | [src/core/account/organization.schema.ts:118](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L118) |
| <a id="primaryemail"></a> `primaryEmail?` | `string` | - | [src/core/account/organization.schema.ts:119](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L119) |
| <a id="primaryphone"></a> `primaryPhone?` | `string` | - | [src/core/account/organization.schema.ts:120](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L120) |
| <a id="primaryslug"></a> `primarySlug?` | `string` \| `null` | - | [src/core/account/organization.schema.ts:121](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L121) |
| <a id="primarywiilurl"></a> `primaryWiilUrl?` | `string` \| `null` | - | [src/core/account/organization.schema.ts:122](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L122) |
| <a id="transactionscurrency"></a> `transactionsCurrency?` | `string` \| `null` | - | [src/core/account/organization.schema.ts:123](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L123) |
| <a id="primarylanguage"></a> `primaryLanguage?` | `string` \| `null` | - | [src/core/account/organization.schema.ts:124](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L124) |
| <a id="businessinformation"></a> `businessInformation?` | `string` \| `null` | - | [src/core/account/organization.schema.ts:125](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L125) |
| <a id="detailedbusinessinformation"></a> `detailedBusinessInformation?` | `string` \| `null` | - | [src/core/account/organization.schema.ts:126](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L126) |
| <a id="logoimageurl"></a> `logoImageUrl?` | `string` \| `null` | - | [src/core/account/organization.schema.ts:127](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L127) |
| <a id="bannerimageurl"></a> `bannerImageUrl?` | `string` \| `null` | - | [src/core/account/organization.schema.ts:128](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L128) |
| <a id="isverified"></a> `isVerified` | `boolean` | - | [src/core/account/organization.schema.ts:129](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L129) |
| <a id="kybverifiedat"></a> `kybVerifiedAt?` | `number` \| `null` | - | [src/core/account/organization.schema.ts:130](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L130) |
| <a id="kybverificationexpiresat"></a> `kybVerificationExpiresAt?` | `number` \| `null` | - | [src/core/account/organization.schema.ts:131](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L131) |
| <a id="id"></a> `id` | `string` | - | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | - | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | - | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/base.schema.ts#L10) |

## Example

```typescript
const organization: Organization = {
  id: 'org_123',
  companyName: 'Acme Dental',
  primaryRegionId: 'us-east',
  businessVerticalId: 'healthcare',
  address: { street: '1 Main St', city: 'Austin', state: 'TX', postalCode: '78701', country: 'US' },
  serviceStatus: ServiceStatus.ACTIVE,
  primaryEmail: 'owner@acmedental.com',
  primaryLanguage: 'en',
  isVerified: false,
};
```
