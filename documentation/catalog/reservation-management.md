# Reservation Management System Overview

This document provides an overview of the schemas in `src/core/business-mgt/reservation-mgt`. Full JSON schemas, field tables, and examples live in the domain documents linked below.

The Reservation Management system models reservable inventory and bookings across three primary modes:

- **Table reservations** for restaurants and venues: floor plans, sections, table placements, waitlisted parties, and table assignments
- **Room reservations** for lodging inventory: nightly rates, physical room assignment, and maintenance blocks
- **Rental reservations** for rental fleets: hourly or fixed-option pricing, deposits, waivers, identity checks, checklists, and unit assignments

## Table of Contents

1. [Detailed Domain Documentation](#detailed-domain-documentation)
2. [Overview](#overview)
3. [Architecture](#architecture)
4. [Domain Aggregates](#domain-aggregates)
5. [Request Schemas](#request-schemas)
6. [Pricing Model](#pricing-model)
7. [Schema Relationships](#schema-relationships)
8. [Validation Rules](#validation-rules)
9. [External Integrations](#external-integrations)
10. [Filters](#filters)
11. [Best Practices](#best-practices)
12. [Quick Reference](#quick-reference)

---

## Detailed Domain Documentation

| Document | Domain |
|----------|--------|
| [Resource Catalog](./reservation-management/resource-catalog.md) | Resource categories, resources, instances, capacity, pricing, channel mappings, and draft status |
| [Reservation Records](./reservation-management/reservation-records.md) | Table, room, and rental reservation records, pricing snapshots, and reassignment |
| [Assignments](./reservation-management/assignments.md) | Table, room, and rental physical-instance assignments |
| [Floor Plans](./reservation-management/floor-plans.md) | Floor plans, sections, geometry, table placements, and floor plan definitions |
| [Slot Queries](./reservation-management/slot-queries.md) | Table, room, and rental availability request/response schemas |
| [Settings and Operations](./reservation-management/settings-and-operations.md) | Reservation settings, customer activity policies, and maintenance blocks |
| [Room Rate Plans and Calendars](./reservation-management/room-rates.md) | Room rate plans, resource bindings, nightly rates, and inventory calendars |
| [Room Reservation Groups](./reservation-management/room-reservation-groups.md) | Group related room reservations and manage group membership |
| [Room Reservation Occupants](./reservation-management/room-reservation-occupants.md) | Name room occupants and query a customer's room stays |

---

## Overview

Reservation Management is organized around a shared resource catalog and mode-specific reservation records.

The resource catalog defines what can be reserved:

- `ResourceCategory` groups resources by business use and display order.
- `Resource` defines a reservable resource type, such as a table type, room type, or rental item type, with its capacity and pricing.
- `ResourceInstance` represents a physical unit, such as table 12, room 204, or bike B-17.
- `CreateResource` creates a room or rental resource together with its instances; table resources come from floor plans.

Reservation records capture customer bookings:

- `TableReservation` stores party size and name, time, duration, floor-plan preference, VIP status, special requests, pricing, and payment status.
- `RoomReservation` stores stay dates, nights, per-night rates, deposit, pricing, and payment status.
- `RentalReservation` stores the rental period, the pricing snapshot captured at booking, the selected fixed option, payment and deposit state, checklist completion, waiver, and ID verification.

Operational records manage fulfillment:

- Assignment schemas bind a reservation to a physical resource instance (read-only through the API).
- Floor plan schemas model table layout, sections, and table placement.
- Maintenance blocks remove physical instances from availability.
- Slot query schemas expose candidate availability and price quotes for table, room, and rental flows.

All schemas are public projections: they never carry `organizationId`, catalog revision IDs, or audit fields beyond `id`, `createdAt`, and `updatedAt`. The SDK API scopes every request to the caller's organization.

---

## Architecture

```text
RESERVATION MANAGEMENT SYSTEM

Resource Catalog
  ResourceCategory
    -> Resource            (capacity + pricing by resource type)
       -> ResourceInstance

Reservations
  TableReservation
    -> TableAssignment
       -> ResourceInstance
       -> FloorPlan / Section / TablePlacement

  RoomReservation
    -> RoomAssignment
       -> ResourceInstance
       -> MaintenanceBlock

  RentalReservation
    -> RentalAssignment
       -> ResourceInstance
    -> Resource.pricing (rentalHourly | rentalFixed) captured as pricingSnapshot
    -> Resource.checklistTemplate completed as checklistCompletions

Availability
  TableReservationSlotQueryRequest  -> TableReservationSlotQueryResponse
  RoomReservationSlotQueryRequest   -> RoomReservationSlotQueryResponse
  RentalReservationSlotQueryRequest -> RentalReservationSlotQueryResponse

Configuration
  ReservationSettings (table / room / rental sections, externalMaster)
  MaintenanceBlock
```

---

## Domain Aggregates

### Resource Catalog

| Schema | Description |
|--------|-------------|
| `ResourceCategory` | Groups reservation resources for browsing, filtering, and integration mapping |
| `Resource` | Reservable resource type with capacity, pricing, booking, display, and checklist settings |
| `ResourceInstance` | Physical unit under a resource, such as a table, room, or rental item |

### Reservation Records

| Schema | Description |
|--------|-------------|
| `TableReservation` | Time-window reservation for table-based businesses, including waitlisted and walk-in parties |
| `RoomReservation` | Date-range lodging reservation with nightly pricing |
| `RentalReservation` | Time-bounded rental booking with pricing snapshot, deposit, and inspection state |

### Assignment Records

| Schema | Description |
|--------|-------------|
| `TableAssignment` | Physical table assignment for a table reservation |
| `RoomAssignment` | Physical room assignment for a room reservation |
| `RentalAssignment` | Physical rental unit assignment for a rental reservation |

### Layout and Operations

| Schema | Description |
|--------|-------------|
| `FloorPlan` | Canvas and metadata for a table layout |
| `Section` | Named seating area in a floor plan |
| `TablePlacement` | Coordinates, size, shape, party range, and combinability for a physical table |
| `FloorPlanDefinition` | Floor plan with its sections and table placements in one graph |
| `MaintenanceBlock` | Period where a resource instance is unavailable |
| `ReservationSettings` | Organization-wide or location-level settings for table, room, and rental modes |

---

## Request Schemas

| Entity | Create | Update | Notes |
|--------|--------|--------|-------|
| Resource | `CreateResourceSchema` | `UpdateResourceSchema` | Create embeds `instances[]` (at least one unless table) |
| ResourceCategory | `CreateResourceCategorySchema` | `UpdateResourceCategorySchema` | Create accepts `placement` |
| ResourceInstance | `CreateResourceInstanceSchema` | `UpdateResourceInstanceSchema` | |
| TableReservation | `CreateTableReservationSchema` | `UpdateTableReservationSchema` | Create omits `creationOrigin`, `paymentStatus`, `seatedTabId`; `paymentLinkRequested` is create only |
| RoomReservation | `CreateRoomReservationSchema` | `UpdateRoomReservationSchema` | Create omits `creationOrigin`, `paymentStatus`, `amountPaid`; `paymentLinkRequested` is create only |
| RentalReservation | `CreateRentalReservationSchema` | `UpdateRentalReservationSchema` | Create omits `creationOrigin`, `paymentStatus`, `amountPaid`, requires `pricingSnapshot`; `paymentLinkRequested` is create only |
| Reassignment | `TableReAssignmentSchema`, `RoomReAssignmentSchema`, `RentalReAssignmentSchema` | | Move a reservation to another instance |
| FloorPlan | `CreateFloorPlanSchema`, `CreateFloorPlanDefinitionSchema` | `UpdateFloorPlanSchema` | Definition creates sections and tables together |
| Section | `CreateSectionSchema` | `UpdateSectionSchema` | |
| ReservationSettings | `CreateReservationSettingsSchema` | `UpdateReservationSettingsSchema` | Update sections are partial; `externalMaster` is read-only |
| MaintenanceBlock | `CreateMaintenanceBlockSchema` | `UpdateMaintenanceBlockSchema` | |

Every update schema requires `id`, makes every other field optional, and applies no defaults: omitted fields are left unchanged.

---

## Pricing Model

| Resource type | Capacity kind | Pricing kind | Reservation pricing |
|---------------|---------------|--------------|---------------------|
| `table` | `range` | `none` | Optional `pricing` (OrderPricing) |
| `room` | `occupancy` | `dayOfWeek` | `ratePerNight`, `totalWithTax`, `deposit`, optional `pricing` |
| `rental` | `single` | `rentalHourly` or `rentalFixed` | `pricingSnapshot` (`hourly` or `fixed`), `pricingOptionId` for fixed, `payment`, optional `pricing` |

Rental flow:

1. Query rental slots for one resource with `durationMinutes` (hourly) or `pricingOptionId` (fixed).
2. Pick a candidate: it returns `startTimeUtcSec`, `endTimeUtcSec`, the authoritative `durationMinutes`, and the `priceQuote`.
3. Create the rental reservation with `startAt`, `endAt`, a `pricingSnapshot` whose `durationMinutes` equals `(endAt - startAt) / 60`, and `pricingOptionId` matching the snapshot's `optionId` for fixed pricing.

---

## Schema Relationships

```text
ResourceCategory
  -> Resource.categoryId

Resource
  -> ResourceInstance.resourceId
  -> TablePlacement.tableResourceId
  -> Table/Room/RentalReservation.resourceId
  -> slot query resourceId
  -> Resource.pricing.options[].id -> RentalReservation.pricingOptionId

ResourceInstance
  -> TableAssignment.tableInstanceId
  -> RoomAssignment.roomInstanceId
  -> RentalAssignment.rentalInstanceId
  -> MaintenanceBlock.resourceInstanceId

FloorPlan
  -> Section.floorPlanId
  -> TableReservation.floorPlanId
  -> TableAssignment.floorPlanId

Section
  -> TablePlacement.floorPlanSectionId
  -> TableReservation.floorPlanSectionId
  -> TableAssignment.floorPlanSectionId

TablePlacement.id
  -> TablePlacement.combinableWith[]

Resource.checklistTemplate[].id
  -> RentalReservation.checklistCompletions[].itemId
```

---

## Validation Rules

### Resource Validation

- Table resources use `capacityConfig.kind = "range"` and `pricing.kind = "none"` when provided.
- Room resources use `capacityConfig.kind = "occupancy"` and `pricing.kind = "dayOfWeek"` when provided.
- Rental resources use `capacityConfig.kind = "single"` and `pricing.kind = "rentalHourly"` or `"rentalFixed"` when provided.
- Range capacity `max` ≥ `min`; occupancy capacity `max` ≥ `standard`.
- `rentalHourly.maximumDurationMinutes`, when set, ≥ `minimumDurationMinutes`.
- `rentalFixed.options` have unique `id` and unique `durationMinutes` values.
- Pricing `currency`, when set, is a three-letter uppercase ISO 4217 code.
- `depositValue` is finite and ≥ 0, and at most 100 when `depositStrategy` is `PERCENTAGE`.
- The capacity, pricing, and deposit rules also apply to the fields an update supplies.
- Create: at least one instance unless `resourceType` is `table`.
- `ResourceInstance.isAvailable` must be `false` when `status` is not `available`.

### Reservation Validation

- Room reservation `checkOut` > `checkIn`.
- Rental reservation `endAt` > `startAt`; `actualReturnAt`, when set, ≥ `startAt`.
- Rental `pricingSnapshot.durationMinutes` = `(endAt - startAt) / 60`.
- Hourly snapshots carry no `pricingOptionId`; fixed snapshots require `pricingOptionId` equal to `pricingSnapshot.optionId`.
- Table `partyName`, when set, is trimmed and 1–120 characters.

### Slot Validation

- Rental slot requests require `resourceId` and exactly one of `durationMinutes` and `pricingOptionId`.
- Table candidate `endMinuteOfDay` > `startMinuteOfDay`; table and rental candidate `endTimeUtcSec` > `startTimeUtcSec`.
- Room candidate `checkOutDate` after `checkInDate`; rental candidate `returnDate` on or after `pickupDate`.
- Rental candidate `pickupTimeOfDay` and `returnTimeOfDay` both present or both absent.

### Layout, Settings, and Operations Validation

- Table placement `maxParty` ≥ `minParty`; `combinableWith` holds placement IDs and cannot contain the placement's own `id`.
- Floor plan definition: at least one section, at least one table per section, section capacity = sum of table `maxParty`, floor plan capacity = sum of section capacities.
- Customer activity policy: at most one creation limit per `windowMinutes`; unknown keys are rejected.
- Rental late fee policy: `graceMinutes` is a non-negative integer, `amount` is finite and ≥ 0, and an enabled policy requires `amount` > 0.
- Maintenance block `endDate` ≥ `startDate`.

---

## External Integrations

Records synchronized with connected business integrations carry two kinds of references.

### Channel Mappings (catalog and operations)

| Schema | Field |
|--------|-------|
| `ResourceCategory.channelMappings[]` | `externalCategoryId` |
| `Resource.channelMappings[]` | `externalResourceId` |
| `ResourceInstance.channelMappings[]` | `externalResourceInstanceId` |
| `MaintenanceBlock.channelMappings[]` | `externalMaintenanceBlockId` |

```json
{
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_opentable_1",
      "businessIntegrationProvider": "OPENTABLE",
      "externalResourceId": "ot_table_standard"
    }
  ]
}
```

### External Reference (reservations)

```json
{
  "externalRef": {
    "businessIntegrationConfigurationId": "bic_mews_1",
    "businessIntegrationProvider": "MEWS",
    "externalId": "mews_12345",
    "url": "https://mews.example/reservations/12345",
    "syncedAt": 1705250000
  }
}
```

### Catalog External Master

`ReservationSettings.externalMaster` (read-only) names the integration that masters the table, room, and rental catalogs: `provider`, `integrationConfigId`, `assignedAt`.

---

## Filters

Filter interfaces describe list filters; each domain document lists their fields.

| Interface | Domain |
|-----------|--------|
| `ResourceCategoryFilters`, `ResourceFilters`, `ResourceInstanceFilters` | [Resource Catalog](./reservation-management/resource-catalog.md#filters) |
| `TableReservationFilters`, `RoomReservationFilters`, `RentalReservationFilters` | [Reservation Records](./reservation-management/reservation-records.md#filters) |
| `TableAssignmentFilters`, `RoomAssignmentFilters`, `RentalAssignmentFilters` | [Assignments](./reservation-management/assignments.md#filters) |

---

## Best Practices

### Resource Modeling

1. **Model resource types separately from instances** - Use `Resource` for bookable type definitions and `ResourceInstance` for physical units.
2. **Use the capacity and pricing model of the resource type** - Tables use `range`/`none`, rooms use `occupancy`/`dayOfWeek`, rentals use `single` with `rentalHourly` or `rentalFixed`.
3. **Keep display order stable** - Use `displayOrder` and `placement` payloads for deterministic catalog ordering.
4. **Prefer structured attributes** - Use `attributes` for filterable properties and `metadata` for integration-specific payloads.

### Reservations

5. **Keep reservation records customer-centric** - Store customer, timing, source, status, pricing, and external reference on reservation records.
6. **Use assignments for physical inventory** - Do not overload reservation records with room/table/unit assignment state.
7. **Capture external references** - Store imported platform IDs in `externalRef` for reconciliation and sync.
8. **Preserve pricing snapshots** - Room reservations store `ratePerNight`; rental reservations store `pricingSnapshot` and `payment`.
9. **Use maintenance blocks for downtime** - Model maintenance separately from reservations and assignments.

### Slot Generation

10. **Use business-local dates** - Slot requests use `YYYY-MM-DD` local dates to avoid timezone ambiguity.
11. **Book from a candidate** - Use a candidate's UTC timestamps and duration when creating the reservation.

### Rental Operations

12. **Define rental pricing on the resource** - `Resource.pricing` (`rentalHourly` or `rentalFixed`) is the source of rental durations and prices.
13. **Use checklist templates on resources** - `Resource.checklistTemplate` defines pickup/return inspections; `RentalReservation.checklistCompletions` records them.
14. **Capture condition at assignment** - Use `conditionAtPickup` and `conditionAtReturn` on rental assignments.

---

## Quick Reference

### Enums

| Enum | Values |
|------|--------|
| `ResourceType` | table, room, rental, resource |
| `ResourceReservationDurationUnit` | minutes, hours, nights |
| `ReservationSettingType` | capacity, resource_specific |
| `ReservationStatus` | pending, confirmed, arrived, seated, finishing, completed, no_show, cancelled, waitlisted |
| `RentalReservationStatus` | upcoming, pickup_soon, out, returned, overdue, cancelled |
| `PaymentStatus` | not_required, pending, paid, partial, failed, refunded |
| `DepositStatus` | pending, paid, returned, forfeited |
| `ResourceInstanceStatus` | available, reserved, occupied, maintenance, cleaning, out_of_service |
| `CatalogItemDraftState` | CREATED, UPDATED, DELETED |
| `ServiceDepositStrategy` | NONE, FIXED, PERCENTAGE |
| `TableShape` | round, square, booth, rect, curved, high_top, bar |
| `CanvasUnit` | px, ft, m |
| Assignment type / status | soft, hard / assigned, reassigned, released |

### Primary Files

| File | Purpose |
|------|---------|
| `reservation-table.schema.ts` | Table reservations and table reassignment |
| `reservation-room.schema.ts` | Room reservations, nightly rates, and room reassignment |
| `reservation-rental.schema.ts` | Rental reservations, pricing snapshots, deposits, waivers, checklists, and rental reassignment |
| `reservation-slot-query.schema.ts` | Availability request/response schemas |
| `reservation-settings.schema.ts` | Table, room, and rental settings, customer activity policies, and catalog external master |
| `reservation-maintenance-block.schema.ts` | Maintenance downtime and its channel mappings |
| `reservation-table-layout.schema.ts` | Floor plans and canvas dimensions |
| `reservation-section.schema.ts` | Sections, section geometry, and table placements |
| `reservation-floor-plan-definition.schema.ts` | Floor plan definition create payload and graph response |
| `resource/reservation-resource.schema.ts` | Resources, capacity and pricing strategies, checklist templates |
| `resource/reservation-resource-instance.schema.ts` | Physical resource instances |
| `resource/reservation-resource-category.schema.ts` | Resource categories |
| `assignment/*.schema.ts` | Physical resource assignment records |
| `../bookings.shared.schema.ts` | Booking rules and deposit strategy shared with services |
