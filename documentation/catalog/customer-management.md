# Customer Management System Overview

This document provides comprehensive documentation for the Customer Management system, covering customer profiles, customer groups, and shipping addresses.

## Table of Contents

1. [Overview](#overview)
2. [Customer](#customer)
3. [CustomerGroup](#customergroup)
4. [ShippingAddress](#shippingaddress)
5. [Query Options](#query-options)
6. [Relationships](#relationships)
7. [Best Practices](#best-practices)

---

## Overview

The Customer Management system provides a complete solution for managing customer data. It supports:

- **Customer profiles** with contact information, preferences, photo, date of birth, nickname, gender, emergency contact, referral, owner, and lifecycle stage
- **Customer groups** for pricing tiers, discounts, and B2B payment terms (Retail, Wholesale, VIP)
- **Shipping addresses** with recipient details, delivery instructions, and map coordinates
- **Custom fields** for business-specific customer attributes
- **Multi-channel tracking** via channel IDs and per-integration channel mappings
- **Contact preferences** including preferred language, contact method, call priority, and best time to call
- **Verification state** maintained by the platform (payment and email verification)
- **Anonymization and resolution state** maintained by the platform (read-only)

---

## Customer

Individual customer record with contact information, preferences, and custom fields.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "customerId": { "type": ["string", "null"] },
    "customerGroupId": { "type": ["string", "null"] },
    "phone_number": { "type": ["string", "null"], "pattern": "^\\+?[1-9]\\d{1,14}$" },
    "firstname": { "type": ["string", "null"] },
    "lastname": { "type": ["string", "null"] },
    "photoUrl": { "type": ["string", "null"], "format": "uri" },
    "dateOfBirth": { "type": ["string", "null"], "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "company": { "type": "string" },
    "timezone": { "type": "string" },
    "email": { "type": "string", "format": "email" },
    "preferred_language": { "type": "string", "default": "en" },
    "call_priority": { "type": "string", "enum": ["high", "medium", "low"], "default": "medium" },
    "preferred_contact_method": { "type": "string", "enum": ["email", "phone", "sms"], "default": "email" },
    "best_time_to_call": { "type": "string", "enum": ["morning", "afternoon", "evening", "anytime"] },
    "notes": { "type": "string" },
    "tags": { "type": "array", "items": { "type": "string" } },
    "custom_fields": { "type": "object", "additionalProperties": true },
    "channelId": { "type": ["string", "null"] },
    "address": { "$ref": "#/$defs/Address" },
    "isValidatedNames": { "type": "boolean", "default": false },
    "nickname": { "type": ["string", "null"], "minLength": 1, "maxLength": 80 },
    "gender": { "type": ["string", "null"], "enum": ["female", "male", "non_binary", "other", "prefer_not_to_say", null] },
    "emergencyContact": { "oneOf": [{ "$ref": "#/$defs/CustomerEmergencyContact" }, { "type": "null" }] },
    "referralSource": { "type": ["string", "null"], "minLength": 1, "maxLength": 200 },
    "referredByCustomerId": { "type": ["string", "null"], "minLength": 1 },
    "assignedUserAccountId": { "type": ["string", "null"], "minLength": 1 },
    "lifecycleStage": { "type": "string", "enum": ["lead", "customer"] },
    "customerSince": { "type": ["string", "null"], "format": "date" },
    "channelMappings": {
      "type": ["array", "null"],
      "items": {
        "type": "object",
        "properties": {
          "businessIntegrationConfigurationId": { "type": "string" },
          "businessIntegrationProvider": { "type": "string" },
          "externalCustomerId": { "type": "string" }
        },
        "required": ["businessIntegrationConfigurationId", "businessIntegrationProvider", "externalCustomerId"]
      }
    },
    "isVerified": { "type": "boolean", "default": false, "readOnly": true },
    "emailVerifiedAt": { "type": ["integer", "null"], "minimum": 0, "readOnly": true },
    "paymentVerifiedAt": { "type": ["integer", "null"], "minimum": 0, "readOnly": true },
    "isAnonymized": { "type": "boolean", "readOnly": true },
    "anonymizedAt": { "type": ["integer", "null"], "minimum": 0, "readOnly": true },
    "resolvedCustomerId": { "type": ["string", "null"], "readOnly": true },
    "resolvedAt": { "type": ["integer", "null"], "minimum": 0, "readOnly": true }
  },
  "required": ["id", "preferred_language", "call_priority", "preferred_contact_method", "isValidatedNames", "isVerified"],
  "$defs": {
    "CustomerEmergencyContact": {
      "type": "object",
      "properties": {
        "name": { "type": "string", "minLength": 1, "maxLength": 120 },
        "phone": { "type": "string", "pattern": "^\\+?[1-9]\\d{1,14}$" },
        "relationship": { "type": ["string", "null"], "minLength": 1, "maxLength": 60 }
      },
      "required": ["name", "phone"]
    }
  }
}
```

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `id` | string | Yes | - | Unique identifier (from BaseModelSchema) |
| `customerId` | string \| null | No | - | External system customer ID for CRM integration |
| `customerGroupId` | string \| null | No | - | Customer group for pricing/terms |
| `phone_number` | string \| null | No | - | Primary phone in E.164 format (e.g., +14155552671); a missing leading `+` is added |
| `firstname` | string \| null | No | - | Customer's first name |
| `lastname` | string \| null | No | - | Customer's last name |
| `photoUrl` | string (URL) \| null | No | - | Customer profile photo URL |
| `dateOfBirth` | string \| null | No | - | Date of birth in `YYYY-MM-DD` format |
| `company` | string | No | - | Company name for business customers |
| `timezone` | string | No | - | IANA timezone (e.g., "America/New_York") |
| `email` | string | No | - | Primary email address |
| `preferred_language` | string | Yes | `"en"` | ISO 639-1 language code |
| `call_priority` | enum | Yes | `"medium"` | Priority level for customer calls and support |
| `preferred_contact_method` | enum | Yes | `"email"` | Preferred notification channel |
| `best_time_to_call` | enum | No | - | Optimal time for phone contact |
| `notes` | string | No | - | Internal staff notes |
| `tags` | string[] | No | - | Categorization labels for segmentation |
| `custom_fields` | object | No | - | Key-value storage for business-specific attributes |
| `channelId` | string \| null | No | - | Communication channel where the customer was created |
| `address` | Address | No | - | Primary physical address (country is an ISO 3166-1 alpha-2 code, normalized to upper case) |
| `isValidatedNames` | boolean | Yes | false | Whether names have been verified |
| `nickname` | string \| null | No | - | Name the customer prefers to be called (trimmed, 1-80 chars) |
| `gender` | CustomerGender \| null | No | - | Customer's gender, only when the customer chose to share it |
| `emergencyContact` | CustomerEmergencyContact \| null | No | - | Who to contact in an emergency |
| `referralSource` | string \| null | No | - | How the customer heard about the business or who referred them, as free text (trimmed, 1-200 chars) |
| `referredByCustomerId` | string \| null | No | - | Existing customer of this organization who referred this customer (trimmed, min 1 char) |
| `assignedUserAccountId` | string \| null | No | - | Team member (user account) responsible for this customer; must be an active member of the organization (trimmed, min 1 char) |
| `lifecycleStage` | CustomerLifecycleStage | No | - | Whether the person is still a lead or already a customer; when absent the person is a customer. Not nullable |
| `customerSince` | string (`YYYY-MM-DD`) \| null | No | - | Date the person became a customer (valid calendar date); when null the customer has been one since the record was created |
| `channelMappings` | CustomerChannelMapping[] \| null | No | - | External customer ID per business integration |
| `isVerified` | boolean | Yes | false | Whether the customer has completed a successful payment with the organization; locks identity fields, email included. Read-only |
| `emailVerifiedAt` | number \| null | No | - | When the customer proved ownership of the email; locks the email. Read-only |
| `paymentVerifiedAt` | number \| null | No | - | When a successful payment verified the customer. Read-only |
| `isAnonymized` | boolean | No | - | Whether identifying customer data has been irreversibly anonymized. Read-only |
| `anonymizedAt` | number \| null | No | - | When the customer data was irreversibly anonymized. Read-only |
| `resolvedCustomerId` | string \| null | No | - | Customer this record was verified to be; channel lookups of this record follow it. Read-only |
| `resolvedAt` | number \| null | No | - | When this record was resolved to another customer. Read-only |
| `createdAt` | number | No | - | Creation timestamp (from BaseModelSchema) |
| `updatedAt` | number | No | - | Last update timestamp (from BaseModelSchema) |

**Requests:** `CreateCustomer` accepts every field except `id`, `createdAt`, `updatedAt`, and the read-only fields (`isVerified`, `emailVerifiedAt`, `paymentVerifiedAt`, `isAnonymized`, `anonymizedAt`, `resolvedCustomerId`, `resolvedAt`). `UpdateCustomer` makes all of those optional (with required `id`) and leaves omitted fields unchanged.

### Address

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `street` | string | Yes | Primary street address (min 2 chars) |
| `street2` | string \| null | No | Apartment, suite, or unit |
| `city` | string | Yes | City or municipality (min 2 chars) |
| `state` | string | Yes | State, province, or region (min 2 chars) |
| `postalCode` | string | Yes | ZIP or postal code (min 2 chars) |
| `country` | string | Yes | ISO 3166-1 alpha-2 country code (e.g., `US`) |

### CustomerEmergencyContact

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | Emergency contact's name (trimmed, 1-120 chars) |
| `phone` | string | Yes | Emergency contact's phone number in E.164 format; a missing leading `+` is added |
| `relationship` | string \| null | No | Relationship to the customer, e.g. `Mother`, `Partner` (trimmed, 1-60 chars) |

### CustomerChannelMapping

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `businessIntegrationConfigurationId` | string | Yes | Business integration configuration ID for this mapping |
| `businessIntegrationProvider` | enum | Yes | Business integration provider (e.g., `HUBSPOT`, `SHOPIFY`) |
| `externalCustomerId` | string | Yes | Customer ID in the external system |

### Enums

**CallPriority:**

| Value | Description |
|-------|-------------|
| `high` | High priority |
| `medium` | Medium priority (default) |
| `low` | Low priority |

**PreferredContactMethod:**

| Value | Description |
|-------|-------------|
| `email` | Contact via email |
| `phone` | Contact via phone call |
| `sms` | Contact via text message |

**BestTimeToCall:**

| Value | Description |
|-------|-------------|
| `morning` | Morning hours (typically 8am-12pm) |
| `afternoon` | Afternoon hours (typically 12pm-5pm) |
| `evening` | Evening hours (typically 5pm-9pm) |
| `anytime` | Any time |

**CustomerGender:**

| Value | Description |
|-------|-------------|
| `female` | Female |
| `male` | Male |
| `non_binary` | Non-binary |
| `other` | Other |
| `prefer_not_to_say` | Prefers not to say |

**CustomerLifecycleStage:**

| Value | Description |
|-------|-------------|
| `lead` | Still a lead |
| `customer` | Already a customer (assumed when absent) |

### Example

```json
{
  "id": "cust_abc123",
  "customerId": "CRM-12345",
  "customerGroupId": "grp_wholesale",
  "phone_number": "+14155552671",
  "firstname": "Jane",
  "lastname": "Smith",
  "photoUrl": null,
  "dateOfBirth": "1988-06-21",
  "company": "Acme Corp",
  "timezone": "America/New_York",
  "email": "jane.smith@acme.com",
  "preferred_language": "en",
  "call_priority": "high",
  "preferred_contact_method": "email",
  "best_time_to_call": "afternoon",
  "notes": "VIP customer, prefers expedited shipping",
  "tags": ["vip", "corporate", "frequent-buyer"],
  "custom_fields": {
    "loyalty_points": 5000,
    "account_manager": "John Doe"
  },
  "channelId": "channel_web",
  "address": {
    "street": "123 Main St",
    "street2": null,
    "city": "San Francisco",
    "state": "CA",
    "postalCode": "94102",
    "country": "US"
  },
  "isValidatedNames": true,
  "nickname": "Janie",
  "gender": "female",
  "emergencyContact": {
    "name": "Robert Smith",
    "phone": "+14155550188",
    "relationship": "Spouse"
  },
  "referralSource": "Referred by a colleague",
  "referredByCustomerId": "cust_def456",
  "assignedUserAccountId": "ua_account_mgr_1",
  "lifecycleStage": "customer",
  "customerSince": "2021-03-15",
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_hubspot",
      "businessIntegrationProvider": "HUBSPOT",
      "externalCustomerId": "hs_contact_901"
    }
  ],
  "isVerified": true,
  "emailVerifiedAt": null,
  "paymentVerifiedAt": 1699940000,
  "isAnonymized": false,
  "anonymizedAt": null,
  "resolvedCustomerId": null,
  "resolvedAt": null,
  "createdAt": 1699900000,
  "updatedAt": 1699950000
}
```

---

## CustomerGroup

Groups customers for pricing tiers, discounts, and payment terms.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `id` | string | Yes | - | Unique identifier |
| `name` | string | Yes | - | Group name (e.g., Retail, Wholesale, VIP) |
| `description` | string \| null | No | - | Group description |
| `code` | string \| null | No | - | Short code (e.g., WS, VIP, GOLD) |
| `defaultPriceListId` | string \| null | No | - | Default price list for this group |
| `discountPercent` | number (0-100) \| null | No | - | Default discount percentage for this group |
| `paymentTerms` | enum | Yes | `"immediate"` | Default payment terms (see [PaymentTerms](#paymentterms)) |
| `customPaymentTermsDays` | integer \| null | No | - | Payment terms in days when `paymentTerms` is `custom` |
| `creditLimit` | number \| null | No | - | Credit limit for this group |
| `minOrderAmount` | number \| null | No | - | Minimum order amount for this group |
| `freeShippingThreshold` | number \| null | No | - | Order amount threshold for free shipping |
| `isDefault` | boolean | Yes | false | Whether this is the default group |
| `isActive` | boolean | Yes | true | Whether this group is active |
| `priority` | integer | Yes | 0 | Priority for group assignment (higher = higher priority) |
| `channelMappings` | CustomerGroupChannelMapping[] \| null | No | - | External customer group ID per business integration (`externalCustomerGroupId`) |
| `createdAt` | number | No | - | Creation timestamp |
| `updatedAt` | number | No | - | Last update timestamp |

**Requests:** `CreateCustomerGroup` accepts every field except `id`, `createdAt`, and `updatedAt`. `UpdateCustomerGroup` makes them optional (with required `id`) and leaves omitted fields unchanged.

### PaymentTerms

| Value | Description |
|-------|-------------|
| `immediate` | Payment due immediately (default) |
| `net_7` | Payment due in 7 days |
| `net_15` | Payment due in 15 days |
| `net_30` | Payment due in 30 days |
| `net_45` | Payment due in 45 days |
| `net_60` | Payment due in 60 days |
| `net_90` | Payment due in 90 days |
| `custom` | Custom terms (set `customPaymentTermsDays`) |

### Validation Rules

| Rule | Description |
|------|-------------|
| name minimum length | Name must be at least 1 character |
| discountPercent range | 0-100 |
| customPaymentTermsDays | Positive integer |
| creditLimit, minOrderAmount, freeShippingThreshold | Non-negative |
| Single default | Only one group should have `isDefault: true` |

### Example

```json
{
  "id": "grp_wholesale",
  "name": "Wholesale",
  "description": "Wholesale customers with volume discounts",
  "code": "WS",
  "defaultPriceListId": "pl_wholesale",
  "discountPercent": 10,
  "paymentTerms": "net_30",
  "customPaymentTermsDays": null,
  "creditLimit": 25000,
  "minOrderAmount": 500,
  "freeShippingThreshold": 1000,
  "isDefault": false,
  "isActive": true,
  "priority": 10,
  "channelMappings": null,
  "createdAt": 1699900000,
  "updatedAt": 1699900000
}
```

### Common Customer Groups

| Name | Code | Description |
|------|------|-------------|
| Retail | RTL | Standard retail customers (often default) |
| Wholesale | WS | Volume buyers with bulk pricing |
| VIP | VIP | Premium customers with special perks |
| Gold Tier | GOLD | Loyalty program top tier |
| Corporate | CORP | Business/corporate accounts |

---

## ShippingAddress

Customer shipping address record with delivery details.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `id` | string | Yes | - | Unique identifier |
| `customerId` | string | Yes | - | Customer this address belongs to |
| `street` | string | Yes | - | Primary street address |
| `street2` | string | No | - | Secondary line (apt, suite, unit) |
| `city` | string | Yes | - | City or municipality |
| `state` | string | Yes | - | State, province, or region |
| `postalCode` | string | Yes | - | ZIP or postal code |
| `country` | string | Yes | - | Country code or name |
| `recipientName` | string | No | - | Name of recipient |
| `phoneNumber` | string \| null | No | - | Contact phone for delivery (E.164; a missing leading `+` is added) |
| `instructions` | string | No | - | Special delivery instructions |
| `coordinates` | GeoCoordinates \| null | No | - | Latitude (-90 to 90) and longitude (-180 to 180) of the address, when known; never guessed |
| `isPrimary` | boolean | Yes | false | Whether this is the primary address |
| `createdAt` | number | No | - | Creation timestamp |
| `updatedAt` | number | No | - | Last update timestamp |

### Validation Rules

| Rule | Error Message |
|------|---------------|
| street minimum 2 | "Street must be 2 or more characters long" |
| city minimum 2 | "City must be 2 or more characters long" |
| state minimum 2 | "State must be 2 or more characters long" |
| postalCode minimum 2 | "Postal code must be 2 or more characters long" |
| country minimum 2 | "Country must be 2 or more characters long" |
| phoneNumber format | "Invalid phone number format" (E.164) |
| coordinates range | latitude within -90 to 90, longitude within -180 to 180 |

### Example

```json
{
  "id": "addr_xyz789",
  "customerId": "cust_abc123",
  "street": "456 Oak Avenue",
  "street2": "Suite 200",
  "city": "Los Angeles",
  "state": "CA",
  "postalCode": "90001",
  "country": "US",
  "recipientName": "Jane Smith",
  "phoneNumber": "+13105551234",
  "instructions": "Leave at front desk, call upon arrival",
  "coordinates": {
    "latitude": 34.0522,
    "longitude": -118.2437
  },
  "isPrimary": true,
  "createdAt": 1699900000,
  "updatedAt": 1699900000
}
```

---

## Query Options

### CustomerFilters

| Field | Type | Description |
|-------|------|-------------|
| search | string | Text search across name/email/phone |
| preferredContactMethod | array | Filter by contact method(s) |
| tags | array | Filter by tags |
| channelId | string | Filter by channel ID |
| customerGroupId | string | Filter by customer group |

**Pagination:** list endpoints accept

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| page | integer | Yes | Page number (1-indexed) |
| pageSize | integer | Yes | Items per page |

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────┐
│                 CUSTOMER MANAGEMENT STRUCTURE                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌─────────────────┐                                           │
│   │  CustomerGroup  │                                           │
│   │  (pricing tier) │                                           │
│   └────────┬────────┘                                           │
│            │                                                     │
│            │ 1:N (customerGroupId)                              │
│            ▼                                                     │
│   ┌─────────────────┐         ┌─────────────────┐              │
│   │    Customer     │────────▶│ ShippingAddress │              │
│   │                 │   1:N   │                 │              │
│   │  - firstname    │         │  - street       │              │
│   │  - lastname     │         │  - city         │              │
│   │  - email        │         │  - state        │              │
│   │  - phone_number │         │  - postalCode   │              │
│   │  - tags         │         │  - country      │              │
│   │  - custom_fields│         │  - isPrimary    │              │
│   │  - address      │         │  - instructions │              │
│   └─────────────────┘         └─────────────────┘              │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Key Relationships

| From | To | Relationship | Description |
|------|----|--------------|-------------|
| Customer | CustomerGroup | N:1 | Customers belong to a pricing group |
| Customer | ShippingAddress | 1:N | Customers can have multiple shipping addresses |

---

## Best Practices

### Customer Data

1. **Validate phone numbers** - Always store phone numbers in E.164 format for consistency.

2. **Use customer groups** - Assign customers to groups for pricing, payment terms, and promotional targeting.

3. **Track channel origin** - Populate `channelId` to understand customer acquisition sources.

4. **Leverage custom fields** - Use `custom_fields` for business-specific attributes rather than modifying the schema.

5. **Tag strategically** - Use `tags` for flexible segmentation (e.g., ["vip", "gluten-free", "local"]).

### Contact Preferences

6. **Respect preferences** - Always use the customer's `preferred_contact_method` for outreach.

7. **Honor time preferences** - Schedule calls within `best_time_to_call` windows when specified, ordered by `call_priority`.

8. **Set language correctly** - Use `preferred_language` for all customer communications.

### Shipping Addresses

9. **Mark primary address** - Ensure one address has `isPrimary: true` for default selection.

10. **Capture delivery instructions** - Always ask for `instructions` to improve delivery success.

11. **Include recipient name** - Populate `recipientName` when shipping to someone other than the customer.

### Data Quality

12. **Verify names** - Set `isValidatedNames: true` only after confirming customer identity.

13. **Keep notes current** - Update `notes` with relevant customer interactions and preferences.

14. **Deduplicate carefully** - Use `email` and `phone_number` for deduplication checks.

15. **Expect locked identities** - Once `isVerified` is true (or `emailVerifiedAt` is set), the platform locks the customer's identity fields or email.

---

## Quick Reference

### Enums

| Enum | Values |
|------|--------|
| CallPriority | high, medium, low |
| PreferredContactMethod | email, phone, sms |
| BestTimeToCall | morning, afternoon, evening, anytime |
| CustomerGender | female, male, non_binary, other, prefer_not_to_say |
| CustomerLifecycleStage | lead, customer |
| PaymentTerms | immediate, net_7, net_15, net_30, net_45, net_60, net_90, custom |
