# Reservation Slot Queries Domain

This document details availability request and response schemas for table, room, and rental reservations.

## Table of Contents

1. [Overview](#overview)
2. [Shared Date and Time Models](#shared-date-and-time-models)
3. [Shared Request Fields](#shared-request-fields)
4. [Table Slot Queries](#table-slot-queries)
5. [Room Slot Queries](#room-slot-queries)
6. [Rental Slot Queries](#rental-slot-queries)
7. [Response Union](#response-union)
8. [Validation Rules](#validation-rules)
9. [Implementation Notes](#implementation-notes)

---

## Overview

Slot query schemas model the contract for availability generation. Each reservation mode has its own request schema (sent as query parameters of the mode's `available-slots` endpoint) and returns a response discriminated by `resourceType`.

```text
TableReservationSlotQueryRequest  -> TableReservationSlotQueryResponse  (ReservationCandidateSlot[])
RoomReservationSlotQueryRequest   -> RoomReservationSlotQueryResponse   (RoomCandidateSlot[])
RentalReservationSlotQueryRequest -> RentalReservationSlotQueryResponse (RentalCandidateSlot[])
```

Slot queries are read models. They do not create reservations or assignments.

---

## Shared Date and Time Models

### ReservationLocalDate

Business-local date string in `YYYY-MM-DD` format.

```json
{
  "type": "string",
  "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
}
```

### ReservationTimeOfDayValue

Human-readable business-local time of day such as `6:00 PM`.

```json
{
  "type": "string",
  "pattern": "^(0?[1-9]|1[0-2]):[0-5]\\d\\s?(AM|PM)$"
}
```

---

## Shared Request Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `resourceType` | `table` \| `room` \| `rental` | Yes | Mode discriminator; set by the endpoint |
| `locationId` | string \| null | No | Location scope |
| `resourceId` | string \| null | No (rental: **Yes**) | Resource scope |
| `localDate` | ReservationLocalDate | Yes | Business-local date (check-in date for rooms, pickup date for rentals) |
| `maxResults` | integer | No (default `20`, max `1000`) | Maximum candidates to return |

---

## Table Slot Queries

Table slot queries search a single business-local date for time windows that can fit a party size.

### Request Schema

```json
{
  "$id": "#/$defs/TableReservationSlotQueryRequest",
  "type": "object",
  "properties": {
    "resourceType": { "type": "string", "const": "table" },
    "locationId": { "type": ["string", "null"] },
    "resourceId": { "type": ["string", "null"] },
    "localDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "maxResults": { "type": "integer", "exclusiveMinimum": 0, "maximum": 1000, "default": 20 },
    "partySize": { "type": "integer", "exclusiveMinimum": 0 },
    "floorPlanId": { "type": ["string", "null"] },
    "floorPlanSectionId": { "type": ["string", "null"] }
  },
  "required": ["resourceType", "localDate", "partySize"]
}
```

### Candidate Schema

```json
{
  "$id": "#/$defs/ReservationCandidateSlot",
  "type": "object",
  "properties": {
    "resourceId": { "type": "string" },
    "startTimeOfDay": { "type": "string", "pattern": "^(0?[1-9]|1[0-2]):[0-5]\\d\\s?(AM|PM)$" },
    "startMinuteOfDay": { "type": "integer", "minimum": 0, "maximum": 1439 },
    "endMinuteOfDay": { "type": "integer", "minimum": 1, "maximum": 1440 },
    "startTimeUtcSec": { "type": "number" },
    "endTimeUtcSec": { "type": "number" },
    "isAvailable": { "type": "boolean", "default": true },
    "capacityRemaining": { "type": ["integer", "null"], "minimum": 0 },
    "priceQuote": { "type": ["number", "null"], "minimum": 0 }
  },
  "required": ["resourceId", "startTimeOfDay", "startMinuteOfDay", "endMinuteOfDay", "startTimeUtcSec", "endTimeUtcSec"]
}
```

### Response Schema

```json
{
  "$id": "#/$defs/TableReservationSlotQueryResponse",
  "type": "object",
  "properties": {
    "resourceType": { "type": "string", "const": "table" },
    "localDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "generatedAt": { "type": "number" },
    "slots": { "type": "array", "items": { "$ref": "#/$defs/ReservationCandidateSlot" } }
  },
  "required": ["resourceType", "localDate", "generatedAt", "slots"]
}
```

### Example Request

```json
{
  "resourceType": "table",
  "locationId": "loc_downtown",
  "localDate": "2024-01-15",
  "partySize": 4,
  "floorPlanId": "fp_main",
  "maxResults": 10
}
```

### Example Response

```json
{
  "resourceType": "table",
  "localDate": "2024-01-15",
  "generatedAt": 1705330000,
  "slots": [
    {
      "resourceId": "res_table_standard",
      "startTimeOfDay": "6:00 PM",
      "startMinuteOfDay": 1080,
      "endMinuteOfDay": 1170,
      "startTimeUtcSec": 1705360800,
      "endTimeUtcSec": 1705366200,
      "isAvailable": true,
      "capacityRemaining": 3,
      "priceQuote": null
    }
  ]
}
```

---

## Room Slot Queries

Room slot queries search a stay starting on a business-local check-in date.

### Request Schema

```json
{
  "$id": "#/$defs/RoomReservationSlotQueryRequest",
  "type": "object",
  "properties": {
    "resourceType": { "type": "string", "const": "room" },
    "locationId": { "type": ["string", "null"] },
    "resourceId": { "type": ["string", "null"] },
    "localDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "maxResults": { "type": "integer", "exclusiveMinimum": 0, "maximum": 1000, "default": 20 },
    "nights": { "type": "integer", "exclusiveMinimum": 0, "default": 1 },
    "occupancy": { "type": ["integer", "null"], "exclusiveMinimum": 0 },
    "excludeReservationId": { "type": ["string", "null"] },
    "nightlyRate": { "type": "number", "minimum": 0 },
    "discountRuleId": { "type": ["string", "null"], "minLength": 1 }
  },
  "required": ["resourceType", "localDate"]
}
```

### Candidate Schema

```json
{
  "$id": "#/$defs/RoomCandidateSlot",
  "type": "object",
  "properties": {
    "resourceId": { "type": "string" },
    "checkInDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "checkOutDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "nights": { "type": "integer", "exclusiveMinimum": 0 },
    "occupancy": { "type": ["integer", "null"], "exclusiveMinimum": 0 },
    "roomsAvailable": { "type": "integer", "minimum": 0 },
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
    "isAvailable": { "type": "boolean", "default": true }
  },
  "required": ["resourceId", "checkInDate", "checkOutDate", "nights", "roomsAvailable", "totalWithTax"]
}
```

### Response Schema

```json
{
  "$id": "#/$defs/RoomReservationSlotQueryResponse",
  "type": "object",
  "properties": {
    "resourceType": { "type": "string", "const": "room" },
    "checkInDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "checkOutDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "nights": { "type": "integer", "exclusiveMinimum": 0 },
    "generatedAt": { "type": "number" },
    "slots": { "type": "array", "items": { "$ref": "#/$defs/RoomCandidateSlot" } },
    "discounts": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "id": { "type": "string" },
          "name": { "type": "string" },
          "type": { "type": "string", "enum": ["PERCENTAGE", "FIXED"] },
          "value": { "type": "number", "minimum": 0 },
          "currency": { "type": "string" }
        },
        "required": ["id", "name", "value"]
      }
    }
  },
  "required": ["resourceType", "checkInDate", "checkOutDate", "nights", "generatedAt", "slots"]
}
```

### Example Request

```json
{
  "resourceType": "room",
  "locationId": "loc_hotel",
  "localDate": "2024-01-16",
  "nights": 2,
  "occupancy": 2
}
```

### Example Response

```json
{
  "resourceType": "room",
  "checkInDate": "2024-01-16",
  "checkOutDate": "2024-01-18",
  "nights": 2,
  "generatedAt": 1705330000,
  "slots": [
    {
      "resourceId": "res_king_suite",
      "checkInDate": "2024-01-16",
      "checkOutDate": "2024-01-18",
      "nights": 2,
      "occupancy": 4,
      "roomsAvailable": 2,
      "ratePerNight": [
        { "date": "2024-01-16", "amount": 220 },
        { "date": "2024-01-17", "amount": 240 }
      ],
      "totalWithTax": 501.4,
      "isAvailable": true
    }
  ]
}
```

### Pricing a Change of a Booked Stay

Set `excludeReservationId` to the room reservation being changed. The stay and its room are left out of the count, its own check-in date is accepted once passed, and each slot is priced as saving the change would charge. `discounts` then lists the discount rules the stay qualifies for.

`nightlyRate` and `discountRuleId` preview a price set by staff, and are accepted only with `excludeReservationId`. In the query string, send `discountRuleId` empty (`discountRuleId=`) for no discount; the SDKs do this for `null` / `None`. Save the change with a room reservation update carrying the same two fields.

---

## Rental Slot Queries

Rental slot queries search one rental resource for pickup windows starting on a business-local date. The backend calculates the return time from the resource's pricing:

| Resource pricing | Send | Rental length |
|------------------|------|---------------|
| `rentalHourly` | `durationMinutes` | The requested duration |
| `rentalFixed` | `pricingOptionId` | The selected option's `durationMinutes` |

Exactly one of `durationMinutes` and `pricingOptionId` must be provided.

### Request Schema

```json
{
  "$id": "#/$defs/RentalReservationSlotQueryRequest",
  "type": "object",
  "properties": {
    "resourceType": { "type": "string", "const": "rental" },
    "locationId": { "type": ["string", "null"] },
    "resourceId": { "type": "string" },
    "localDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "maxResults": { "type": "integer", "exclusiveMinimum": 0, "maximum": 1000, "default": 20 },
    "durationMinutes": { "type": ["integer", "null"], "exclusiveMinimum": 0 },
    "pricingOptionId": { "type": ["string", "null"] }
  },
  "required": ["resourceType", "resourceId", "localDate"]
}
```

### Candidate Schema

```json
{
  "$id": "#/$defs/RentalCandidateSlot",
  "type": "object",
  "properties": {
    "resourceId": { "type": "string" },
    "pickupDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "returnDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "pickupTimeOfDay": { "type": ["string", "null"], "pattern": "^(0?[1-9]|1[0-2]):[0-5]\\d\\s?(AM|PM)$" },
    "returnTimeOfDay": { "type": ["string", "null"], "pattern": "^(0?[1-9]|1[0-2]):[0-5]\\d\\s?(AM|PM)$" },
    "durationMinutes": { "type": "integer", "exclusiveMinimum": 0 },
    "startTimeUtcSec": { "type": "number" },
    "endTimeUtcSec": { "type": "number" },
    "unitsAvailable": { "type": "integer", "minimum": 0 },
    "totalWithTax": { "type": "number", "minimum": 0 },
    "priceQuote": { "type": "number", "minimum": 0 },
    "isAvailable": { "type": "boolean", "default": true }
  },
  "required": ["resourceId", "pickupDate", "returnDate", "durationMinutes", "startTimeUtcSec", "endTimeUtcSec", "unitsAvailable", "totalWithTax", "priceQuote"]
}
```

`durationMinutes` is the authoritative rental length and `priceQuote` the backend-calculated price before tax. To book a candidate, send `startAt = startTimeUtcSec`, `endAt = endTimeUtcSec`, and a `pricingSnapshot` whose `durationMinutes` equals the candidate's.

### Response Schema

```json
{
  "$id": "#/$defs/RentalReservationSlotQueryResponse",
  "type": "object",
  "properties": {
    "resourceType": { "type": "string", "const": "rental" },
    "pickupDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "returnDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "generatedAt": { "type": "number" },
    "slots": { "type": "array", "items": { "$ref": "#/$defs/RentalCandidateSlot" } }
  },
  "required": ["resourceType", "pickupDate", "returnDate", "generatedAt", "slots"]
}
```

### Example Request (fixed option)

```json
{
  "resourceType": "rental",
  "resourceId": "res_kayak",
  "localDate": "2024-01-15",
  "pricingOptionId": "half_day"
}
```

### Example Request (hourly)

```json
{
  "resourceType": "rental",
  "resourceId": "res_ebike",
  "localDate": "2024-01-15",
  "durationMinutes": 90,
  "maxResults": 5
}
```

### Example Response

```json
{
  "resourceType": "rental",
  "pickupDate": "2024-01-15",
  "returnDate": "2024-01-15",
  "generatedAt": 1705330000,
  "slots": [
    {
      "resourceId": "res_kayak",
      "pickupDate": "2024-01-15",
      "returnDate": "2024-01-15",
      "pickupTimeOfDay": "9:00 AM",
      "returnTimeOfDay": "1:00 PM",
      "durationMinutes": 240,
      "startTimeUtcSec": 1705330800,
      "endTimeUtcSec": 1705345200,
      "unitsAvailable": 4,
      "totalWithTax": 48.6,
      "priceQuote": 45,
      "isAvailable": true
    }
  ]
}
```

---

## Response Union

`ReservationSlotQueryResponseSchema` is the discriminated union every `available-slots` endpoint returns.

```json
{
  "oneOf": [
    { "$ref": "#/$defs/TableReservationSlotQueryResponse" },
    { "$ref": "#/$defs/RoomReservationSlotQueryResponse" },
    { "$ref": "#/$defs/RentalReservationSlotQueryResponse" }
  ],
  "discriminator": { "propertyName": "resourceType" }
}
```

---

## Validation Rules

| Rule | Error Message |
|------|---------------|
| Rental request: exactly one of `durationMinutes` and `pricingOptionId` | "Provide exactly one of durationMinutes for hourly pricing or pricingOptionId for fixed pricing" |
| Room request: `nightlyRate` or `discountRuleId` needs `excludeReservationId` | "nightlyRate and discountRuleId price a change of a booked stay, so excludeReservationId is required" |
| Table candidate `endMinuteOfDay` > `startMinuteOfDay` | "endMinuteOfDay must be greater than startMinuteOfDay" |
| Table and rental candidate `endTimeUtcSec` > `startTimeUtcSec` | "endTimeUtcSec must be greater than startTimeUtcSec" |
| Room candidate `checkOutDate` after `checkInDate` | "checkOutDate must be after checkInDate" |
| Rental candidate `returnDate` on or after `pickupDate` | "returnDate must be on or after pickupDate" |
| Rental candidate `pickupTimeOfDay` and `returnTimeOfDay` both present or both absent | "pickupTimeOfDay and returnTimeOfDay must both be present or both absent" |

---

## Implementation Notes

1. Requests never carry `organizationId`; the API adds the caller's organization.
2. Use business-local dates (`YYYY-MM-DD`) in requests to avoid timezone ambiguity; candidates return UTC-second timestamps plus local time-of-day labels.
3. Slot queries quote availability and price only; create the reservation separately.
