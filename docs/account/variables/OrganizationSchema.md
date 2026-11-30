[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [account](../README.md) / OrganizationSchema

# Variable: OrganizationSchema

```ts
const OrganizationSchema: ZodObject<Organization>;
```

Defined in: [src/core/account/organization.schema.ts:109](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/account/organization.schema.ts#L109)

Zod schema for organization entity.

Represents a complete organization (company/business account) within the platform,
including identity, contact details, service status tracking, and KYB verification status.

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
