# Reservation Settings and Operations Domain

This document details reservation settings, maintenance blocks, and operational rules.

## Table of Contents

1. [Overview](#overview)
2. [ReservationSettings](#reservationsettings)
3. [CustomerActivityPolicy](#customeractivitypolicy)
4. [TableReservationSettings](#tablereservationsettings)
5. [RoomReservationSettings](#roomreservationsettings)
6. [RentalReservationSettings](#rentalreservationsettings)
7. [Create and Update](#create-and-update)
8. [MaintenanceBlock](#maintenanceblock)
9. [Operational Guidance](#operational-guidance)

---

## Overview

Settings define organization-wide or location-level reservation behavior. Maintenance blocks remove physical instances from availability without changing catalog definitions or reservation records.

```text
ReservationSettings
  -> table rules
  -> room rules
  -> rental rules
  -> externalMaster (read-only)

MaintenanceBlock
  -> ResourceInstance
```

---

## ReservationSettings

Stores table, room, and rental settings for the organization (`locationId` null) or for one location.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "locationId": { "type": ["string", "null"] },
    "table": { "oneOf": [{ "$ref": "#/$defs/TableReservationSettings" }, { "type": "null" }] },
    "room": { "oneOf": [{ "$ref": "#/$defs/RoomReservationSettings" }, { "type": "null" }] },
    "rental": { "oneOf": [{ "$ref": "#/$defs/RentalReservationSettings" }, { "type": "null" }] },
    "supportTableReservations": { "type": "boolean", "default": false },
    "supportRoomReservations": { "type": "boolean", "default": false },
    "supportRentalReservations": { "type": "boolean", "default": false },
    "externalMaster": {
      "type": ["object", "null"],
      "properties": {
        "provider": { "$ref": "#/$defs/BusinessIntegrationProvider" },
        "integrationConfigId": { "type": "string", "minLength": 1 },
        "assignedAt": { "type": "integer", "exclusiveMinimum": 0 }
      },
      "required": ["provider", "integrationConfigId", "assignedAt"]
    }
  },
  "required": ["id"]
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Settings identifier |
| `locationId` | string \| null | No | Location scope. Null holds the organization-wide defaults |
| `table` | TableReservationSettings \| null | No | Table reservation rules |
| `room` | RoomReservationSettings \| null | No | Room reservation rules |
| `rental` | RentalReservationSettings \| null | No | Rental reservation rules |
| `supportTableReservations` | boolean | Yes (default `false`) | Enables table reservations |
| `supportRoomReservations` | boolean | Yes (default `false`) | Enables room reservations |
| `supportRentalReservations` | boolean | Yes (default `false`) | Enables rental reservations |
| `externalMaster` | object \| null | No | Integration that masters the table, room, and rental catalogs. Read-only. Null or absent on a location inherits the organization-wide master; on the organization-wide record it means WIIL is the master |

### Example

```json
{
  "id": "res_settings_loc_marina",
  "locationId": "loc_marina",
  "table": null,
  "room": null,
  "rental": {
    "lateFeePolicy": { "enabled": true, "graceMinutes": 30, "amount": 25 },
    "customerActivityPolicy": {
      "creationLimits": [
        { "maxCount": 2, "windowMinutes": 60 },
        { "maxCount": 3, "windowMinutes": 1440 }
      ],
      "maxOutstanding": 2
    },
    "disableWebCatalog": false,
    "requireWaiver": true,
    "requireIdVerification": true,
    "defaultDepositPercent": 25
  },
  "supportTableReservations": false,
  "supportRoomReservations": false,
  "supportRentalReservations": true,
  "externalMaster": null,
  "createdAt": 1705250000,
  "updatedAt": 1705250000
}
```

---

## CustomerActivityPolicy

Per-customer limits on new reservations. Each mode (`table`, `room`, `rental`) has its own policy. When a settings section omits the policy, the default is two reservations per 60 minutes, three per 1440 minutes, and at most two outstanding.

```json
{
  "$id": "#/$defs/CustomerActivityPolicy",
  "type": "object",
  "properties": {
    "creationLimits": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "maxCount": { "type": "integer", "exclusiveMinimum": 0 },
          "windowMinutes": { "type": "integer", "exclusiveMinimum": 0 }
        },
        "required": ["maxCount", "windowMinutes"],
        "additionalProperties": false
      }
    },
    "maxOutstanding": { "type": ["integer", "null"], "exclusiveMinimum": 0 }
  },
  "required": ["creationLimits", "maxOutstanding"],
  "additionalProperties": false
}
```

| Field | Type | Description |
|-------|------|-------------|
| `creationLimits` | `{ maxCount, windowMinutes }[]` | All rolling-window limits apply; an empty array configures no creation limit. At most one limit per `windowMinutes` value |
| `maxOutstanding` | integer \| null | Maximum simultaneous outstanding reservations per customer; null configures no outstanding limit |

A supplied policy is a complete replacement: both fields are required and unknown keys are rejected. Cancellation releases outstanding allowance but does not erase creation history.

---

## TableReservationSettings

```json
{
  "$id": "#/$defs/TableReservationSettings",
  "type": "object",
  "properties": {
    "customerActivityPolicy": { "$ref": "#/$defs/CustomerActivityPolicy" },
    "disableWebCatalog": { "type": "boolean", "default": false },
    "settingType": { "type": "string", "enum": ["capacity", "resource_specific"], "default": "capacity" },
    "defaultDurationMinutes": { "type": "integer", "exclusiveMinimum": 0, "default": 90 },
    "turnoverMinutes": { "type": "integer", "minimum": 0, "default": 15 },
    "slotIntervalMinutes": { "type": "integer", "exclusiveMinimum": 0, "default": 15 },
    "maxPartySize": { "type": ["integer", "null"], "exclusiveMinimum": 0 },
    "advanceBookingDays": { "type": "integer", "exclusiveMinimum": 0, "default": 30 },
    "tableHoldMinutes": { "type": "integer", "minimum": 0, "default": 45 },
    "waitlistEnabled": { "type": "boolean", "default": false }
  }
}
```

| Field | Default | Description |
|-------|---------|-------------|
| `customerActivityPolicy` | see [CustomerActivityPolicy](#customeractivitypolicy) | Per-customer table reservation limits |
| `disableWebCatalog` | `false` | Hide the public table reservation web catalog |
| `settingType` | `capacity` | Capacity-based or resource-specific table mode |
| `defaultDurationMinutes` | `90` | Default reservation duration |
| `turnoverMinutes` | `15` | Reset buffer between reservations |
| `slotIntervalMinutes` | `15` | Interval between offered start times |
| `maxPartySize` | none | Maximum party size |
| `advanceBookingDays` | `30` | How far ahead guests can book |
| `tableHoldMinutes` | `45` | A booked table shows as held this many minutes before the booking starts |
| `waitlistEnabled` | `false` | Whether parties can join the waitlist |

---

## RoomReservationSettings

```json
{
  "$id": "#/$defs/RoomReservationSettings",
  "type": "object",
  "properties": {
    "customerActivityPolicy": { "$ref": "#/$defs/CustomerActivityPolicy" },
    "disableWebCatalog": { "type": "boolean", "default": false },
    "checkInTime": { "type": "string", "pattern": "^([01]\\d|2[0-3]):([0-5]\\d)$", "default": "15:00" },
    "checkOutTime": { "type": "string", "pattern": "^([01]\\d|2[0-3]):([0-5]\\d)$", "default": "11:00" },
    "minStayNights": { "type": "integer", "exclusiveMinimum": 0, "default": 1 },
    "maxStayNights": { "type": ["integer", "null"], "exclusiveMinimum": 0 },
    "advanceBookingDays": { "type": "integer", "exclusiveMinimum": 0, "default": 90 },
    "seasons": { "type": "array", "maxItems": 50, "items": { "$ref": "#/$defs/RoomSeason" } },
    "pricesManagedBy": { "type": ["string", "null"], "enum": ["WIIL", "EXTERNAL", null] },
    "externalRatePlanId": { "type": ["string", "null"], "minLength": 1 }
  }
}
```

| Field | Default | Description |
|-------|---------|-------------|
| `seasons` | none | Seasons offered when setting up room prices, 50 at most. Supplied replaces the complete list |
| `pricesManagedBy` | none | Who manages room prices, closed nights, and stay rules: `WIIL` or `EXTERNAL` (the system that masters the room catalog). Null or absent on a location inherits the organization's choice; on the organization it follows the room catalog's external master. The API refuses a manager the connected system does not support |
| `externalRatePlanId` | none | Imported rate plan sold while the external system manages prices |

### RoomSeason

| Field | Required | Description |
|-------|----------|-------------|
| `name` | Yes | Season name, 1-100 characters |
| `firstDate` / `lastDate` | Yes | First and last night (YYYY-MM-DD); `lastDate` is on or after `firstDate` |
| `percentChange` | Yes | Percent added to the weekday price, -100 to 1000; negative lowers it |
| `repeatsYearly` | Yes | Whether the season repeats on the same dates every year |

---

## RentalReservationSettings

Rental pricing is defined on each rental resource (`rentalHourly` or `rentalFixed`); settings carry no rental tiers.

```json
{
  "$id": "#/$defs/RentalReservationSettings",
  "type": "object",
  "properties": {
    "lateFeePolicy": { "$ref": "#/$defs/RentalLateFeePolicy" },
    "customerActivityPolicy": { "$ref": "#/$defs/CustomerActivityPolicy" },
    "disableWebCatalog": { "type": "boolean", "default": false },
    "requireWaiver": { "type": "boolean", "default": false },
    "requireIdVerification": { "type": "boolean", "default": false },
    "defaultDepositPercent": { "type": ["number", "null"], "minimum": 0, "maximum": 100 }
  }
}
```

### RentalLateFeePolicy

One fixed fee charged when a rental is returned after its scheduled `endAt` plus the grace period. `lateFeePolicy` is optional: absent or disabled assesses no fee, and a supplied policy replaces the whole policy.

```json
{
  "$id": "#/$defs/RentalLateFeePolicy",
  "type": "object",
  "properties": {
    "enabled": { "type": "boolean", "default": false },
    "graceMinutes": { "type": "integer", "minimum": 0, "maximum": 9007199254740991, "default": 0 },
    "amount": { "type": "number", "minimum": 0, "default": 0 }
  }
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `enabled` | boolean | Yes (default `false`) | Whether a rental returned late is charged the fee |
| `graceMinutes` | integer | Yes (default `0`) | Minutes after the scheduled return before the fee applies |
| `amount` | number | Yes (default `0`) | One fixed fee in the organization's transaction currency, not a recurring hourly charge. Finite, ≥ 0 |

| Rule | Error Message |
|------|---------------|
| An enabled policy requires `amount` > 0 | "An enabled rental late fee requires a positive amount" |

---

## Create and Update

- `CreateReservationSettingsSchema` omits `id`, `createdAt`, `updatedAt`, and `externalMaster`. Settings sections are complete: omitted section fields take their defaults.
- `UpdateReservationSettingsSchema` requires `id`; every other field is optional and omitted fields are left unchanged. Its `table`, `room`, and `rental` sections use `UpdateTableReservationSettingsSchema`, `UpdateRoomReservationSettingsSchema`, and `UpdateRentalReservationSettingsSchema`: every section field is optional and no defaults are applied, so a partial section changes only the fields it carries. A supplied `customerActivityPolicy` or rental `lateFeePolicy` replaces the complete policy (omitted late fee policy fields take their defaults); an omitted one is left unchanged.
- `externalMaster` is assigned only through the catalog external master request; settings writes drop it.

### Update Example

```json
{
  "id": "res_settings_loc_downtown",
  "table": {
    "waitlistEnabled": true,
    "tableHoldMinutes": 30
  },
  "rental": {
    "lateFeePolicy": { "enabled": true, "graceMinutes": 15, "amount": 20 }
  }
}
```

---

## MaintenanceBlock

Removes a physical resource instance from availability for a time range.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "locationId": { "type": ["string", "null"] },
    "resourceInstanceId": { "type": "string" },
    "startDate": { "type": "number" },
    "endDate": { "type": "number" },
    "reason": { "type": ["string", "null"] },
    "channelMappings": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "businessIntegrationConfigurationId": { "type": "string" },
          "businessIntegrationProvider": { "$ref": "#/$defs/BusinessIntegrationProvider" },
          "externalMaintenanceBlockId": { "type": "string", "minLength": 1 }
        },
        "required": ["businessIntegrationConfigurationId", "businessIntegrationProvider", "externalMaintenanceBlockId"]
      }
    }
  },
  "required": ["id", "resourceInstanceId", "startDate", "endDate"]
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Maintenance block ID |
| `locationId` | string \| null | No | Location scope |
| `resourceInstanceId` | string | Yes | Blocked physical instance |
| `startDate` | number | Yes | Block start (Unix seconds) |
| `endDate` | number | Yes | Block end (Unix seconds); must be greater than or equal to `startDate` |
| `reason` | string \| null | No | Operational reason |
| `channelMappings` | MaintenanceBlockChannelMapping[] | No | External resource-block IDs by integration |

`CreateMaintenanceBlockSchema` omits `id`, `createdAt`, and `updatedAt`. `UpdateMaintenanceBlockSchema` makes every create field optional and requires `id`.

### Example

```json
{
  "id": "maint_room_204",
  "locationId": "loc_hotel",
  "resourceInstanceId": "room_204",
  "startDate": 1705330800,
  "endDate": 1705417200,
  "reason": "HVAC repair",
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_cloudbeds_1",
      "businessIntegrationProvider": "CLOUDBEDS",
      "externalMaintenanceBlockId": "cb_block_204"
    }
  ],
  "createdAt": 1705250000,
  "updatedAt": 1705250000
}
```

---

## Operational Guidance

1. Use organization-wide settings (`locationId` null) as the default and location settings for overrides.
2. Enable a reservation mode with its `support…Reservations` flag before exposing it to booking channels.
3. Model downtime as maintenance blocks rather than changing instance status for scheduled periods.
4. Settings and maintenance blocks never carry `organizationId`; the API scopes every request to the caller's organization.
