# Reservation Records Domain

This document details the table, room, and rental reservation record schemas.

## Table of Contents

1. [Overview](#overview)
2. [Shared Building Blocks](#shared-building-blocks)
3. [TableReservation](#tablereservation)
4. [RoomReservation](#roomreservation)
5. [RentalReservation](#rentalreservation)
6. [Reassignment](#reassignment)
7. [Status Models](#status-models)
8. [Filters](#filters)
9. [Validation Rules](#validation-rules)
10. [Implementation Notes](#implementation-notes)

---

## Overview

Reservation records capture customer intent and commercial state. They do not own the physical inventory assignment; physical assignment is modeled by [assignment schemas](./assignments.md).

```text
TableReservation
  -> TableAssignment

RoomReservation
  -> RoomAssignment

RentalReservation
  -> RentalAssignment
```

All reservation records extend `BaseModelSchema` (`id`, optional `createdAt`, optional `updatedAt`), use `locationId` for location scope, and use `externalRef` for external reconciliation. Timestamps are Unix seconds.

Every record has three schemas:

| Schema | Purpose |
|--------|---------|
| `TableReservationSchema` / `RoomReservationSchema` / `RentalReservationSchema` | Read model returned by the API |
| `Create…ReservationSchema` | Create payload: omits `id`, `createdAt`, `updatedAt`, and the server-managed fields listed per record |
| `Update…ReservationSchema` | Update payload: every create field optional except `paymentLinkRequested` (create only), `id` required, omitted fields left unchanged (no defaults applied) |

---

## Shared Building Blocks

### ExternalRef

Reference to the record in a connected business integration.

```json
{
  "$id": "#/$defs/ExternalRef",
  "type": "object",
  "properties": {
    "businessIntegrationConfigurationId": { "type": "string" },
    "businessIntegrationProvider": { "$ref": "#/$defs/BusinessIntegrationProvider" },
    "externalId": { "type": "string" },
    "url": { "type": ["string", "null"], "format": "uri" },
    "syncedAt": { "type": ["number", "null"] }
  },
  "required": ["businessIntegrationConfigurationId", "businessIntegrationProvider", "externalId"]
}
```

`BusinessIntegrationProvider` values are listed in [Resource Catalog](./resource-catalog.md#channel-mappings).

### OrderPricing

`pricing` on every reservation is the shared `OrderPricing` breakdown (see the order schemas): `subtotal`, `appliedPricingRules`, `appliedDiscounts`, `appliedTaxes`, `totalTaxAmount`, `tax`, `tip`, `shippingAmount`, `discount`, `total`, `currency` (ISO 4217, default `USD`), and optional intermediate subtotals.

### PaymentStatus

`paymentStatus` values: `not_required`, `pending`, `paid`, `partial`, `failed`, `refunded`. It is managed by the server: it is returned on every record (default `pending`) and is not accepted on create.

### Payment Link and Amount Paid

- `paymentLinkRequested` (boolean, default `false`): set it on create to send the customer a payment link automatically when the reservation is created. It is returned on every record and is not accepted on update.
- `amountPaid` (number ≥ 0 \| null, room and rental only): what payment processing has applied toward the reservation, in the currency's major unit. Read-only; null or absent when nothing has been applied.

### CreationOrigin

`creationOrigin` records where the reservation was created: `WIIL`, `EXTERNAL`, or `UNKNOWN`. It is read-only (returned, never accepted on create or update) and absent on reservations created before it was tracked; an absent value does not mean `WIIL`.

---

## TableReservation

Represents a time-window booking for table-based businesses, including waitlisted and walk-in parties.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "creationOrigin": { "type": "string", "enum": ["WIIL", "EXTERNAL", "UNKNOWN"], "readOnly": true },
    "paymentLinkRequested": { "type": "boolean", "default": false },
    "locationId": { "type": ["string", "null"] },
    "channelId": { "type": ["string", "null"] },
    "resourceId": { "type": "string" },
    "customerId": { "type": "string" },
    "floorPlanId": { "type": ["string", "null"] },
    "floorPlanSectionId": { "type": ["string", "null"] },
    "personsNumber": { "type": "integer", "exclusiveMinimum": 0 },
    "partyName": { "type": ["string", "null"], "minLength": 1, "maxLength": 120 },
    "time": { "type": "number" },
    "duration": { "type": "integer", "exclusiveMinimum": 0 },
    "pricing": { "$ref": "#/$defs/OrderPricing" },
    "paymentStatus": {
      "type": "string",
      "enum": ["not_required", "pending", "paid", "partial", "failed", "refunded"],
      "default": "pending"
    },
    "status": {
      "type": "string",
      "enum": ["pending", "confirmed", "arrived", "seated", "finishing", "completed", "no_show", "cancelled", "waitlisted"],
      "default": "pending"
    },
    "source": { "type": ["string", "null"] },
    "notes": { "type": ["string", "null"] },
    "isVip": { "type": "boolean", "default": false },
    "specialRequests": { "type": ["string", "null"] },
    "externalRef": { "oneOf": [{ "$ref": "#/$defs/ExternalRef" }, { "type": "null" }] },
    "metadata": { "type": ["object", "null"], "additionalProperties": true },
    "seatedTabId": { "type": ["string", "null"], "default": null, "readOnly": true }
  },
  "required": ["id", "resourceId", "customerId", "personsNumber", "time", "duration"]
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique reservation identifier |
| `creationOrigin` | CreationOrigin | No | Where the reservation was created. Read-only |
| `paymentLinkRequested` | boolean | Yes (default `false`) | Send the customer a payment link when the reservation is created. Create only |
| `locationId` | string \| null | No | Business location scope |
| `channelId` | string \| null | No | Booking channel |
| `resourceId` | string | Yes | Requested table resource |
| `customerId` | string | Yes | Customer identifier |
| `floorPlanId` | string \| null | No | Preferred or selected floor plan |
| `floorPlanSectionId` | string \| null | No | Preferred or selected section |
| `personsNumber` | integer | Yes | Party size |
| `partyName` | string \| null | No | Name the host calls the party by; trimmed, 1–120 characters. Used for waitlisted and walk-in parties |
| `time` | number | Yes | Reservation start Unix timestamp |
| `duration` | integer | Yes | Expected duration in minutes |
| `pricing` | OrderPricing | No | Authoritative payable pricing captured for the reservation |
| `paymentStatus` | PaymentStatus | Yes (default `pending`) | Payment state of the reservation charge. Read-only |
| `status` | ReservationStatus | Yes (default `pending`) | Reservation lifecycle state |
| `source` | string \| null | No | Source label such as web, phone, or partner |
| `notes` | string \| null | No | Internal notes |
| `isVip` | boolean | Yes (default `false`) | VIP handling flag |
| `specialRequests` | string \| null | No | Customer-facing requests |
| `externalRef` | ExternalRef \| null | No | External platform reference |
| `metadata` | object \| null | No | Reservation-specific extensions and integration data |
| `seatedTabId` | string \| null | Yes (default `null`) | Table tab opened when the party was seated; null until seated. Read-only |

`CreateTableReservationSchema` additionally omits `creationOrigin`, `paymentStatus`, and `seatedTabId`. `UpdateTableReservationSchema` also omits `paymentLinkRequested`.

### Example

```json
{
  "id": "tbl_res_123",
  "creationOrigin": "WIIL",
  "paymentLinkRequested": false,
  "locationId": "loc_downtown",
  "channelId": "web",
  "resourceId": "res_table_standard",
  "customerId": "cust_123",
  "floorPlanId": "fp_main",
  "floorPlanSectionId": "sec_window",
  "personsNumber": 4,
  "partyName": "Rivera",
  "time": 1705359600,
  "duration": 90,
  "paymentStatus": "not_required",
  "status": "seated",
  "source": "web",
  "notes": "Anniversary",
  "isVip": true,
  "specialRequests": "Window table if available",
  "externalRef": {
    "businessIntegrationConfigurationId": "bic_opentable_1",
    "businessIntegrationProvider": "OPENTABLE",
    "externalId": "ot_456",
    "url": "https://opentable.example/reservations/456",
    "syncedAt": 1705350000
  },
  "metadata": null,
  "seatedTabId": "tab_789",
  "createdAt": 1705250000,
  "updatedAt": 1705360000
}
```

### Create Example

```json
{
  "resourceId": "res_table_standard",
  "customerId": "cust_123",
  "personsNumber": 2,
  "partyName": "Chen",
  "time": 1705359600,
  "duration": 60,
  "isVip": false,
  "paymentLinkRequested": true,
  "metadata": { "occasion": "birthday" }
}
```

---

## RoomReservation

Represents a lodging stay with check-in, check-out, nightly rates, deposit, and payment status.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "creationOrigin": { "type": "string", "enum": ["WIIL", "EXTERNAL", "UNKNOWN"], "readOnly": true },
    "paymentLinkRequested": { "type": "boolean", "default": false },
    "locationId": { "type": ["string", "null"] },
    "channelId": { "type": ["string", "null"] },
    "resourceId": { "type": "string" },
    "primaryGuestId": { "type": "string" },
    "personsNumber": { "type": "integer", "exclusiveMinimum": 0 },
    "checkIn": { "type": "number" },
    "checkOut": { "type": "number" },
    "nights": { "type": "integer", "exclusiveMinimum": 0 },
    "status": {
      "type": "string",
      "enum": ["pending", "confirmed", "arrived", "seated", "finishing", "completed", "no_show", "cancelled", "waitlisted"],
      "default": "pending"
    },
    "source": { "type": ["string", "null"] },
    "ratePerNight": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "date": { "type": "string" },
          "amount": { "type": "number", "minimum": 0 }
        },
        "required": ["date", "amount"]
      },
      "default": []
    },
    "totalWithTax": { "type": "number", "minimum": 0 },
    "deposit": { "type": "number", "minimum": 0, "default": 0 },
    "pricing": { "$ref": "#/$defs/OrderPricing" },
    "paymentStatus": {
      "type": "string",
      "enum": ["not_required", "pending", "paid", "partial", "failed", "refunded"],
      "default": "pending"
    },
    "amountPaid": { "type": ["number", "null"], "minimum": 0, "readOnly": true },
    "notes": { "type": ["string", "null"] },
    "externalRef": { "oneOf": [{ "$ref": "#/$defs/ExternalRef" }, { "type": "null" }] },
    "metadata": { "type": ["object", "null"], "additionalProperties": true }
  },
  "required": ["id", "resourceId", "primaryGuestId", "personsNumber", "checkIn", "checkOut", "nights", "totalWithTax"]
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique reservation identifier |
| `creationOrigin` | CreationOrigin | No | Where the reservation was created. Read-only |
| `paymentLinkRequested` | boolean | Yes (default `false`) | Send the guest a payment link when the reservation is created. Create only |
| `locationId` | string \| null | No | Business location scope |
| `channelId` | string \| null | No | Booking channel |
| `resourceId` | string | Yes | Room resource |
| `primaryGuestId` | string | Yes | Primary guest/customer ID |
| `personsNumber` | integer | Yes | Party size |
| `checkIn` | number | Yes | Check-in timestamp |
| `checkOut` | number | Yes | Check-out timestamp; must be greater than `checkIn` |
| `nights` | integer | Yes | Number of nights |
| `status` | ReservationStatus | Yes (default `pending`) | Reservation lifecycle state |
| `source` | string \| null | No | Source label |
| `ratePerNight` | RoomRatePerNight[] | Yes (default `[]`) | Nightly rate snapshot (`date` in YYYY-MM-DD, `amount`) |
| `totalWithTax` | number | Yes | Total amount including tax |
| `deposit` | number | Yes (default `0`) | Deposit amount |
| `pricing` | OrderPricing | No | Authoritative payable pricing captured for the stay |
| `paymentStatus` | PaymentStatus | Yes (default `pending`) | Payment state of the reservation charge. Read-only |
| `amountPaid` | number \| null | No | Amount payment processing has applied toward the stay (major currency unit). Read-only |
| `notes` | string \| null | No | Internal notes |
| `externalRef` | ExternalRef \| null | No | External platform reference |
| `metadata` | object \| null | No | Reservation-specific extensions and integration data |

`CreateRoomReservationSchema` additionally omits `creationOrigin`, `paymentStatus`, and `amountPaid`, and enforces `checkOut > checkIn`. `UpdateRoomReservationSchema` also omits `paymentLinkRequested`.

`UpdateRoomReservationSchema` also accepts two fields that set the price of the booked stay. They are not returned as fields; `ratePerNight` and `pricing` carry the result.

| Field | Type | Description |
|-------|------|-------------|
| `nightlyRate` | number | Rate each night costs, before discount and tax. Replaces the room's prices and extra guest fee |
| `discountRuleId` | string \| null | Discount rule applied in place of the stay's current one; null for no discount, absent to leave it |

The API refuses either one once the stay has a payment, where an external system manages room prices, and for a discount the stay does not qualify for. Quote a change first with a [room slot query](./slot-queries.md#pricing-a-change-of-a-booked-stay).

### Example

```json
{
  "id": "room_res_123",
  "creationOrigin": "EXTERNAL",
  "paymentLinkRequested": false,
  "locationId": "loc_hotel",
  "channelId": "partner",
  "resourceId": "res_king_suite",
  "primaryGuestId": "cust_456",
  "personsNumber": 2,
  "checkIn": 1705453200,
  "checkOut": 1705626000,
  "nights": 2,
  "status": "confirmed",
  "source": "partner",
  "ratePerNight": [
    { "date": "2024-01-16", "amount": 220 },
    { "date": "2024-01-17", "amount": 240 }
  ],
  "totalWithTax": 501.4,
  "deposit": 100,
  "paymentStatus": "partial",
  "amountPaid": 100,
  "notes": "Late arrival",
  "externalRef": {
    "businessIntegrationConfigurationId": "bic_mews_1",
    "businessIntegrationProvider": "MEWS",
    "externalId": "mews_98765",
    "url": null,
    "syncedAt": 1705250000
  },
  "metadata": null
}
```

---

## RentalReservation

Represents a time-bounded rental booking with pricing, payment, deposit, waiver, identity verification, and inspection state.

### Schema Definition

```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "number" },
    "updatedAt": { "type": "number" },
    "creationOrigin": { "type": "string", "enum": ["WIIL", "EXTERNAL", "UNKNOWN"], "readOnly": true },
    "paymentLinkRequested": { "type": "boolean", "default": false },
    "locationId": { "type": ["string", "null"] },
    "channelId": { "type": ["string", "null"] },
    "customerId": { "type": "string" },
    "resourceId": { "type": "string" },
    "startAt": { "type": "number" },
    "endAt": { "type": "number" },
    "actualReturnAt": { "type": ["number", "null"] },
    "pricingOptionId": { "type": ["string", "null"] },
    "pricingSnapshot": { "oneOf": [{ "$ref": "#/$defs/RentalPricingSnapshot" }, { "type": "null" }] },
    "status": {
      "type": "string",
      "enum": ["upcoming", "pickup_soon", "out", "returned", "overdue", "cancelled"],
      "default": "upcoming"
    },
    "payment": {
      "type": "object",
      "properties": {
        "rentalCharge": { "type": "number", "minimum": 0 },
        "securityDeposit": { "type": "number", "minimum": 0 },
        "depositStatus": { "type": "string", "enum": ["pending", "paid", "returned", "forfeited"] }
      },
      "required": ["rentalCharge", "securityDeposit", "depositStatus"]
    },
    "pricing": { "$ref": "#/$defs/OrderPricing" },
    "paymentStatus": {
      "type": "string",
      "enum": ["not_required", "pending", "paid", "partial", "failed", "refunded"],
      "default": "pending"
    },
    "amountPaid": { "type": ["number", "null"], "minimum": 0, "readOnly": true },
    "checklistCompletions": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "itemId": { "type": "string" },
          "completed": { "type": "boolean", "default": false },
          "completedAt": { "type": ["number", "null"] },
          "completedBy": { "type": ["string", "null"] }
        },
        "required": ["itemId"]
      },
      "default": []
    },
    "waiver": {
      "type": ["object", "null"],
      "properties": {
        "waiverId": { "type": "string" },
        "signedAt": { "type": ["number", "null"] },
        "status": { "type": "string", "enum": ["required", "signed", "waived"], "default": "required" }
      },
      "required": ["waiverId"]
    },
    "idVerification": {
      "type": ["object", "null"],
      "properties": {
        "verificationId": { "type": "string" },
        "provider": { "type": ["string", "null"] },
        "verifiedAt": { "type": ["number", "null"] },
        "status": { "type": "string", "enum": ["required", "verified", "rejected"], "default": "required" }
      },
      "required": ["verificationId"]
    },
    "notes": { "type": ["string", "null"] },
    "externalRef": { "oneOf": [{ "$ref": "#/$defs/ExternalRef" }, { "type": "null" }] },
    "metadata": { "type": ["object", "null"], "additionalProperties": true }
  },
  "required": ["id", "customerId", "resourceId", "startAt", "endAt", "payment"]
}
```

### RentalPricingSnapshot

The pricing calculation captured at booking time, discriminated by `kind`.

```json
{
  "$id": "#/$defs/RentalPricingSnapshot",
  "oneOf": [
    {
      "type": "object",
      "properties": {
        "kind": { "type": "string", "const": "hourly" },
        "durationMinutes": { "type": "integer", "exclusiveMinimum": 0 },
        "pricePerHour": { "type": "number", "minimum": 0 },
        "quantityHours": { "type": "number", "exclusiveMinimum": 0 },
        "rentalCharge": { "type": "number", "minimum": 0 }
      },
      "required": ["kind", "durationMinutes", "pricePerHour", "quantityHours", "rentalCharge"]
    },
    {
      "type": "object",
      "properties": {
        "kind": { "type": "string", "const": "fixed" },
        "optionId": { "type": "string" },
        "optionName": { "type": "string" },
        "durationMinutes": { "type": "integer", "exclusiveMinimum": 0 },
        "rentalCharge": { "type": "number", "minimum": 0 }
      },
      "required": ["kind", "optionId", "optionName", "durationMinutes", "rentalCharge"]
    }
  ]
}
```

| Resource pricing | Snapshot kind | `pricingOptionId` |
|------------------|---------------|-------------------|
| `rentalHourly` | `hourly` | Must be omitted or null |
| `rentalFixed` | `fixed` | Required; must equal `pricingSnapshot.optionId` |

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique reservation identifier |
| `creationOrigin` | CreationOrigin | No | Where the reservation was created. Read-only |
| `paymentLinkRequested` | boolean | Yes (default `false`) | Send the customer a payment link when the reservation is created. Create only |
| `locationId` | string \| null | No | Business location scope |
| `channelId` | string \| null | No | Booking channel |
| `customerId` | string | Yes | Customer identifier |
| `resourceId` | string | Yes | Rental resource |
| `startAt` | number | Yes | Rental start timestamp (seconds) |
| `endAt` | number | Yes | Rental end timestamp (seconds); must be greater than `startAt` |
| `actualReturnAt` | number \| null | No | Actual return timestamp; must not be before `startAt` |
| `pricingOptionId` | string \| null | No | Selected fixed-price option ID (`rentalFixed` pricing only) |
| `pricingSnapshot` | RentalPricingSnapshot \| null | Read: No; Create: **Yes** | Pricing captured at booking time. `durationMinutes` must equal `(endAt - startAt) / 60`. Absent only on legacy reservations |
| `status` | RentalReservationStatus | Yes (default `upcoming`) | Rental lifecycle state |
| `payment` | RentalReservationPayment | Yes | Rental charge, security deposit, and deposit status |
| `pricing` | OrderPricing | No | Authoritative payable pricing captured for the rental |
| `paymentStatus` | PaymentStatus | Yes (default `pending`) | Payment state of the rental charge. Read-only |
| `amountPaid` | number \| null | No | Amount payment processing has applied toward the rental (major currency unit). Read-only |
| `checklistCompletions` | ChecklistCompletion[] | Yes (default `[]`) | Completion of `Resource.checklistTemplate` items |
| `waiver` | WaiverRef \| null | No | Waiver document and status |
| `idVerification` | IDRef \| null | No | Identity verification reference and status |
| `notes` | string \| null | No | Internal notes |
| `externalRef` | ExternalRef \| null | No | External platform reference |
| `metadata` | object \| null | No | Reservation-specific extensions and integration data |

`CreateRentalReservationSchema` additionally omits `creationOrigin`, `paymentStatus`, and `amountPaid`, requires `pricingSnapshot`, and enforces every rule in [Validation Rules](#validation-rules). `UpdateRentalReservationSchema` also omits `paymentLinkRequested` and accepts `pricingSnapshot` as optional; keep its `durationMinutes` consistent with the reservation's `startAt` and `endAt`, because the read model enforces that rule.

### Example (fixed option)

```json
{
  "id": "rental_res_123",
  "creationOrigin": "WIIL",
  "paymentLinkRequested": true,
  "locationId": "loc_marina",
  "channelId": "web",
  "customerId": "cust_789",
  "resourceId": "res_kayak",
  "startAt": 1705330800,
  "endAt": 1705345200,
  "actualReturnAt": null,
  "pricingOptionId": "half_day",
  "pricingSnapshot": {
    "kind": "fixed",
    "optionId": "half_day",
    "optionName": "Half Day",
    "durationMinutes": 240,
    "rentalCharge": 45
  },
  "status": "upcoming",
  "payment": {
    "rentalCharge": 45,
    "securityDeposit": 150,
    "depositStatus": "pending"
  },
  "paymentStatus": "pending",
  "amountPaid": null,
  "checklistCompletions": [
    { "itemId": "helmet", "completed": true, "completedAt": 1705330200, "completedBy": "staff_1" }
  ],
  "waiver": { "waiverId": "waiver_123", "signedAt": 1705329900, "status": "signed" },
  "idVerification": {
    "verificationId": "idv_123",
    "provider": "stripe_identity",
    "verifiedAt": 1705329800,
    "status": "verified"
  },
  "notes": "Customer requested paddle leash",
  "externalRef": null,
  "metadata": null
}
```

### Create Example (hourly)

```json
{
  "customerId": "cust_789",
  "resourceId": "res_ebike",
  "startAt": 1705330800,
  "endAt": 1705336200,
  "pricingSnapshot": {
    "kind": "hourly",
    "durationMinutes": 90,
    "pricePerHour": 15,
    "quantityHours": 1.5,
    "rentalCharge": 22.5
  },
  "payment": {
    "rentalCharge": 22.5,
    "securityDeposit": 50,
    "depositStatus": "pending"
  },
  "paymentLinkRequested": true
}
```

---

## Reassignment

Reassignment requests move a reservation to a different physical instance.

### TableReAssignment

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `reservationId` | string | Yes | Table reservation ID |
| `toTableInstanceId` | string | Yes | Target table instance |
| `fromTableInstanceId` | string \| null | No | Current table instance |
| `reason` | string \| null | No | Reassignment reason |

### RoomReAssignment

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `reservationId` | string | Yes | Room reservation ID |
| `toRoomInstanceId` | string | Yes | Target room instance |
| `fromRoomInstanceId` | string \| null | No | Current room instance |
| `reason` | string \| null | No | Reassignment reason |

### RentalReAssignment

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `reservationId` | string | Yes | Rental reservation ID |
| `toRentalInstanceId` | string | Yes | Target rental instance |
| `fromRentalInstanceId` | string \| null | No | Current rental instance |
| `reason` | string \| null | No | Reassignment reason |

### Example

```json
{
  "reservationId": "room_res_123",
  "fromRoomInstanceId": "room_204",
  "toRoomInstanceId": "room_305",
  "reason": "Upgraded due to maintenance"
}
```

---

## Status Models

### ReservationStatus

Used by table and room reservations.

| Value | Meaning |
|-------|---------|
| `pending` | Requested but not confirmed |
| `confirmed` | Confirmed by business or channel |
| `arrived` | Party or guest has arrived |
| `seated` | Party is seated |
| `finishing` | Party is finishing; table will free up soon |
| `completed` | Service or stay finished |
| `no_show` | Guest did not arrive |
| `cancelled` | Reservation cancelled |
| `waitlisted` | Table party waiting for a table: no table held, no payment taken |

### RentalReservationStatus

| Value | Meaning |
|-------|---------|
| `upcoming` | Booked for the future |
| `pickup_soon` | Pickup window is near |
| `out` | Customer has the rental |
| `returned` | Rental returned |
| `overdue` | Rental not returned by `endAt` |
| `cancelled` | Rental cancelled |

---

## Filters

| Interface | Fields |
|-----------|--------|
| `TableReservationFilters` | `search`, `locationId`, `channelId`, `customerId`, `status[]`, `tableId`, `dateRange { start, end }`, `externalSource` |
| `RoomReservationFilters` | `search`, `locationId`, `channelId`, `resourceId`, `primaryGuestId`, `status[]`, `paymentStatus[]`, `dateRange { start, end }` (check-in), `endDateRange { start, end }` (scheduled check-out), `externalSource` |
| `RentalReservationFilters` | `search`, `locationId`, `channelId`, `customerId`, `resourceId`, `pricingOptionId[]`, `status[]`, `depositStatus[]`, `dateRange { start, end }` (start), `endDateRange { start, end }` (scheduled return), `returned`, `externalSource` |

---

## Validation Rules

| Rule | Applies to | Error Message |
|------|------------|---------------|
| `checkOut` > `checkIn` | RoomReservation read model and create | "checkOut must be greater than checkIn" |
| `endAt` > `startAt` | RentalReservation read model and create | "endAt must be greater than startAt" |
| `actualReturnAt` ≥ `startAt` when set | RentalReservation read model and create | "actualReturnAt must be greater than or equal to startAt" |
| `pricingSnapshot.durationMinutes` = `(endAt - startAt) / 60` | RentalReservation read model and create | "pricingSnapshot.durationMinutes must match the duration between startAt and endAt" |
| Hourly snapshot has no `pricingOptionId` | RentalReservation read model and create | "pricingOptionId must be omitted for hourly pricing" |
| Fixed snapshot requires matching `pricingOptionId` | RentalReservation read model and create | "pricingOptionId is required for fixed pricing" / "pricingOptionId must match pricingSnapshot.optionId" |
| `partyName` trimmed length 1–120 | TableReservation | Zod string length message |

---

## Implementation Notes

1. Reservation records never carry `organizationId`; the API scopes every request to the caller's organization.
2. `creationOrigin`, `paymentStatus`, `amountPaid`, and `seatedTabId` are server-managed and only returned. `paymentLinkRequested` is accepted on create only.
3. Use assignment records for physical inventory; do not overload reservations with unit assignment state.
4. Store imported platform IDs in `externalRef` for reconciliation and sync.
5. Rental pricing comes from the rental resource: quote with a [rental slot query](./slot-queries.md#rental-slot-queries) and send the resulting duration or option as `pricingSnapshot` (and `pricingOptionId` for fixed options).
