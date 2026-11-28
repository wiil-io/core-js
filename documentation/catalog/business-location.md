# Business Location Domain

This document details the Business Location schema used across business management. A Business Location is a physical or operational site that carries contact details, operating hours, geographic coordinates, active state, verification state, and optional per-location settings, and is referenced by downstream business-management resources.

## Table of Contents

1. [Overview](#overview)
2. [BusinessLocation](#businesslocation)
3. [GeoCoordinates](#geocoordinates)
4. [Location Settings](#location-settings)
5. [Create and Update](#create-and-update)
6. [Implementation Notes](#implementation-notes)

---

## Overview

A location groups operating context (hours, address, coordinates, contact details, settings) under a single addressable record.

```text
BusinessLocation
  -> BusinessAddressSchema (address)
  -> WeeklyScheduleSchema (businessHours)
  -> GeoCoordinatesSchema (coordinates)
  -> BusinessLocationChannelMapping[] (channelMappings)
  -> appointment / productOrder / inDiningOrder / menuOrder / property / check-in settings
```

Locations extend the shared base model, inheriting `id`, `createdAt`, and `updatedAt`.

---

## BusinessLocation

Represents a physical or operational site.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "name": { "type": "string", "minLength": 1 },
    "code": { "type": "string" },
    "externalLocationId": { "type": ["string", "null"] },
    "isPrimary": { "type": "boolean", "default": false },
    "isActive": { "type": "boolean", "default": true },
    "isVerified": { "type": "boolean", "default": false, "readOnly": true },
    "verifiedAt": { "type": ["integer", "null"], "minimum": 0, "readOnly": true },
    "verificationProvider": { "type": ["string", "null"], "minLength": 1, "readOnly": true },
    "verificationReferenceId": { "type": ["string", "null"], "minLength": 1, "readOnly": true },
    "verificationExpiresAt": { "type": ["integer", "null"], "minimum": 0, "readOnly": true },
    "timezone": { "type": "string" },
    "businessHours": { "$ref": "#/$defs/WeeklySchedule" },
    "phoneNumber": { "type": "string" },
    "email": { "type": "string", "format": "email" },
    "address": { "$ref": "#/$defs/BusinessAddress" },
    "coordinates": { "oneOf": [{ "$ref": "#/$defs/GeoCoordinates" }, { "type": "null" }] },
    "metadata": { "type": "object", "additionalProperties": true },
    "channelMappings": {
      "type": ["array", "null"],
      "items": { "$ref": "#/$defs/BusinessLocationChannelMapping" }
    },
    "appointmentSettings": { "oneOf": [{ "$ref": "#/$defs/AppointmentSettings" }, { "type": "null" }] },
    "productOrderSettings": { "oneOf": [{ "$ref": "#/$defs/ProductOrderSettings" }, { "type": "null" }] },
    "inDiningOrderSettings": { "oneOf": [{ "$ref": "#/$defs/InDiningOrderSettings" }, { "type": "null" }] },
    "menuOrderSettings": { "oneOf": [{ "$ref": "#/$defs/MenuOrderSettings" }, { "type": "null" }] },
    "propertySettings": { "oneOf": [{ "$ref": "#/$defs/PropertySettings" }, { "type": "null" }] },
    "checkInSettings": { "oneOf": [{ "$ref": "#/$defs/CheckInSettings" }, { "type": "null" }] }
  },
  "required": ["id", "name", "isPrimary", "isActive", "isVerified", "businessHours"],
  "$defs": {
    "GeoCoordinates": {
      "type": "object",
      "properties": {
        "latitude": { "type": "number", "minimum": -90, "maximum": 90 },
        "longitude": { "type": "number", "minimum": -180, "maximum": 180 }
      },
      "required": ["latitude", "longitude"]
    },
    "CheckInSettings": {
      "type": "object",
      "properties": {
        "selfCheckInEnabled": { "type": "boolean", "default": false },
        "selfCheckInRadiusMeters": { "type": "integer", "minimum": 25, "maximum": 2000, "default": 150 }
      }
    },
    "BusinessAddress": {
      "type": "object",
      "properties": {
        "street": { "type": "string", "minLength": 2 },
        "street2": { "type": ["string", "null"] },
        "city": { "type": "string", "minLength": 2 },
        "state": { "type": "string", "minLength": 2 },
        "postalCode": { "type": ["string", "null"], "minLength": 2 },
        "country": { "type": "string", "pattern": "^[A-Za-z]{2}$" }
      },
      "required": ["street", "city", "state", "country"]
    },
    "BusinessLocationChannelMapping": {
      "type": "object",
      "properties": {
        "businessIntegrationConfigurationId": { "type": "string" },
        "businessIntegrationProvider": { "type": "string" },
        "externalLocationId": { "type": "string" }
      },
      "required": ["businessIntegrationConfigurationId", "businessIntegrationProvider", "externalLocationId"]
    },
    "WeeklySchedule": {
      "type": "object",
      "description": "Record of day index (0-6) to a day schedule with optional breaks.",
      "patternProperties": {
        "^[0-6]$": {
          "type": "object",
          "properties": {
            "isOpen": { "type": "boolean" },
            "startTime": { "type": "string", "pattern": "^([01]?[0-9]|2[0-3]):[0-5][0-9]$" },
            "endTime": { "type": "string", "pattern": "^([01]?[0-9]|2[0-3]):[0-5][0-9]$" },
            "breakTimes": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "start": { "type": "string", "pattern": "^([01]?[0-9]|2[0-3]):[0-5][0-9]$" },
                  "end": { "type": "string", "pattern": "^([01]?[0-9]|2[0-3]):[0-5][0-9]$" }
                },
                "required": ["start", "end"]
              }
            }
          },
          "required": ["isOpen", "startTime", "endTime"]
        }
      }
    }
  }
}
```

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `id` | string | Yes | auto-generated | Unique identifier |
| `createdAt` | number | No | auto-generated | Creation timestamp |
| `updatedAt` | number | No | auto-generated | Last modification timestamp |
| `name` | string | Yes | - | Human-readable location name |
| `code` | string | No | - | Short internal reference code |
| `externalLocationId` | string \| null | No | - | Identifier in an external system, if synced/imported |
| `isPrimary` | boolean | Yes | `false` | Whether this is the organization's primary location |
| `isActive` | boolean | Yes | `true` | Whether the location is operational |
| `isVerified` | boolean | Yes | `false` | Whether the physical location has been verified. Read-only |
| `verifiedAt` | number \| null | No | - | When the location was verified. Read-only |
| `verificationProvider` | string \| null | No | - | Provider that verified the physical location (trimmed, min 1 char). Read-only |
| `verificationReferenceId` | string \| null | No | - | Provider's reference for the verification (trimmed, min 1 char). Read-only |
| `verificationExpiresAt` | number \| null | No | - | When the verification expires. Read-only |
| `timezone` | string | No | - | IANA timezone identifier (e.g., `America/New_York`) |
| `businessHours` | WeeklySchedule | Yes | - | Weekly operating hours (day index `0-6` → schedule) |
| `phoneNumber` | string | No | - | Primary contact phone number |
| `email` | string | No | - | Primary contact email |
| `address` | BusinessAddress | No | - | Physical address (see [BusinessAddress](#businessaddress)) |
| `coordinates` | GeoCoordinates \| null | No | - | Geographic coordinates |
| `metadata` | object | No | - | Additional custom metadata |
| `channelMappings` | BusinessLocationChannelMapping[] \| null | No | - | External location ID per business integration |
| `appointmentSettings` | AppointmentSettings \| null | No | - | Location appointment settings; null inherits the organization settings |
| `productOrderSettings` | ProductOrderSettings \| null | No | - | Location product order settings; null inherits the organization settings |
| `inDiningOrderSettings` | InDiningOrderSettings \| null | No | - | Location in-dining order settings; null inherits the organization settings |
| `menuOrderSettings` | MenuOrderSettings \| null | No | - | Location menu order settings; null inherits the organization settings |
| `propertySettings` | PropertySettings \| null | No | - | Location property catalog settings; null inherits the organization settings |
| `checkInSettings` | CheckInSettings \| null | No | - | Location class check-in settings, replaced whole when set; null or absent uses the defaults (self check-in off) |

### BusinessAddress

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `street` | string | Yes | Primary street address (min 2 chars) |
| `street2` | string \| null | No | Apartment, suite, or unit |
| `city` | string | Yes | City or municipality (min 2 chars) |
| `state` | string | Yes | State, province, or region (min 2 chars) |
| `postalCode` | string \| null | Depends on country | Postal code when known (min 2 chars). Required for countries whose postal system requires it (e.g., `US`, `GB`, `DE`); optional elsewhere; not used in `HK` and `MO`. Never send placeholders such as `N/A` or `0` |
| `country` | string | Yes | ISO 3166-1 alpha-2 country code; normalized to upper case (`us` → `US`) |

### BusinessLocationChannelMapping

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `businessIntegrationConfigurationId` | string | Yes | Business integration configuration ID for this mapping |
| `businessIntegrationProvider` | enum | Yes | Business integration provider (e.g., `SQUARE`, `TOAST`, `CLOVER`) |
| `externalLocationId` | string | Yes | Location ID in the external system |

### Example

```json
{
  "id": "loc_downtown",
  "name": "Downtown Branch",
  "code": "DTWN",
  "externalLocationId": null,
  "isPrimary": true,
  "isActive": true,
  "isVerified": true,
  "verifiedAt": 1705358000,
  "verificationProvider": "google",
  "verificationReferenceId": "gref_8f2a1c",
  "verificationExpiresAt": null,
  "timezone": "America/New_York",
  "businessHours": {
    "1": {
      "isOpen": true,
      "startTime": "09:00",
      "endTime": "17:00",
      "breakTimes": [{ "start": "12:00", "end": "13:00" }]
    },
    "0": { "isOpen": false, "startTime": "00:00", "endTime": "00:00" }
  },
  "phoneNumber": "+15551234567",
  "email": "downtown@example.com",
  "address": {
    "street": "123 Main St",
    "street2": null,
    "city": "Springfield",
    "state": "IL",
    "postalCode": "62701",
    "country": "US"
  },
  "coordinates": {
    "latitude": 39.7817,
    "longitude": -89.6501
  },
  "metadata": {
    "region": "midwest"
  },
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalLocationId": "L8XYZ123"
    }
  ],
  "appointmentSettings": {
    "customerActivityPolicy": {
      "creationLimits": [{ "maxCount": 2, "windowMinutes": 60 }, { "maxCount": 3, "windowMinutes": 1440 }],
      "maxOutstanding": 2
    },
    "minAdvanceMinutes": 60,
    "maxAdvanceDays": 45,
    "allowSameDayAppointment": true,
    "appointmentBuffer": 0,
    "autoConfirmAppointments": false,
    "requireDeposit": false,
    "externalMaster": null
  },
  "productOrderSettings": null,
  "inDiningOrderSettings": null,
  "menuOrderSettings": {
    "lateAfterMinutes": 30,
    "customerActivityPolicy": {
      "creationLimits": [{ "maxCount": 2, "windowMinutes": 60 }, { "maxCount": 4, "windowMinutes": 1440 }],
      "maxOutstanding": 2
    },
    "businessDayStartTime": "04:00",
    "allowStaffOrdersWhenClosed": false,
    "externalMaster": null
  },
  "propertySettings": null,
  "checkInSettings": {
    "selfCheckInEnabled": true,
    "selfCheckInRadiusMeters": 150
  },
  "createdAt": 1705359000,
  "updatedAt": 1705359000
}
```

---

## GeoCoordinates

Reusable geographic point used by `coordinates`. The same schema (`GeoCoordinatesSchema`) places order addresses and customer shipping addresses on the map.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `latitude` | number | Yes | Latitude in decimal degrees (-90 to 90) |
| `longitude` | number | Yes | Longitude in decimal degrees (-180 to 180) |

---

## Location Settings

Each settings section, when set, replaces the organization's section of the same name for this location; `null` or absent inherits the organization section.

### CustomerActivityPolicy

Per-customer limits on new and outstanding activities (appointments or orders). A supplied policy is a complete replacement.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `creationLimits` | `{ maxCount, windowMinutes }[]` | Yes | Rolling creation limits; all apply. An empty array configures no creation limit. Only one limit per `windowMinutes` value |
| `creationLimits[].maxCount` | integer > 0 | Yes | Maximum new activities admitted during the rolling window |
| `creationLimits[].windowMinutes` | integer > 0 | Yes | Rolling lookback in minutes |
| `maxOutstanding` | integer > 0 \| null | Yes | Maximum simultaneous outstanding activities per customer; null = no limit |

### CatalogExternalMaster (read-only)

The integration that masters a catalog at this location. Assigned through the dedicated catalog external master request; any `externalMaster` sent in a location create or update is ignored.

| Field | Type | Description |
|-------|------|-------------|
| `provider` | enum | Integration provider that masters the catalog |
| `integrationConfigId` | string | Business integration configuration of the master |
| `assignedAt` | number | When the master was assigned |

### AppointmentSettings

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `customerActivityPolicy` | CustomerActivityPolicy | 2 per 60 min, 3 per 1440 min; 2 outstanding | Customer booking limits |
| `minAdvanceMinutes` | integer | 0 | Minimum advance appointment time in minutes |
| `maxAdvanceDays` | integer | 30 | Maximum days in advance for appointment |
| `allowSameDayAppointment` | boolean | true | Allow same-day appointments |
| `appointmentBuffer` | integer | 0 | Buffer time between appointments in minutes |
| `autoConfirmAppointments` | boolean | false | Auto-confirm new appointments |
| `requireDeposit` | boolean | false | Require deposit for appointment |
| `depositPercentage` | number (0-100) | - | Deposit percentage required |
| `externalMaster` | CatalogExternalMaster \| null | - | Integration that masters the service catalog. Read-only |

### ProductOrderSettings

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `customerActivityPolicy` | CustomerActivityPolicy | 2 per 60 min, 4 per 1440 min; 2 outstanding | Customer product order limits |
| `externalMaster` | CatalogExternalMaster \| null | - | Integration that masters the product catalog. Read-only |

### InDiningOrderSettings

Independent policy for customer-created dining orders; staff table tabs do not use this allowance.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `customerActivityPolicy` | CustomerActivityPolicy | 2 per 60 min, 3 per 1440 min; 1 outstanding | Customer in-dining order limits |

### MenuOrderSettings

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `lateAfterMinutes` | integer > 0 \| null | - | Fallback kitchen deadline in minutes after which an open order counts as late; absent or null disables the fallback |
| `customerActivityPolicy` | CustomerActivityPolicy | 2 per 60 min, 4 per 1440 min; 2 outstanding | Customer menu order limits |
| `businessDayStartTime` | string (`HH:mm`) | `"00:00"` | Local time at which the business day starts; daily menu stock returns to its par then |
| `allowStaffOrdersWhenClosed` | boolean | false | Staff at a terminal may check out an immediate order outside opening hours |
| `externalMaster` | CatalogExternalMaster \| null | - | Integration that masters the menu catalog. Read-only |

### PropertySettings

| Field | Type | Description |
|-------|------|-------------|
| `externalMaster` | CatalogExternalMaster \| null | Integration that masters the property catalog. Read-only |

### CheckInSettings

How members may check in to classes at this location. Self check-in from the customer portal is accepted only from a device within `selfCheckInRadiusMeters` of the location's `coordinates`; a location without coordinates never offers it.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `selfCheckInEnabled` | boolean | false | Members may check in to classes from the customer portal, at the location |
| `selfCheckInRadiusMeters` | integer (25-2000) | 150 | How far from the location's coordinates a self check-in is accepted, in meters |

---

## Create and Update

- **Create** (`CreateBusinessLocationSchema`) omits `id`, `createdAt`, `updatedAt`, and the read-only verification fields (`isVerified`, `verifiedAt`, `verificationProvider`, `verificationReferenceId`, `verificationExpiresAt`). Settings sections never carry `externalMaster`; omitted settings fields take their defaults.
- **Update** (`UpdateBusinessLocationSchema`) makes all create fields optional, requires `id`, and leaves omitted fields unchanged (no defaults are applied). Settings sections follow these rules:
  - `appointmentSettings`: the supplied fields merge into the location's settings; a supplied `customerActivityPolicy` replaces the complete policy.
  - `productOrderSettings`, `inDiningOrderSettings`, `menuOrderSettings`: replace the section; a complete `customerActivityPolicy` is required.
  - `propertySettings`: replaces the section.
  - `checkInSettings`: replaces the section; the request carries only the supplied fields and the omitted fields take their defaults.
  - `null` returns a section to the organization settings.

**Create example:**

```json
{
  "name": "Airport Kiosk",
  "isPrimary": false,
  "isActive": true,
  "timezone": "America/Chicago",
  "businessHours": {
    "1": { "isOpen": true, "startTime": "06:00", "endTime": "22:00" }
  },
  "address": {
    "street": "10 Terminal Rd",
    "city": "Chicago",
    "state": "IL",
    "postalCode": "60666",
    "country": "US"
  }
}
```

**Update example:**

```json
{
  "id": "loc_downtown",
  "isActive": false,
  "appointmentSettings": { "maxAdvanceDays": 90 },
  "menuOrderSettings": null,
  "checkInSettings": { "selfCheckInEnabled": true, "selfCheckInRadiusMeters": 300 }
}
```

---

## Implementation Notes

1. `businessHours` is required; every location must declare its weekly schedule. Break times use `start`/`end` (`HH:MM`).
2. `isActive` is the location's operational state; the active-locations endpoint returns locations with `isActive: true`.
3. Verification fields are set by the platform's physical-location verification and cannot be written through location requests.
4. `externalLocationId` links a location to a record in an external system when synced or imported; `channelMappings` hold one external location ID per connected business integration.
5. Timestamps (`createdAt`, `updatedAt`) and `id` are system-managed and excluded from create payloads.
