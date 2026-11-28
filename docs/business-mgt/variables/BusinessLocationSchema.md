[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / BusinessLocationSchema

# Variable: BusinessLocationSchema

```ts
const BusinessLocationSchema: ZodObject<BusinessLocation>;
```

Defined in: [src/core/business-mgt/business-location.schema.ts:318](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/business-mgt/business-location.schema.ts#L318)

Zod schema for Business Location validation.

A Business Location is a physical or operational site belonging to an organization.
It captures the operating context for that site â€” contact details, weekly operating
hours, address, geographic coordinates, active state, and per-location settings.

## Remarks

**Architecture Context:**
- **Extends**: BaseModelSchema (inherits `id`, `createdAt`, `updatedAt`)
- **Composes**: BusinessAddressSchema (address with country-based postal code policy),
  [WeeklyScheduleSchema](../../type-definitions/variables/WeeklyScheduleSchema.md) (operating hours), [GeoCoordinatesSchema](GeoCoordinatesSchema.md) (map placement)

**Field Notes:**
- `businessHours` is required â€” every location must declare a weekly schedule
- `isActive` is the location's operational state
- `isVerified`, `verifiedAt`, `verificationProvider`, `verificationReferenceId`, and `verificationExpiresAt` are set by the platform's physical-location verification (read-only)
- Each settings section, when set, replaces the organization's section for this location; null or absent inherits it

## Example

```typescript
const location: BusinessLocation = {
  id: 'loc_downtown',
  name: 'Downtown Branch',
  code: 'DTWN',
  isPrimary: true,
  isActive: true,
  isVerified: false,
  timezone: 'America/New_York',
  businessHours: {
    '1': { isOpen: true, startTime: '09:00', endTime: '17:00' },
  },
  phoneNumber: '+15551234567',
  email: 'downtown@example.com',
  coordinates: { latitude: 39.7817, longitude: -89.6501 },
  createdAt: Date.now(),
  updatedAt: Date.now(),
};
```
