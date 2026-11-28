# Service Appointments Domain

This document details the appointment booking and slot availability schemas.

## Table of Contents

1. [ServiceAppointment](#serviceappointment)
2. [AppointmentPricing](#appointmentpricing)
3. [ServiceAppointmentCheckIn](#serviceappointmentcheckin)
4. [ServiceEventVenue](#serviceeventvenue)
5. [Create and Update Requests](#create-and-update-requests)
6. [Slot Query Schemas](#slot-query-schemas)
7. [Query Options](#query-options)

---

## ServiceAppointment

Represents a scheduled appointment for a service.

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
    "businessServiceId": { "type": "string" },
    "locationId": { "type": ["string", "null"] },
    "eventVenue": { "$ref": "#/$defs/ServiceEventVenue", "readOnly": true },
    "channelId": { "type": ["string", "null"] },
    "customerId": { "type": "string" },
    "customerMembershipId": { "type": ["string", "null"], "format": "uuid" },
    "customerName": { "type": "string" },
    "customerEmail": { "type": "string", "format": "email" },
    "startTime": { "type": "number" },
    "endTime": { "type": "number" },
    "duration": { "type": "integer", "exclusiveMinimum": 0, "default": 30 },
    "totalPrice": { "type": "number", "minimum": 0, "default": 0 },
    "pricing": { "$ref": "#/$defs/AppointmentPricing" },
    "depositPaid": { "type": "number", "minimum": 0, "default": 0 },
    "paymentStatus": {
      "type": "string",
      "enum": ["not_required", "pending", "paid", "partial", "failed", "refunded"],
      "default": "pending",
      "readOnly": true
    },
    "status": {
      "type": "string",
      "enum": ["pending", "confirmed", "cancelled", "completed", "no_show"],
      "default": "pending"
    },
    "providerId": { "type": ["string", "null"] },
    "serviceProviderId": { "type": ["string", "null"] },
    "slotIndex": { "type": ["integer", "null"], "minimum": 0 },
    "scheduleEntryId": { "type": ["string", "null"] },
    "occurrenceKey": { "type": ["string", "null"] },
    "assignedUserAccountId": { "type": ["string", "null"] },
    "calendarId": { "type": ["string", "null"] },
    "calendarEventId": { "type": ["string", "null"] },
    "calendarProvider": {
      "type": ["string", "null"],
      "enum": ["google", "outlook", "calendly", "yandex", "custom", null]
    },
    "cancelReason": { "type": ["string", "null"] },
    "serviceConversationConfigId": { "type": ["string", "null"] },
    "externalRef": {
      "type": ["object", "null"],
      "properties": {
        "businessIntegrationConfigurationId": { "type": "string" },
        "businessIntegrationProvider": { "type": "string" },
        "externalId": { "type": "string" },
        "url": { "type": ["string", "null"], "format": "uri" },
        "syncedAt": { "type": ["number", "null"] }
      },
      "required": ["businessIntegrationConfigurationId", "businessIntegrationProvider", "externalId"]
    },
    "metadata": { "type": ["object", "null"], "additionalProperties": true },
    "checkIn": {
      "oneOf": [{ "$ref": "#/$defs/ServiceAppointmentCheckIn" }, { "type": "null" }],
      "readOnly": true
    }
  },
  "required": ["id", "businessServiceId", "customerId", "startTime", "paymentLinkRequested", "depositPaid", "paymentStatus", "status"]
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique identifier |
| `creationOrigin` | enum | No | Where the appointment was created: `WIIL`, `EXTERNAL`, or `UNKNOWN`. Read-only: set by the platform |
| `paymentLinkRequested` | boolean | Yes | Send the customer a payment link automatically when the appointment is created (default: `false`). Accepted on create only |
| `businessServiceId` | string | Yes | ID of the service being booked |
| `locationId` | string \| null | No | Business location ID |
| `eventVenue` | [ServiceEventVenue](#serviceeventvenue) | No | Current published venue of the booked event, resolved by the server. Read-only |
| `channelId` | string \| null | No | Booking channel (web, marketplace, partner) |
| `customerId` | string | Yes | Customer ID |
| `customerMembershipId` | string (uuid) \| null | No | Customer membership selected to cover this appointment |
| `customerName` | string | No | Customer's full name |
| `customerEmail` | string (email) | No | Customer's email address |
| `startTime` | number | Yes | Start time (Unix timestamp) |
| `endTime` | number | No | End time (Unix timestamp) |
| `duration` | number | No | Duration in minutes (default: 30) |
| `totalPrice` | number | No | Total price for the service (default: 0) |
| `pricing` | [AppointmentPricing](#appointmentpricing) | No | Detailed pricing breakdown |
| `depositPaid` | number | Yes | Deposit amount paid (default: 0) |
| `paymentStatus` | enum | Yes | Payment state of the appointment charge (default: `pending`). Read-only: managed by the platform |
| `status` | enum | Yes | Current status (default: `pending`) |
| `providerId` | string \| null | No | Assigned ServicePerson ID, or the organization ID for a flexible solo-business appointment |
| `serviceProviderId` | string \| null | No | ServiceProvider assignment ID (for overrides) |
| `slotIndex` | number \| null | No | Slot index for concurrent bookings (0-based) |
| `scheduleEntryId` | string \| null | No | Timetable or single-event entry booked (from the slot's `scheduleEntryId`) |
| `occurrenceKey` | string \| null | No | Identity of the exact scheduled occurrence (from the slot's `occurrenceKey`) |
| `metadata` | object \| null | No | Additional metadata for appointment-specific extensions and integrations |
| `checkIn` | [ServiceAppointmentCheckIn](#serviceappointmentcheckin) \| null | No | The attendee's check-in; null until checked in. Read-only: set only through check-in |
| `createdAt` | number | No | Creation timestamp |
| `updatedAt` | number | No | Last update timestamp |

### Calendar Integration Fields

| Field | Type | Description |
|-------|------|-------------|
| `assignedUserAccountId` | string \| null | User account managing the appointment |
| `calendarId` | string \| null | Calendar ID where appointment is stored |
| `calendarEventId` | string \| null | External calendar event ID |
| `calendarProvider` | enum \| null | Calendar provider (`google`, `outlook`, `calendly`, `yandex`, `custom`) |
| `cancelReason` | string \| null | Reason for cancellation |
| `serviceConversationConfigId` | string \| null | Conversation config ID |
| `externalRef` | ExternalRef \| null | External system reference (integration identity, `externalId`, `url`, `syncedAt`) |

### AppointmentStatus Enum

```json
["pending", "confirmed", "cancelled", "completed", "no_show"]
```

### PaymentStatus Enum

```json
["not_required", "pending", "paid", "partial", "failed", "refunded"]
```

### CalendarProvider Enum

```json
["google", "outlook", "calendly", "yandex", "custom"]
```

### Example

```json
{
  "id": "apt_12345",
  "creationOrigin": "WIIL",
  "paymentLinkRequested": false,
  "businessServiceId": "svc_haircut",
  "locationId": "loc_downtown",
  "channelId": "web",
  "customerId": "cust_jane",
  "customerMembershipId": null,
  "customerName": "Jane Doe",
  "customerEmail": "jane@example.com",
  "startTime": 1699963200,
  "endTime": 1699966800,
  "duration": 60,
  "totalPrice": 81.00,
  "pricing": {
    "subtotal": 75.00,
    "appliedPricingRules": [],
    "totalPricingAdjustmentAmount": 0,
    "appliedDiscounts": [],
    "totalDiscountAmount": 0,
    "appliedTaxes": [],
    "totalTaxAmount": 6.00,
    "tax": 6.00,
    "tip": 0,
    "shippingAmount": 0,
    "discount": 0,
    "total": 81.00,
    "currency": "USD",
    "isEstimate": false
  },
  "depositPaid": 20.00,
  "paymentStatus": "partial",
  "status": "confirmed",
  "providerId": "sp_abc123",
  "serviceProviderId": "svp_xyz789",
  "slotIndex": null,
  "scheduleEntryId": null,
  "occurrenceKey": null,
  "assignedUserAccountId": "user_jane",
  "calendarId": "cal_primary",
  "calendarEventId": "evt_google_123",
  "calendarProvider": "google",
  "cancelReason": null,
  "externalRef": {
    "businessIntegrationConfigurationId": "bic_square_main",
    "businessIntegrationProvider": "SQUARE",
    "externalId": "sq_booking_789",
    "url": null,
    "syncedAt": 1699900500
  },
  "metadata": null,
  "checkIn": {
    "checkedInAt": 1699962900000,
    "checkedInBy": "user_front_desk",
    "method": "staff",
    "accessEventId": null
  },
  "createdAt": 1699900000,
  "updatedAt": 1699900000
}
```

---

## AppointmentPricing

The [OrderPricing](../product-order-management/product-orders.md#pricing-object-orderpricing) breakdown (subtotals, applied pricing rules, discounts and taxes, tip, total, currency) plus one appointment-specific field.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `isEstimate` | boolean | No | Server-owned estimate flag. Non-fixed service prices stay estimates until confirmed; an estimate cannot be collected as payment |

---

## ServiceAppointmentCheckIn

The attendee's arrival at the booked class or appointment. Read-only: recorded by the platform through check-in.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `checkedInAt` | integer | Yes | When the attendee checked in (Unix **milliseconds**) |
| `checkedInBy` | string | Yes | Staff user account, or the member's actor for a pass scan |
| `method` | enum | Yes | How the attendee was checked in (see below) |
| `accessEventId` | string \| null | Yes | Membership access event of the scan that checked them in; null otherwise |

### ServiceAppointmentCheckInMethod Enum

| Value | Description |
|-------|-------------|
| `staff` | Staff checked the attendee in, for example from the class roster |
| `qr_pass` | The member's QR access pass was scanned at the class |
| `kiosk` | The attendee, or their guardian, found their name on the location's check-in kiosk |
| `self_portal` | The member checked in from the customer portal, at the location |
| `external` | Attendance recorded by the appointment's linked external provider |

When and how a service accepts check-in is set by its `checkInSettings` (see [ServiceCheckInSettings](../service-management.md#servicecheckinsettings)).

---

## ServiceEventVenue

Where a dated service event takes place, when that is not the business location. Unknown keys are rejected.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | Venue name (trimmed, 1-200 characters) |
| `address` | BusinessAddress | Yes | Venue address (`street`, `street2`, `city`, `state`, `postalCode`, `country` as ISO 3166-1 alpha-2) |

```json
{
  "name": "Riverside Hall",
  "address": {
    "street": "12 River Rd",
    "city": "Austin",
    "state": "TX",
    "postalCode": "78701",
    "country": "US"
  }
}
```

---

## Create and Update Requests

### CreateServiceAppointment

All `ServiceAppointment` fields except `id`, `createdAt`, `updatedAt`, the platform-managed `creationOrigin`, `eventVenue`, `paymentStatus` and `checkIn`, and `cancelReason` (set when cancelling). Required: `businessServiceId`, `customerId`, `startTime`.

When booking a timetable or single-event occurrence, pass the slot's `scheduleEntryId` and `occurrenceKey`. Set `paymentLinkRequested: true` to have the customer sent a payment link when the appointment is created.

```json
{
  "businessServiceId": "svc_yoga_class",
  "customerId": "cust_john",
  "startTime": 1699963200,
  "duration": 60,
  "providerId": "sp_abc123",
  "scheduleEntryId": "entry_tue_evening",
  "occurrenceKey": "entry_tue_evening:2023-11-14",
  "paymentLinkRequested": true
}
```

### UpdateServiceAppointment

All create fields except `paymentLinkRequested` (create only) are optional, plus required `id` and optional `cancelReason`. Omitted fields are left unchanged; no defaults are applied.

```json
{
  "id": "apt_12345",
  "status": "cancelled",
  "cancelReason": "Client request"
}
```

---

## Slot Query Schemas

### ServiceSlotQueryRequest

Request for available appointment slots. Duration, buffers, capacity, and price are resolved by the platform from the service, location, and provider configuration.

```json
{
  "type": "object",
  "properties": {
    "serviceId": { "type": "string" },
    "localDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "timezone": { "type": ["string", "null"], "minLength": 1 },
    "locationId": { "type": ["string", "null"] },
    "providerId": { "type": ["string", "null"] },
    "serviceProviderId": { "type": ["string", "null"] },
    "maxResults": { "type": "integer", "exclusiveMinimum": 0, "maximum": 1000, "default": 10 }
  },
  "required": ["serviceId", "localDate"]
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `serviceId` | string | Yes | Service to query slots for |
| `localDate` | string | Yes | Date in YYYY-MM-DD format |
| `timezone` | string \| null | No | Business timezone for local-date conversion; omitted uses the location or business timezone |
| `locationId` | string \| null | No | Optional location filter |
| `providerId` | string \| null | No | Optional ServicePerson filter |
| `serviceProviderId` | string \| null | No | Optional service-provider assignment used for price/duration overrides |
| `maxResults` | number | No | Max slots to return (default: 10, max: 1000) |

### ServiceCandidateSlot

Individual available time slot. Minute-of-day values are relative to the requested local date: a slot that runs past midnight carries a 1440-minute offset for the next day (for example, 11:30 PM to 1:00 AM is `1410` to `1500`).

```json
{
  "$id": "#/$defs/ServiceCandidateSlot",
  "type": "object",
  "properties": {
    "scheduleEntryId": { "type": ["string", "null"] },
    "occurrenceKey": { "type": ["string", "null"] },
    "capacity": { "type": ["integer", "null"], "exclusiveMinimum": 0 },
    "providerId": { "type": ["string", "null"] },
    "serviceProviderId": { "type": ["string", "null"] },
    "assignedUserAccountId": { "type": ["string", "null"] },
    "locationId": { "type": ["string", "null"] },
    "startTimeOfDay": { "type": "string", "pattern": "^(0?[1-9]|1[0-2]):[0-5]\\d\\s?(AM|PM)$" },
    "startMinuteOfDay": { "type": "integer", "minimum": 0, "maximum": 2879 },
    "endMinuteOfDay": { "type": "integer", "minimum": 1, "maximum": 2880 },
    "startTimeUtcSec": { "type": "number" },
    "endTimeUtcSec": { "type": "number" },
    "durationMinutes": { "type": "integer", "exclusiveMinimum": 0 },
    "priceQuote": { "type": ["number", "null"], "minimum": 0 },
    "pricing": { "$ref": "#/$defs/AppointmentPricing" }
  },
  "required": ["startTimeOfDay", "startMinuteOfDay", "endMinuteOfDay", "startTimeUtcSec", "endTimeUtcSec", "durationMinutes"]
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `scheduleEntryId` | string \| null | No | Timetable or single-event entry represented by this slot |
| `occurrenceKey` | string \| null | No | Identity of this exact scheduled occurrence |
| `capacity` | number \| null | No | Maximum bookings for this exact occurrence |
| `providerId` | string \| null | No | ServicePerson bound to this slot, or the organization ID for a flexible solo-business slot |
| `serviceProviderId` | string \| null | No | ServiceProvider assignment ID |
| `assignedUserAccountId` | string \| null | No | User account used for external calendar operations |
| `locationId` | string \| null | No | Resolved business location when location scope was supplied |
| `startTimeOfDay` | string | Yes | Local time in "h:mm AM/PM" format |
| `startMinuteOfDay` | number | Yes | Minutes from the requested date's midnight (0-2879) |
| `endMinuteOfDay` | number | Yes | Minutes from the requested date's midnight (1-2880) |
| `startTimeUtcSec` | number | Yes | Start time as UTC timestamp (seconds) |
| `endTimeUtcSec` | number | Yes | End time as UTC timestamp (seconds) |
| `durationMinutes` | number | Yes | Effective appointment duration in minutes |
| `priceQuote` | number \| null | No | Effective appointment total including configured SERVICE tax, before customer-specific membership benefits |
| `pricing` | [AppointmentPricing](#appointmentpricing) | No | Server-calculated appointment price and SERVICE tax breakdown; non-fixed prices remain estimates (`isEstimate: true`) |

### ServiceSlotQueryResponse

Response containing available slots. The same schema is returned by the property `viewing-slots` endpoint.

```json
{
  "type": "object",
  "properties": {
    "localDate": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "timezone": { "type": "string", "minLength": 1 },
    "generatedAt": { "type": "integer", "exclusiveMinimum": 0 },
    "availabilityId": { "type": "string" },
    "slots": {
      "type": "array",
      "items": { "$ref": "#/$defs/ServiceCandidateSlot" }
    }
  },
  "required": ["localDate", "timezone", "generatedAt", "availabilityId", "slots"]
}
```

| Field | Type | Description |
|-------|------|-------------|
| `localDate` | string | The queried local date |
| `timezone` | string | Timezone identifier used for slot times |
| `generatedAt` | number | Generation timestamp in UTC **seconds** |
| `availabilityId` | string | Correlation ID for this availability result |
| `slots` | ServiceCandidateSlot[] | Available candidate slots |

**Example Response:**

```json
{
  "localDate": "2024-01-15",
  "timezone": "America/New_York",
  "generatedAt": 1705330800,
  "availabilityId": "avail_7f3a9c",
  "slots": [
    {
      "providerId": "sp_abc123",
      "serviceProviderId": "svp_xyz789",
      "startTimeOfDay": "9:00 AM",
      "startMinuteOfDay": 540,
      "endMinuteOfDay": 600,
      "startTimeUtcSec": 1705327200,
      "endTimeUtcSec": 1705330800,
      "durationMinutes": 60,
      "priceQuote": 81,
      "pricing": {
        "subtotal": 75,
        "appliedPricingRules": [],
        "totalPricingAdjustmentAmount": 0,
        "appliedDiscounts": [],
        "totalDiscountAmount": 0,
        "appliedTaxes": [],
        "totalTaxAmount": 6,
        "tax": 6,
        "tip": 0,
        "shippingAmount": 0,
        "discount": 0,
        "total": 81,
        "currency": "USD",
        "isEstimate": false
      }
    },
    {
      "scheduleEntryId": "entry_mon_late",
      "occurrenceKey": "entry_mon_late:2024-01-15",
      "capacity": 12,
      "providerId": null,
      "startTimeOfDay": "11:30 PM",
      "startMinuteOfDay": 1410,
      "endMinuteOfDay": 1500,
      "startTimeUtcSec": 1705379400,
      "endTimeUtcSec": 1705383000,
      "durationMinutes": 60,
      "priceQuote": null
    }
  ]
}
```

---

## Query Options

### ServiceAppointmentFilters

```json
{
  "type": "object",
  "properties": {
    "search": { "type": "string" },
    "locationId": { "type": "string" },
    "channelId": { "type": "string" },
    "status": {
      "type": "array",
      "items": { "type": "string", "enum": ["pending", "confirmed", "cancelled", "completed", "no_show"] }
    },
    "businessServiceId": { "type": "string" },
    "customerId": { "type": "string" },
    "assignedUserAccountId": { "type": "string" },
    "calendarProvider": {
      "type": "array",
      "items": { "type": "string", "enum": ["google", "outlook", "calendly", "yandex", "custom"] }
    },
    "externalSource": { "type": "string" },
    "dateRange": {
      "type": "object",
      "properties": {
        "start": { "type": "number" },
        "end": { "type": "number" }
      }
    }
  }
}
```
