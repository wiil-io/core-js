# Reservation Resource Catalog Domain

This document details the resource catalog schemas used by reservation management.

## Table of Contents

1. [Overview](#overview)
2. [Channel Mappings](#channel-mappings)
3. [Draft Status](#draft-status)
4. [ResourceCategory](#resourcecategory)
5. [Resource](#resource)
6. [ResourceInstance](#resourceinstance)
7. [Filters](#filters)
8. [Implementation Notes](#implementation-notes)

---

## Overview

The resource catalog separates bookable concepts from physical inventory.

- `ResourceCategory` groups resources for browsing, display order, integration mapping, and resource-type filtering.
- `Resource` defines a bookable resource type such as a dining table type, room type, or rental product, including its capacity and pricing.
- `ResourceInstance` represents a physical unit that can be assigned, blocked, cleaned, or taken out of service.

```text
ResourceCategory
  -> Resource            (Resource.categoryId)
     -> ResourceInstance (ResourceInstance.resourceId)
```

Table resources are provisioned through floor plans (see [Floor Plans](./floor-plans.md)); room and rental resources are created with their instances in one `CreateResource` payload.

---

## Channel Mappings

Categories, resources, and instances map to their IDs in connected business integrations. Every mapping carries the integration identity plus one entity-specific external ID.

| Schema | External ID field | Used on |
|--------|-------------------|---------|
| `ResourceCategoryChannelMapping` | `externalCategoryId` | `ResourceCategory.channelMappings` |
| `ResourceChannelMapping` | `externalResourceId` | `Resource.channelMappings` |
| `ResourceInstanceChannelMapping` | `externalResourceInstanceId` (min length 1) | `ResourceInstance.channelMappings` |

```json
{
  "$id": "#/$defs/ResourceChannelMapping",
  "type": "object",
  "properties": {
    "businessIntegrationConfigurationId": { "type": "string" },
    "businessIntegrationProvider": { "$ref": "#/$defs/BusinessIntegrationProvider" },
    "externalResourceId": { "type": "string" }
  },
  "required": ["businessIntegrationConfigurationId", "businessIntegrationProvider", "externalResourceId"]
}
```

`BusinessIntegrationProvider` values: `SQUARE`, `TOAST`, `CLOVER`, `HUBSPOT`, `HIGHLEVEL`, `SALESFORCE`, `SHOPIFY`, `ETSY`, `ZOHO`, `ZOHO_BOOKINGS`, `ZOHO_COMMERCE`, `LIGHTSPEED`, `MEWS`, `CLOUDBEDS`, `STRIPE`, `STRIPE_CONNECT`, `OPENTABLE`, `UBER_EATS`, `WOLT`, `BOLT_FOOD`, `DOORDASH`, `ZEN_PLANNER`, `QUICKBOOKS_ONLINE`, `XERO`, `EASYPOST`, `SHIPPO`, `UBER_DIRECT`, `TERMINAL_AFRICA`, `CHOWDECK`, `DOORDASH_DRIVE`, `OTHER`.

---

## Draft Status

Resources and resource categories are catalog items. When a working catalog draft holds a pending change for an item, the item exposes only the state of that change; the item itself always shows its live content.

```json
{
  "$id": "#/$defs/CatalogItemDraftStatus",
  "type": "object",
  "properties": {
    "state": { "type": "string", "enum": ["CREATED", "UPDATED", "DELETED"] }
  },
  "required": ["state"]
}
```

| State | Meaning |
|-------|---------|
| `CREATED` | The item was created in the draft and is not live until the draft is published |
| `UPDATED` | The item is live; the draft holds pending content for it |
| `DELETED` | The item is live; publishing the draft deletes it |

`draft` is read-only: it is not accepted on create or update.

---

## ResourceCategory

Groups reservation resources by business use, location scope, resource type, and integration mapping.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "locationId": { "type": ["string", "null"] },
    "name": { "type": "string", "minLength": 1 },
    "description": { "type": ["string", "null"] },
    "channelMappings": {
      "type": ["array", "null"],
      "items": {
        "type": "object",
        "properties": {
          "businessIntegrationConfigurationId": { "type": "string" },
          "businessIntegrationProvider": { "$ref": "#/$defs/BusinessIntegrationProvider" },
          "externalCategoryId": { "type": "string" }
        },
        "required": ["businessIntegrationConfigurationId", "businessIntegrationProvider", "externalCategoryId"]
      }
    },
    "resourceType": { "type": ["string", "null"], "enum": ["table", "room", "rental", "resource", null] },
    "displayOrder": { "type": ["integer", "null"] },
    "isActive": { "type": "boolean", "default": true },
    "metadata": { "type": ["object", "null"], "additionalProperties": true },
    "draft": { "oneOf": [{ "$ref": "#/$defs/CatalogItemDraftStatus" }, { "type": "null" }] }
  },
  "required": ["id", "name"]
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique category identifier |
| `createdAt` | number | No | Creation timestamp |
| `updatedAt` | number | No | Last update timestamp |
| `locationId` | string \| null | No | Location scope. Null applies across locations |
| `name` | string | Yes | Category display name (min length 1) |
| `description` | string \| null | No | Public or administrative category description |
| `channelMappings` | ResourceCategoryChannelMapping[] \| null | No | External category IDs by integration |
| `resourceType` | ResourceType \| null | No | Optional `table`, `room`, `rental`, or `resource` scope |
| `displayOrder` | number \| null | No | Ordering value for catalog displays; lower first |
| `isActive` | boolean | Yes (default `true`) | Whether the category is usable |
| `metadata` | object \| null | No | Integration-specific or rendering metadata |
| `draft` | CatalogItemDraftStatus \| null | No | Pending draft change (read-only) |

### Create and Update

- `CreateResourceCategorySchema` omits `id`, `createdAt`, `updatedAt`, and `draft`, and adds an optional `placement` (display-order placement intent).
- `UpdateResourceCategorySchema` makes every create field optional and requires `id`. Omitted fields are left unchanged; no defaults are applied.

### Example

```json
{
  "id": "rc_private_dining",
  "locationId": "loc_downtown",
  "name": "Private Dining",
  "description": "Reservable dining rooms and premium table areas",
  "resourceType": "table",
  "displayOrder": 10,
  "isActive": true,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_opentable_1",
      "businessIntegrationProvider": "OPENTABLE",
      "externalCategoryId": "ot_private_dining"
    }
  ],
  "metadata": { "visibleOnline": true },
  "draft": null,
  "createdAt": 1705250000,
  "updatedAt": 1705250000
}
```

---

## Resource

Defines a reservable type, including capacity, pricing, booking behavior, checklist templates, and display metadata.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "locationId": { "type": ["string", "null"] },
    "resourceType": { "type": "string", "enum": ["table", "room", "rental", "resource"] },
    "categoryId": { "type": ["string", "null"] },
    "name": { "type": "string" },
    "description": { "type": ["string", "null"] },
    "imageUrls": { "type": ["array", "null"], "items": { "type": "string", "format": "uri" } },
    "capacity": { "type": ["integer", "null"], "exclusiveMinimum": 0 },
    "capacityConfig": { "oneOf": [{ "$ref": "#/$defs/ResourceCapacity" }, { "type": "null" }] },
    "isAvailable": { "type": "boolean", "default": true },
    "channelMappings": { "type": ["array", "null"], "items": { "$ref": "#/$defs/ResourceChannelMapping" } },
    "location": { "type": "string" },
    "amenities": { "type": "array", "items": { "type": "string" }, "default": [] },
    "instances": { "type": ["array", "null"], "items": { "type": "string" } },
    "pricing": { "oneOf": [{ "$ref": "#/$defs/ResourcePricingStrategy" }, { "type": "null" }] },
    "turnoverMinutes": { "type": ["integer", "null"], "minimum": 0 },
    "attributes": {
      "type": ["array", "null"],
      "items": {
        "type": "object",
        "properties": {
          "key": { "type": "string" },
          "value": { "type": "string" }
        },
        "required": ["key", "value"]
      }
    },
    "bookingRules": { "oneOf": [{ "$ref": "#/$defs/ServiceBookingRules" }, { "type": "null" }] },
    "depositStrategy": { "type": ["string", "null"], "enum": ["NONE", "FIXED", "PERCENTAGE", null] },
    "depositValue": { "type": ["number", "null"], "minimum": 0 },
    "taxRuleIds": { "type": ["array", "null"], "items": { "type": "string" } },
    "reservationDuration": { "type": ["integer", "null"], "exclusiveMinimum": 0 },
    "reservationDurationUnit": { "type": ["string", "null"], "enum": ["minutes", "hours", "nights", null] },
    "checklistTemplate": { "type": "array", "items": { "$ref": "#/$defs/ChecklistTemplateItem" }, "default": [] },
    "displayOrder": { "type": ["integer", "null"], "minimum": 0 },
    "metadata": { "type": ["object", "null"], "additionalProperties": true },
    "draft": { "oneOf": [{ "$ref": "#/$defs/CatalogItemDraftStatus" }, { "type": "null" }] }
  },
  "required": ["id", "resourceType", "name"]
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique identifier |
| `createdAt` | number | No | Creation timestamp |
| `updatedAt` | number | No | Last update timestamp |
| `locationId` | string \| null | No | Location scope. Null applies across locations |
| `resourceType` | ResourceType | Yes | `table`, `room`, `rental`, or `resource` |
| `categoryId` | string \| null | No | Resource category ID |
| `name` | string | Yes | Resource display name |
| `description` | string \| null | No | Resource description |
| `imageUrls` | string[] \| null | No | Public image URLs |
| `capacity` | integer \| null | No | Simple maximum capacity |
| `capacityConfig` | ResourceCapacity \| null | No | Mode-specific capacity model |
| `isAvailable` | boolean | Yes (default `true`) | Whether the resource accepts new reservations |
| `channelMappings` | ResourceChannelMapping[] \| null | No | External resource IDs by integration |
| `location` | string | No | Physical label such as floor, building, or pickup area |
| `amenities` | string[] | Yes (default `[]`) | Resource amenities |
| `instances` | string[] \| null | No | Physical resource instance IDs (read model) |
| `pricing` | ResourcePricingStrategy \| null | No | Mode-specific pricing model |
| `turnoverMinutes` | integer \| null | No | Reset time between reservations |
| `attributes` | ResourceAttribute[] \| null | No | Flexible key/value attributes |
| `bookingRules` | ServiceBookingRules \| null | No | Online booking, notice, and cancellation rules |
| `depositStrategy` | ServiceDepositStrategy \| null | No | `NONE`, `FIXED`, or `PERCENTAGE` |
| `depositValue` | number \| null | No | Security deposit override: a monetary amount for `FIXED`, a percentage (at most 100) for `PERCENTAGE`. Finite, ≥ 0 |
| `taxRuleIds` | string[] \| null | No | Tax rules applied to reservation orders for this resource |
| `reservationDuration` | integer \| null | No | Default duration |
| `reservationDurationUnit` | ResourceReservationDurationUnit \| null | No | `minutes`, `hours`, or `nights` |
| `checklistTemplate` | ChecklistTemplateItem[] | Yes (default `[]`) | Rental pickup/return checklist |
| `displayOrder` | integer \| null | No | Display order; lower first |
| `metadata` | object \| null | No | Integration/rendering metadata |
| `draft` | CatalogItemDraftStatus \| null | No | Pending draft change (read-only) |

### ServiceBookingRules

```json
{
  "$id": "#/$defs/ServiceBookingRules",
  "type": "object",
  "properties": {
    "onlineEnabled": { "type": "boolean", "default": true },
    "existingOnly": { "type": "boolean", "default": false },
    "requiresConsult": { "type": "boolean", "default": false },
    "maxDaysOut": { "type": "integer", "exclusiveMinimum": 0, "default": 30 },
    "minNoticeHours": { "type": "integer", "minimum": 0, "default": 0 },
    "lateCancelHours": { "type": "integer", "minimum": 0, "default": 24 }
  }
}
```

### ChecklistTemplateItem

```json
{
  "$id": "#/$defs/ChecklistTemplateItem",
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "label": { "type": "string" },
    "required": { "type": "boolean", "default": true },
    "phase": { "type": "string", "enum": ["pickup", "return", "both"], "default": "both" }
  },
  "required": ["id", "label"]
}
```

### Capacity Strategies

| Strategy | Resource Type | Fields | Purpose |
|----------|---------------|--------|---------|
| `range` | table | `min`, `max` | Party-size matching |
| `occupancy` | room | `standard`, `max`, `extraFee` | Lodging occupancy pricing |
| `single` | rental | `value`, `weightLimit`, `skillLevel` | Single-unit rental constraints |

```json
{
  "$id": "#/$defs/ResourceCapacity",
  "oneOf": [
    {
      "type": "object",
      "properties": {
        "kind": { "type": "string", "const": "range" },
        "min": { "type": "integer", "exclusiveMinimum": 0 },
        "max": { "type": "integer", "exclusiveMinimum": 0 }
      },
      "required": ["kind", "min", "max"]
    },
    {
      "type": "object",
      "properties": {
        "kind": { "type": "string", "const": "occupancy" },
        "standard": { "type": "integer", "exclusiveMinimum": 0 },
        "max": { "type": "integer", "exclusiveMinimum": 0 },
        "extraFee": { "type": ["number", "null"], "minimum": 0 }
      },
      "required": ["kind", "standard", "max"]
    },
    {
      "type": "object",
      "properties": {
        "kind": { "type": "string", "const": "single" },
        "value": { "type": "integer", "exclusiveMinimum": 0 },
        "weightLimit": { "type": ["number", "null"], "exclusiveMinimum": 0 },
        "skillLevel": { "type": ["string", "null"] }
      },
      "required": ["kind", "value"]
    }
  ]
}
```

### Pricing Strategies

| Strategy | Resource Type | Fields | Purpose |
|----------|---------------|--------|---------|
| `none` | table | `holdPolicy` | No price quote for a slot |
| `dayOfWeek` | room | `currency`, `rates.mon` through `rates.sun` | Nightly rate generation |
| `rentalHourly` | rental | `currency`, `pricePerHour`, `minimumDurationMinutes`, `maximumDurationMinutes`, `incrementMinutes` | Priced per hour in bookable increments |
| `rentalFixed` | rental | `currency`, `options[]` | Customer picks one fixed-duration, fixed-price option |

`currency` is an optional three-letter uppercase ISO 4217 code (pattern `^[A-Z]{3}$`) or null.

```json
{
  "$id": "#/$defs/ResourcePricingStrategy",
  "oneOf": [
    {
      "type": "object",
      "properties": {
        "kind": { "type": "string", "const": "none" },
        "holdPolicy": { "type": ["string", "null"] }
      },
      "required": ["kind"]
    },
    {
      "type": "object",
      "properties": {
        "kind": { "type": "string", "const": "dayOfWeek" },
        "currency": { "type": ["string", "null"], "pattern": "^[A-Z]{3}$" },
        "rates": {
          "type": "object",
          "properties": {
            "mon": { "type": "number", "minimum": 0 },
            "tue": { "type": "number", "minimum": 0 },
            "wed": { "type": "number", "minimum": 0 },
            "thu": { "type": "number", "minimum": 0 },
            "fri": { "type": "number", "minimum": 0 },
            "sat": { "type": "number", "minimum": 0 },
            "sun": { "type": "number", "minimum": 0 }
          },
          "required": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
        }
      },
      "required": ["kind", "rates"]
    },
    {
      "type": "object",
      "properties": {
        "kind": { "type": "string", "const": "rentalHourly" },
        "currency": { "type": ["string", "null"], "pattern": "^[A-Z]{3}$" },
        "pricePerHour": { "type": "number", "minimum": 0 },
        "minimumDurationMinutes": { "type": "integer", "exclusiveMinimum": 0 },
        "maximumDurationMinutes": { "type": ["integer", "null"], "exclusiveMinimum": 0 },
        "incrementMinutes": { "type": "integer", "exclusiveMinimum": 0 }
      },
      "required": ["kind", "pricePerHour", "minimumDurationMinutes", "incrementMinutes"]
    },
    {
      "type": "object",
      "properties": {
        "kind": { "type": "string", "const": "rentalFixed" },
        "currency": { "type": ["string", "null"], "pattern": "^[A-Z]{3}$" },
        "options": {
          "type": "array",
          "minItems": 1,
          "items": {
            "type": "object",
            "properties": {
              "id": { "type": "string" },
              "name": { "type": "string" },
              "durationMinutes": { "type": "integer", "exclusiveMinimum": 0 },
              "price": { "type": "number", "minimum": 0 },
              "sortOrder": { "type": "integer", "minimum": 0 }
            },
            "required": ["id", "name", "durationMinutes", "price", "sortOrder"]
          }
        }
      },
      "required": ["kind", "options"]
    }
  ]
}
```

Pricing rules:

- `rentalHourly.maximumDurationMinutes`, when set, must be greater than or equal to `minimumDurationMinutes`.
- `rentalFixed.options` must have unique `id` values and unique `durationMinutes` values.
- A fixed option's `id` is what rental reservations and rental slot queries send as `pricingOptionId`.

### Validation Rules

| Rule | Error Message |
|------|---------------|
| Range capacity `max` ≥ `min` | "capacityConfig.max must be greater than or equal to capacityConfig.min" |
| Occupancy capacity `max` ≥ `standard` | "capacityConfig.max must be greater than or equal to capacityConfig.standard" |
| Table resources use `range` capacity and `none` pricing | "Table resources must use capacityConfig.kind 'range'" / "Table resources must use pricing.kind 'none'" |
| Room resources use `occupancy` capacity and `dayOfWeek` pricing | "Room resources must use capacityConfig.kind 'occupancy'" / "Room resources must use pricing.kind 'dayOfWeek'" |
| Rental resources use `single` capacity and `rentalHourly` or `rentalFixed` pricing | "Rental resources must use capacityConfig.kind 'single'" / "Rental resources must use pricing.kind 'rentalHourly' or 'rentalFixed'" |
| `PERCENTAGE` deposit `depositValue` ≤ 100 | "Percentage deposits cannot exceed 100" |
| Create: at least one instance unless `resourceType` is `table` | "A reservation resource must have at least one instance, except for table resources" |

The capacity, pricing, and deposit rules apply to the read model, `CreateResourceSchema`, and `UpdateResourceSchema`. On update each rule checks only the fields the update carries: a type rule applies when the update supplies `resourceType` together with `capacityConfig` or `pricing`, and the deposit rule applies when it supplies both `depositStrategy` and `depositValue`.

### Create Schema

`CreateResourceSchema` omits `id`, `createdAt`, `updatedAt`, and `draft`, and adds:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `placement` | CreateDisplayOrderPlacement | No | Display-order placement intent |
| `instances` | CreateResourceInstance[] without `resourceId` | Conditional (default `[]`) | Physical instances created with the resource. At least one unless `resourceType` is `table`; the server assigns the parent `resourceId` |

On create, the read-model `instances` (instance ID strings) is replaced by embedded instance definitions. Each embedded instance accepts the [ResourceInstance](#resourceinstance) create fields: `locationId`, `name`, `code`, `status`, `isAvailable`, `attributes`, `channelMappings`, `metadata`.

The SDK API creates room and rental resources through this schema; table resources come from floor plans and are rejected by the API.

### Update Schema

`UpdateResourceSchema` makes every create field except `instances` optional and requires `id`. Omitted fields are left unchanged; no defaults are applied. Physical instances are managed through the resource instance schemas, not through a resource update. The [validation rules](#validation-rules) are checked against the fields the update supplies.

### Example: Room Resource

```json
{
  "id": "res_king_suite",
  "locationId": "loc_hotel",
  "resourceType": "room",
  "categoryId": "rc_suites",
  "name": "King Suite",
  "capacityConfig": { "kind": "occupancy", "standard": 2, "max": 4, "extraFee": 25 },
  "pricing": {
    "kind": "dayOfWeek",
    "currency": "USD",
    "rates": { "mon": 220, "tue": 220, "wed": 240, "thu": 260, "fri": 320, "sat": 340, "sun": 250 }
  },
  "amenities": ["wifi", "kitchenette", "city-view"],
  "depositStrategy": "PERCENTAGE",
  "depositValue": 20,
  "taxRuleIds": ["tax_city_lodging", "tax_state_sales"],
  "instances": ["room_204", "room_205"],
  "isAvailable": true,
  "checklistTemplate": [],
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_mews_1",
      "businessIntegrationProvider": "MEWS",
      "externalResourceId": "mews_king_suite"
    }
  ],
  "metadata": null,
  "draft": { "state": "UPDATED" },
  "createdAt": 1705250000,
  "updatedAt": 1705260000
}
```

### Example: Rental Resource (hourly)

```json
{
  "id": "res_ebike",
  "locationId": "loc_marina",
  "resourceType": "rental",
  "categoryId": "rc_bikes",
  "name": "Electric Bike",
  "capacityConfig": { "kind": "single", "value": 1, "weightLimit": 275, "skillLevel": "beginner" },
  "pricing": {
    "kind": "rentalHourly",
    "currency": "USD",
    "pricePerHour": 15,
    "minimumDurationMinutes": 60,
    "maximumDurationMinutes": 480,
    "incrementMinutes": 30
  },
  "amenities": [],
  "depositStrategy": "FIXED",
  "depositValue": 100,
  "taxRuleIds": null,
  "instances": ["bike_b17", "bike_b18"],
  "checklistTemplate": [
    { "id": "helmet", "label": "Helmet included", "required": true, "phase": "pickup" },
    { "id": "battery", "label": "Battery charge recorded", "required": true, "phase": "both" }
  ],
  "isAvailable": true
}
```

### Example: Rental Resource (fixed options)

```json
{
  "id": "res_kayak",
  "resourceType": "rental",
  "name": "Single Kayak",
  "capacityConfig": { "kind": "single", "value": 1 },
  "pricing": {
    "kind": "rentalFixed",
    "currency": "USD",
    "options": [
      { "id": "half_day", "name": "Half Day", "durationMinutes": 240, "price": 45, "sortOrder": 0 },
      { "id": "full_day", "name": "Full Day", "durationMinutes": 480, "price": 70, "sortOrder": 1 }
    ]
  },
  "amenities": [],
  "checklistTemplate": [],
  "isAvailable": true
}
```

### Create Example (rental resource with instances)

```json
{
  "resourceType": "rental",
  "name": "Single Kayak",
  "capacityConfig": { "kind": "single", "value": 1 },
  "pricing": {
    "kind": "rentalFixed",
    "currency": "USD",
    "options": [{ "id": "half_day", "name": "Half Day", "durationMinutes": 240, "price": 45, "sortOrder": 0 }]
  },
  "instances": [
    {
      "code": "K-1",
      "channelMappings": [
        {
          "businessIntegrationConfigurationId": "bic_zoho_1",
          "businessIntegrationProvider": "ZOHO_BOOKINGS",
          "externalResourceInstanceId": "zb_kayak_1"
        }
      ]
    },
    { "code": "K-2" }
  ]
}
```

### Create Example (room resource with instances)

```json
{
  "resourceType": "room",
  "name": "King Suite",
  "capacityConfig": { "kind": "occupancy", "standard": 2, "max": 4 },
  "pricing": {
    "kind": "dayOfWeek",
    "rates": { "mon": 220, "tue": 220, "wed": 240, "thu": 260, "fri": 320, "sat": 340, "sun": 250 }
  },
  "instances": [
    { "name": "Room 204", "code": "204", "status": "available" },
    { "name": "Room 205", "code": "205", "status": "available" }
  ]
}
```

---

## ResourceInstance

Represents a physical table, room, rental unit, or other concrete unit under a resource.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "locationId": { "type": ["string", "null"] },
    "resourceId": { "type": "string" },
    "name": { "type": ["string", "null"] },
    "code": { "type": ["string", "null"] },
    "status": {
      "type": "string",
      "enum": ["available", "reserved", "occupied", "maintenance", "cleaning", "out_of_service"],
      "default": "available"
    },
    "isAvailable": { "type": "boolean", "default": true },
    "attributes": {
      "type": ["array", "null"],
      "items": {
        "type": "object",
        "properties": {
          "key": { "type": "string" },
          "value": { "type": "string" }
        },
        "required": ["key", "value"]
      }
    },
    "channelMappings": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "businessIntegrationConfigurationId": { "type": "string" },
          "businessIntegrationProvider": { "$ref": "#/$defs/BusinessIntegrationProvider" },
          "externalResourceInstanceId": { "type": "string", "minLength": 1 }
        },
        "required": ["businessIntegrationConfigurationId", "businessIntegrationProvider", "externalResourceInstanceId"]
      }
    },
    "metadata": { "type": ["object", "null"], "additionalProperties": true }
  },
  "required": ["id", "resourceId"]
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique identifier |
| `createdAt` | number | No | Creation timestamp |
| `updatedAt` | number | No | Last update timestamp |
| `locationId` | string \| null | No | Location where the instance exists |
| `resourceId` | string | Yes | Parent resource ID |
| `name` | string \| null | No | Instance name |
| `code` | string \| null | No | Instance code or number |
| `status` | ResourceInstanceStatus | Yes (default `available`) | Operational status |
| `isAvailable` | boolean | Yes (default `true`) | Whether the instance can be assigned; must be `false` when `status` is not `available` |
| `attributes` | ResourceInstanceAttribute[] \| null | No | Instance attributes |
| `channelMappings` | ResourceInstanceChannelMapping[] | No | External physical-resource IDs by integration |
| `metadata` | object \| null | No | Additional instance metadata |

### Status Values

| Value | Meaning |
|-------|---------|
| `available` | Can be assigned |
| `reserved` | Reserved for a future booking |
| `occupied` | Currently in use |
| `maintenance` | Temporarily blocked for maintenance |
| `cleaning` | Temporarily blocked for reset or cleaning |
| `out_of_service` | Not usable until restored |

### Create and Update

- `CreateResourceInstanceSchema` omits `id`, `createdAt`, and `updatedAt`.
- `UpdateResourceInstanceSchema` makes every create field optional and requires `id`. Omitted fields (including `status` and `isAvailable`) are left unchanged.

### Example

```json
{
  "id": "room_204",
  "resourceId": "res_king_suite",
  "locationId": "loc_hotel",
  "name": "Room 204",
  "code": "204",
  "status": "available",
  "isAvailable": true,
  "attributes": [
    { "key": "floor", "value": "2" },
    { "key": "view", "value": "city" }
  ],
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_cloudbeds_1",
      "businessIntegrationProvider": "CLOUDBEDS",
      "externalResourceInstanceId": "cb_room_204"
    }
  ],
  "metadata": null
}
```

---

## Filters

Filter interfaces describe the list filters the catalog supports.

| Interface | Fields |
|-----------|--------|
| `ResourceCategoryFilters` | `search`, `locationId`, `resourceType[]`, `isActive` |
| `ResourceFilters` | `search`, `locationId`, `resourceType[]`, `categoryId`, `isAvailable`, `capacityRange { min, max }`, `location`, `amenities[]`, `priceRange { min, max }` |
| `ResourceInstanceFilters` | `resourceId`, `locationId`, `status[]`, `isAvailable` |

---

## Implementation Notes

1. Catalog schemas never carry `organizationId` or catalog revision IDs; the API scopes every request to the caller's organization.
2. Use `locationId` for location scope.
3. Use `resourceType` as the discriminator for type-specific capacity and pricing.
4. Keep physical availability on `ResourceInstance`; keep product/catalog availability on `Resource`.
5. Use structured `attributes` for filterable values and `metadata` for integration payloads.
6. Rental pricing lives on the rental resource (`rentalHourly` or `rentalFixed`); there are no organization-level rental tiers.
