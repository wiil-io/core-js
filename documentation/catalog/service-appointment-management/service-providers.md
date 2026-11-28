# Service Providers Domain

This document details the service provider schemas for managing staff members who perform services.

## Table of Contents

1. [ServicePerson](#serviceperson)
2. [ServiceProvider](#serviceprovider)
3. [ServiceProviderTimeOff](#serviceprovidertimeoff)
4. [Query Options](#query-options)

---

## ServicePerson

Represents a staff member or provider who can perform services.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "locationId": { "type": ["string", "null"] },
    "userAccountId": { "type": ["string", "null"] },
    "name": { "type": "string" },
    "avatar": { "type": ["string", "null"], "format": "uri" },
    "description": { "type": ["string", "null"] },
    "skills": { "type": ["array", "null"], "items": { "type": "string" } },
    "commissionPercent": { "type": ["number", "null"], "minimum": 0, "maximum": 100 },
    "scheduleId": { "type": ["string", "null"] },
    "workingHours": {
      "type": ["object", "null"],
      "propertyNames": { "pattern": "^[0-6]$" },
      "additionalProperties": { "$ref": "#/$defs/DaySchedule" }
    },
    "bookableOnline": { "type": "boolean", "default": true },
    "bookableByStaff": { "type": "boolean", "default": true },
    "isActive": { "type": "boolean", "default": true },
    "showInCatalog": { "type": ["boolean", "null"] },
    "channelMappings": {
      "type": ["array", "null"],
      "items": {
        "type": "object",
        "properties": {
          "businessIntegrationConfigurationId": { "type": "string" },
          "businessIntegrationProvider": { "type": "string" },
          "externalServicePersonId": { "type": "string" }
        },
        "required": ["businessIntegrationConfigurationId", "businessIntegrationProvider", "externalServicePersonId"]
      }
    }
  },
  "required": ["id", "name", "bookableOnline", "bookableByStaff", "isActive"]
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique identifier (from BaseModelSchema) |
| `locationId` | string \| null | No | Location assignment. Null = available at all locations |
| `userAccountId` | string \| null | No | Linked user account for staff login and calendar sync |
| `name` | string | Yes | Display name shown to customers during booking |
| `avatar` | string (URL) \| null | No | Provider avatar URL |
| `description` | string \| null | No | Bio/description displayed during booking |
| `skills` | string[] \| null | No | Skill IDs this provider can perform |
| `commissionPercent` | number (0-100) \| null | No | Commission percentage for payroll |
| `scheduleId` | string \| null | No | Link to scheduling system for availability |
| `workingHours` | WeeklySchedule \| null | No | Working hours in the booking location's timezone, keyed by weekday `"0"`-`"6"` (Sunday = `"0"`); each day is `{ isOpen, startTime, endTime, breakTimes? }` with `HH:MM` times and `breakTimes` as `{ start, end }`. Missing or null adds no restriction; an empty object means no working days. An update replaces the complete schedule |
| `bookableOnline` | boolean | Yes | Whether customers can book online (default: true) |
| `bookableByStaff` | boolean | Yes | Whether staff can assign internally (default: true) |
| `isActive` | boolean | Yes | Whether provider is active (default: true) |
| `showInCatalog` | boolean \| null | No | Whether to show this provider in service catalog listings |
| `channelMappings` | ServicePersonChannelMapping[] \| null | No | External service person ID per business integration |
| `createdAt` | number | No | Creation timestamp (from BaseModelSchema) |
| `updatedAt` | number | No | Last update timestamp (from BaseModelSchema) |

### ServicePersonChannelMapping

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `businessIntegrationConfigurationId` | string | Yes | Business integration configuration ID for this mapping |
| `businessIntegrationProvider` | enum | Yes | Business integration provider (e.g., `SQUARE`, `ZOHO_BOOKINGS`) |
| `externalServicePersonId` | string | Yes | Staff member ID in the external system |

### Example

```json
{
  "id": "sp_abc123",
  "locationId": "loc_downtown",
  "userAccountId": "user_jane",
  "name": "Jane Smith",
  "avatar": "https://example.com/avatars/jane.jpg",
  "description": "Senior stylist with 10 years experience",
  "skills": ["skill_haircut", "skill_coloring", "skill_styling"],
  "commissionPercent": 45,
  "scheduleId": "sched_jane_2024",
  "workingHours": {
    "1": { "isOpen": true, "startTime": "09:00", "endTime": "17:00", "breakTimes": [{ "start": "12:00", "end": "12:30" }] },
    "2": { "isOpen": true, "startTime": "09:00", "endTime": "17:00" },
    "3": { "isOpen": false, "startTime": "00:00", "endTime": "00:00" }
  },
  "bookableOnline": true,
  "bookableByStaff": true,
  "isActive": true,
  "showInCatalog": true,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalServicePersonId": "sq_team_member_42"
    }
  ],
  "createdAt": 1699900000,
  "updatedAt": 1699900000
}
```

---

## ServiceProvider

Links services to providers with optional price/duration overrides.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "serviceId": { "type": "string" },
    "providerId": { "type": "string" },
    "priceOverride": { "type": ["number", "null"], "minimum": 0, "default": null },
    "durationOverride": { "type": ["integer", "null"], "exclusiveMinimum": 0, "default": null },
    "active": { "type": "boolean", "default": true }
  },
  "required": ["id", "serviceId", "providerId", "priceOverride", "durationOverride", "active"]
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique identifier |
| `serviceId` | string | Yes | Service ID being assigned |
| `providerId` | string | Yes | Provider ID (typically ServicePerson ID) |
| `priceOverride` | number \| null | Yes | Provider-specific price (default: null = use service default) |
| `durationOverride` | number \| null | Yes | Provider-specific duration in minutes (default: null = use service default) |
| `active` | boolean | Yes | Whether assignment is active (default: true) |

Create requests may omit `priceOverride`, `durationOverride`, and `active`; their defaults apply. Update requests change only the supplied fields.

### Example

```json
{
  "id": "svp_xyz789",
  "serviceId": "svc_haircut",
  "providerId": "sp_abc123",
  "priceOverride": 55.00,
  "durationOverride": 45,
  "active": true,
  "createdAt": 1699900000,
  "updatedAt": 1699900000
}
```

---

## ServiceProviderTimeOff

Time-off records for periods when providers are unavailable.

### Enums

```json
{
  "type": ["recurring", "specific"],
  "status": ["approved", "pending", "rejected"]
}
```

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "providerId": { "type": "string" },
    "type": { "type": "string", "enum": ["recurring", "specific"] },
    "startDate": { "type": "number" },
    "endDate": { "type": "number" },
    "reason": { "type": ["string", "null"] },
    "status": { "type": "string", "enum": ["approved", "pending", "rejected"], "default": "pending" },
    "recurrence": {
      "oneOf": [
        {
          "type": "object",
          "properties": {
            "dayOfWeek": {
              "type": "array",
              "minItems": 1,
              "items": { "type": "string", "pattern": "^[0-6]$" }
            }
          },
          "required": ["dayOfWeek"]
        },
        { "type": "null" }
      ]
    }
  },
  "required": ["id", "providerId", "type", "startDate", "endDate", "status"]
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique identifier |
| `providerId` | string | Yes | Provider ID (ServicePerson ID) |
| `type` | enum | Yes | "recurring" or "specific" |
| `startDate` | number | Yes | Start date/time (Unix timestamp) |
| `endDate` | number | Yes | End date/time (Unix timestamp) |
| `reason` | string \| null | No | Reason for time off |
| `status` | enum | Yes | Approval status (default: "pending") |
| `recurrence` | object \| null | No | Recurrence rule (required if type = "recurring") |

### Recurrence Object

| Field | Type | Description |
|-------|------|-------------|
| `dayOfWeek` | string[] | Days of week (0=Sunday, 6=Saturday) |

### Validation Rules

- `endDate` must be >= `startDate`
- If `type` is "recurring", `recurrence` is required
- If `type` is "specific", `recurrence` must be null/empty

### Examples

**One-time vacation:**

```json
{
  "id": "pto_vacation1",
  "providerId": "sp_abc123",
  "type": "specific",
  "startDate": 1704067200,
  "endDate": 1704672000,
  "reason": "Holiday vacation",
  "status": "approved",
  "recurrence": null
}
```

**Weekly recurring (every Monday off):**

```json
{
  "id": "pto_mondays",
  "providerId": "sp_abc123",
  "type": "recurring",
  "startDate": 1704067200,
  "endDate": 1735689600,
  "reason": "Regular day off",
  "status": "approved",
  "recurrence": {
    "dayOfWeek": ["1"]
  }
}
```

---

## Query Options

### ServiceProviderTimeOffFilters

```json
{
  "type": "object",
  "properties": {
    "providerId": { "type": "string" },
    "type": { "type": "string", "enum": ["recurring", "specific"] },
    "status": { "type": "string", "enum": ["approved", "pending", "rejected"] },
    "fromDate": { "type": "number" },
    "toDate": { "type": "number" }
  }
}
```
