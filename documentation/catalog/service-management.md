# Service Management System Overview

This document provides a high-level overview of the Service Management system. For detailed schema documentation, see the domain-specific files in the [service-appointment-management](./service-appointment-management/) directory.

## Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Core Schemas](#core-schemas)
4. [Domain Aggregates](#domain-aggregates)
5. [Schema Relationships](#schema-relationships)
6. [External Integrations](#external-integrations)
7. [Best Practices](#best-practices)

---

## Overview

The Service Management system provides a comprehensive solution for managing service-based businesses (salons, spas, consultations, classes, etc.). It supports:

- **Service catalog management** with categories, pricing, and availability
- **Scheduling modes** for flexible appointments, recurring timetables, and one-off events
- **Per-location service configuration** with availability, price, duration and staff overrides, and location-owned timetables
- **Class and appointment check-in** settings per service
- **Service providers (staff)** with skills, schedules, and commission tracking
- **Appointment booking** with calendar integration and multi-channel support
- **Dynamic field configurations** for customizable booking forms
- **Provider time-off management** with recurring and one-time entries
- **Pricing rules** for promotions and conditional discounts
- **Slot availability queries** for real-time booking availability
- **External calendar sync** (Google, Outlook, Calendly, Yandex, custom)

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                      SERVICE MANAGEMENT SYSTEM                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────────┐    ┌──────────────────┐    ┌──────────────┐  │
│  │  ServiceCategory │───▶│ BusinessService  │───▶│ServiceProvider│  │
│  │   (grouping)     │    │   (offering)     │    │ (assignment) │  │
│  └──────────────────┘    └──────────────────┘    └──────────────┘  │
│                                  │                       │          │
│                                  │                       │          │
│                                  ▼                       ▼          │
│                          ┌──────────────────┐    ┌──────────────┐  │
│                          │    Service       │    │ServicePerson │  │
│                          │   Appointment    │    │   (staff)    │  │
│                          └──────────────────┘    └──────────────┘  │
│                                  │                       │          │
│         ┌────────────────────────┼───────────────────────┤          │
│         │                        │                       │          │
│         ▼                        ▼                       ▼          │
│  ┌──────────────┐    ┌──────────────────┐    ┌──────────────────┐  │
│  │ Appointment  │    │  Appointment     │    │  ServiceProvider │  │
│  │ FieldConfig  │    │ AdditionalInfo   │    │    TimeOff       │  │
│  │  (org-level) │    │  (field values)  │    │                  │  │
│  └──────────────┘    └──────────────────┘    └──────────────────┘  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    ServicePricingRule                         │  │
│  │                     (promotions)                              │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  ServiceLocationConfig (BusinessService × BusinessLocation)  │  │
│  │      overrides + location-owned timetable / events           │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Core Schemas

### BusinessServiceConfig

Defines a service offering with pricing, scheduling, and booking rules.

#### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `id` | string | Yes | auto | Unique identifier |
| `name` | string | Yes | - | Service name |
| `description` | string \| null | No | - | Detailed description |
| `imageUrl` | string \| null | No | - | Service image URL |
| `categoryId` | string \| null | No | - | Service category ID |
| `bookingCode` | string \| null | No | - | Short booking code |
| `duration` | number | Yes | 60 | Duration in minutes (max 480) |
| `bufferTime` | number | Yes | 0 | Buffer time between appointments (minutes) |
| `durationSegments` | object \| null | No | - | Segmented duration breakdown |
| `bufferBefore` | number | Yes | 0 | Buffer before appointment (minutes) |
| `bufferAfter` | number | Yes | 0 | Buffer after appointment (minutes) |
| `isBookable` | boolean | Yes | true | Can be booked online |
| `allowsProcessingChairSwap` | boolean \| null | No | - | Allow resource swap during processing |
| `schedulingMode` | enum | Yes | FLEXIBLE_APPOINTMENT | How bookable times are produced (see [ServiceSchedulingMode](#serviceschedulingmode)) |
| `serviceAvailability` | object \| null | No | - | Service-specific availability |
| `maxConcurrentBookings` | number \| null | No | - | Max simultaneous bookings (null = 1) |
| `checkInSettings` | [ServiceCheckInSettings](#servicecheckinsettings) \| null | No | - | When and how its bookings accept check-in; absent uses the defaults |
| `taxRuleIds` | string[] \| null | No | - | Tax rule IDs applicable to this service |
| `price` | number \| null | No | - | Service price in account currency |
| `basePrice` | number | Yes | 0 | Base price in account currency |
| `priceMode` | enum \| null | No | - | Pricing mode |
| `gratuityMode` | enum \| null | No | - | Gratuity policy |
| `isActive` | boolean | Yes | true | Currently available |
| `displayOrder` | number \| null | No | - | Display order in listings |
| `channelMappings` | ServiceChannelMapping[] \| null | No | - | External service ID per business integration |
| `primaryServiceUserAccountId` | string \| null | No | - | Primary responsible user |
| `requiredResources` | string[] | Yes | [] | Required resource IDs |
| `bookingRules` | object \| null | No | - | Booking constraints |
| `depositStrategy` | enum \| null | No | - | Deposit strategy |
| `depositValue` | number \| null | No | - | Deposit amount/percentage |
| `lateCancelFeePercent` | number | Yes | 0 | Late cancellation fee % |
| `noShowFeePercent` | number | Yes | 0 | No-show fee % |
| `ageGroup` | enum | Yes | all | Who the service is for: `all`, `kids`, or `adults`. A label for presenting and filtering; it never blocks a booking |
| `minAge` | number \| null | No | - | Youngest age in years, 0-120; null for no minimum. A label only |
| `maxAge` | number \| null | No | - | Oldest age in years, 0-120; null for no maximum. A label only |
| `requiredDatafieldConfig` | object \| null | No | - | Dynamic field configuration |
| `metadata` | object \| null | No | - | Additional metadata for service-specific extensions and integrations |
| `isPropertyInquiry` | boolean \| null | No | - | Whether the service handles property inquiries. Read-only |
| `draft` | object \| null | No | - | Pending catalog working-draft change: `{ "state": "CREATED" \| "UPDATED" \| "DELETED" }`. Read-only; absent when none |
| `createdAt` | number | No | auto | Creation timestamp |
| `updatedAt` | number | No | auto | Last update timestamp |

**Requests:** `CreateBusinessService` accepts every field except `id`, `createdAt`, `updatedAt`, `isPropertyInquiry`, and `draft`, plus an optional `placement` for display ordering. `UpdateBusinessService` makes all of those optional (with required `id`) and leaves omitted fields unchanged.

#### Example

```json
{
  "id": "svc_haircut",
  "name": "Women's Haircut",
  "description": "Professional haircut with styling",
  "categoryId": "cat_hair",
  "duration": 60,
  "bufferTime": 0,
  "durationSegments": {
    "prep": 5,
    "active": 45,
    "processing": 0,
    "finish": 10,
    "turnover": 5
  },
  "bufferBefore": 0,
  "bufferAfter": 15,
  "isBookable": true,
  "schedulingMode": "FLEXIBLE_APPOINTMENT",
  "checkInSettings": {
    "requireConfirmedBooking": false,
    "opensMinutesBefore": 30,
    "closesMinutesAfterEnd": 0,
    "attendance": "booking_required"
  },
  "taxRuleIds": ["tax_state_sales"],
  "price": null,
  "basePrice": 75.00,
  "priceMode": "FIXED",
  "gratuityMode": "OPTIONAL",
  "isActive": true,
  "displayOrder": 1,
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalServiceId": "sq_item_12345",
      "externalCategoryId": "sq_cat_hair"
    }
  ],
  "requiredResources": [],
  "bookingRules": {
    "onlineEnabled": true,
    "existingOnly": false,
    "requiresConsult": false,
    "maxDaysOut": 30,
    "minNoticeHours": 2,
    "lateCancelHours": 24
  },
  "depositStrategy": "PERCENTAGE",
  "depositValue": 25,
  "lateCancelFeePercent": 50,
  "noShowFeePercent": 100,
  "ageGroup": "adults",
  "minAge": 18,
  "maxAge": null,
  "metadata": null,
  "isPropertyInquiry": null,
  "draft": null,
  "createdAt": 1699900000,
  "updatedAt": 1699900000
}
```

---

### ServiceCategory

Groups related services for organization and display.

#### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `id` | string | Yes | auto | Unique identifier |
| `name` | string | Yes | - | Category name |
| `description` | string \| null | No | - | Category description |
| `imageUrl` | string \| null | No | - | Category image URL |
| `channelMappings` | ServiceCategoryChannelMapping[] \| null | No | - | External category ID per business integration |
| `displayOrder` | number \| null | No | - | Display order in listing |
| `isActive` | boolean | Yes | true | Whether category is active |
| `draft` | object \| null | No | - | Pending catalog working-draft change (`state` only). Read-only |
| `createdAt` | number | No | auto | Creation timestamp |
| `updatedAt` | number | No | auto | Last update timestamp |

**Requests:** `CreateServiceCategory` accepts every field except `id`, `createdAt`, `updatedAt`, and `draft`, plus an optional `placement`. `UpdateServiceCategory` makes those optional (with required `id`).

#### Example

```json
{
  "id": "cat_hair",
  "name": "Hair Services",
  "description": "Cuts, coloring, and styling",
  "imageUrl": "https://cdn.example.com/hair.jpg",
  "channelMappings": null,
  "displayOrder": 1,
  "isActive": true,
  "draft": { "state": "UPDATED" },
  "createdAt": 1699900000,
  "updatedAt": 1699900000
}
```

---

### ServiceDurationSegments

Breaks down service time into distinct phases.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `prep` | number | 0 | Preparation time in minutes |
| `active` | number | 60 | Hands-on active service time |
| `processing` | number | 0 | Processing/wait time |
| `finish` | number | 0 | Finishing time |
| `turnover` | number | 0 | Turnover/reset time |

---

### ServiceAvailability

Configures when a service is available for booking.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `mode` | enum | INHERIT | Availability mode |
| `weeklySchedule` | object | - | Weekly schedule (required when SCHEDULED) |
| `dateRanges` | array | - | Seasonal availability or blackout periods |

---

### ServiceBookingRules

Configures booking constraints and policies.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `onlineEnabled` | boolean | true | Online booking enabled |
| `existingOnly` | boolean | false | Only existing customers can book |
| `requiresConsult` | boolean | false | Consultation required first |
| `maxDaysOut` | number | 30 | Max days in advance |
| `minNoticeHours` | number | 0 | Minimum booking notice (hours) |
| `lateCancelHours` | number | 24 | Late cancellation threshold (hours) |

---

### ServiceAppointmentFieldConfig

Service-level field configuration (embedded in BusinessServiceConfig).

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `inheritedFieldKeys` | string[] | [] | Field keys inherited from org-level |
| `fieldOverrides` | array | [] | Service-specific field overrides |
| `additionalFields` | array | [] | Additional service-specific fields |
| `isActive` | boolean | true | Whether config is active |
| `reuseDetails` | boolean | false | Reuse customer details |

---

### ServiceCheckInSettings

When and how a service's bookings accept check-in (embedded in BusinessServiceConfig as `checkInSettings`). Absent settings use the defaults. The check-in itself is recorded read-only on the appointment (see [ServiceAppointmentCheckIn](./service-appointment-management/service-appointments.md#serviceappointmentcheckin)).

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `requireConfirmedBooking` | boolean | false | Refuse check-in on a booking that is still pending |
| `opensMinutesBefore` | integer (0-1440) | 60 | Check-in opens this many minutes before the start |
| `closesMinutesAfterEnd` | integer (0-1440) | 0 | Check-in closes this many minutes after the end; 0 closes it when the class ends |
| `attendance` | enum | booking_required | `booking_required`: attendees must book first. `open`: checking in creates the booking |

---

### ServiceLocationConfig

Makes an organization-wide service available at one business location and holds that location's overrides. For `RECURRING_TIMETABLE` and `SINGLE_EVENT` services, it also owns the location's timetable or event definitions.

#### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `id` | string | Yes | auto | Unique identifier |
| `serviceId` | string | Yes | - | Business service ID |
| `locationId` | string | Yes | - | Business location ID |
| `isAvailable` | boolean | Yes | true | Whether the service is available at this location |
| `isBookable` | boolean | Yes | true | Whether the service can be booked online at this location |
| `priceOverride` | number \| null | Yes | null | Location-specific price (null = use base price) |
| `durationOverride` | integer \| null | Yes | null | Location-specific duration in minutes (positive) |
| `bufferTimeOverride` | integer \| null | Yes | null | Location-specific buffer time in minutes (non-negative) |
| `assignedStaffIds` | string[] | Yes | [] | Staff IDs who can perform this service at this location |
| `primaryStaffId` | string \| null | Yes | null | Primary staff member for this service at this location |
| `displayOrderOverride` | integer \| null | Yes | null | Location-specific display order |
| `availableFrom` | number \| null | Yes | null | Available from time (Unix timestamp) |
| `availableUntil` | number \| null | Yes | null | Available until time (Unix timestamp) |
| `schedulingConfiguration` | [ServiceSchedulingConfiguration](#serviceschedulingconfiguration) \| null | No | - | Location-owned timetable or event definitions |
| `publishedServiceEvents` | [ServiceEventPublication](#serviceeventpublication)[] | No | - | Dated occurrences exposed in the customer event schedule (max 500, unique `occurrenceKey`; omitted means none). Read-only |
| `draft` | object \| null | No | - | Pending catalog working-draft change (`state` only). Read-only; absent when none |
| `createdAt` | number | No | auto | Creation timestamp |
| `updatedAt` | number | No | auto | Last update timestamp |

**Requests:** `CreateServiceLocationConfig` accepts every field except `id`, `createdAt`, `updatedAt`, `publishedServiceEvents`, and `draft`; omitted defaulted fields take the defaults above. `UpdateServiceLocationConfig` makes those optional (with required `id`) and leaves omitted fields unchanged; send `null` to clear an override.

#### Example

```json
{
  "id": "slc_yoga_downtown",
  "serviceId": "svc_yoga_class",
  "locationId": "loc_downtown",
  "isAvailable": true,
  "isBookable": true,
  "priceOverride": 22.00,
  "durationOverride": null,
  "bufferTimeOverride": 10,
  "assignedStaffIds": ["sp_abc123", "sp_def456"],
  "primaryStaffId": "sp_abc123",
  "displayOrderOverride": null,
  "availableFrom": null,
  "availableUntil": null,
  "schedulingConfiguration": {
    "mode": "RECURRING_TIMETABLE",
    "entries": [
      {
        "id": "entry_tue_evening",
        "startTime": "18:30",
        "durationMinutes": 60,
        "capacity": 12,
        "providerId": "sp_abc123",
        "serviceProviderId": null,
        "daysOfWeek": [2, 4],
        "effectiveFrom": "2026-01-06",
        "effectiveUntil": null
      }
    ],
    "exceptions": [
      { "scheduleEntryId": "entry_tue_evening", "localDate": "2026-12-24", "isCancelled": true }
    ]
  },
  "publishedServiceEvents": [
    {
      "occurrenceKey": "entry_tue_evening:2026-12-01",
      "localDate": "2026-12-01",
      "venue": {
        "name": "Riverside Hall",
        "address": { "street": "12 River Rd", "city": "Austin", "state": "TX", "postalCode": "78701", "country": "US" }
      }
    }
  ],
  "draft": null,
  "createdAt": 1699900000,
  "updatedAt": 1699900000
}
```

#### ServiceSchedulingConfiguration

Discriminated by `mode`. Dates are `YYYY-MM-DD` and times 24-hour `HH:mm`, in the location's local timezone.

| Mode | Fields |
|------|--------|
| `FLEXIBLE_APPOINTMENT` | `mode` only; slots come from provider and business availability |
| `RECURRING_TIMETABLE` | `entries` (at least one recurring entry, unique `id`), `exceptions` (default `[]`; each references an existing entry, at most one per entry and `localDate`) |
| `SINGLE_EVENT` | `events` (at least one single event, unique `id`) |

**Schedule entry fields** (recurring entries and single events):

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Stable schedule entry identifier |
| `startTime` | string | Yes | Local start time (`HH:mm`) |
| `durationMinutes` | integer \| null | No | Entry-specific duration (1-480); null uses the location or service duration |
| `capacity` | integer \| null | No | Entry-specific capacity; null uses the service capacity |
| `providerId` | string \| null | No | ServicePerson assigned to the entry |
| `serviceProviderId` | string \| null | No | Service-provider assignment bound to the entry; requires `providerId` |
| `daysOfWeek` | integer[] | Recurring only | Weekdays, 0 = Sunday to 6 = Saturday; at least one, no duplicates |
| `effectiveFrom` | string \| null | Recurring only, optional | First local date the entry may occur |
| `effectiveUntil` | string \| null | Recurring only, optional | Last local date the entry may occur; on or after `effectiveFrom` |
| `localDate` | string | Single event only | Exact local date of the event |
| `isCancelled` | boolean | Single event only | Whether the event is cancelled (default: false) |

**Schedule exception fields** (recurring timetables):

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `scheduleEntryId` | string | Yes | Entry affected by the exception |
| `localDate` | string | Yes | Local date affected |
| `isCancelled` | boolean | No | Whether the occurrence is cancelled (default: false) |
| `startTimeOverride` | string \| null | No | Replacement local start time; null inherits the entry |
| `durationMinutesOverride` | integer \| null | No | Replacement duration (1-480); null inherits the entry |
| `capacityOverride` | integer \| null | No | Replacement capacity; null inherits the entry |
| `providerId` | string \| null | No | Replacement ServicePerson; omitted inherits the entry |
| `serviceProviderId` | string \| null | No | Replacement service-provider assignment; omitted inherits the entry. The effective value requires an effective `providerId` |

#### ServiceEventPublication

One dated occurrence selected for customer-facing event discovery. Unknown keys are rejected.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `occurrenceKey` | string | Yes | Identity of the published occurrence |
| `localDate` | string | Yes | Local date (`YYYY-MM-DD`) |
| `venue` | [ServiceEventVenue](./service-appointment-management/service-appointments.md#serviceeventvenue) \| null | No | Venue of the event; absent or null when it takes place at the business location |

---

## Enums

### ServicePriceMode

| Value | Description |
|-------|-------------|
| `FIXED` | Fixed price for the service |
| `STARTS_AT` | Starting price, final may vary |
| `VARIABLE` | Variable pricing based on factors |

### ServiceGratuityMode

| Value | Description |
|-------|-------------|
| `NONE` | No gratuity accepted |
| `OPTIONAL` | Gratuity is optional |
| `REQUIRED` | Gratuity is required |

### ServiceAvailabilityMode

| Value | Description |
|-------|-------------|
| `ALWAYS` | Service available whenever the location is open |
| `SCHEDULED` | Service follows custom schedule |
| `INHERIT` | Service inherits business hours |

### ServiceSchedulingMode

| Value | Description |
|-------|-------------|
| `FLEXIBLE_APPOINTMENT` | Appointment slots are generated from provider and business availability (default) |
| `RECURRING_TIMETABLE` | The service publishes repeating weekly occurrences (classes) |
| `SINGLE_EVENT` | The service publishes explicitly dated one-off occurrences |

### ServiceCheckInAttendance

| Value | Description |
|-------|-------------|
| `booking_required` | A booking must exist before check-in (default) |
| `open` | Checking in creates the booking when there is none |

### ServiceDepositStrategy

| Value | Description |
|-------|-------------|
| `NONE` | No deposit required |
| `FIXED` | Fixed deposit amount |
| `PERCENTAGE` | Percentage of service price |

---

## Domain Aggregates

The Service Management system is organized into distinct domain aggregates:

### [Service Providers](./service-appointment-management/service-providers.md)

Staff members who perform services.

| Schema | Description |
|--------|-------------|
| ServicePerson | Staff member profile with skills, schedule, working hours, catalog visibility, and booking settings |
| ServiceProvider | Links services to providers with optional overrides |
| ServiceProviderTimeOff | Time-off entries (recurring or one-time) |

**Key Features:**

- Provider profiles with avatar, description, and skills
- Commission percentage tracking for payroll
- Schedule linking for availability management
- Online/staff bookability controls and catalog visibility
- Location assignment (or available at all locations)
- User account linking for calendar sync
- External staff ID mappings per business integration

---

### [Service Appointments](./service-appointment-management/service-appointments.md)

Booking management and calendar integration.

| Schema | Description |
|--------|-------------|
| ServiceAppointment | Scheduled appointment with customer and provider |
| ServiceSlotQueryRequest | Request for available time slots |
| ServiceSlotQueryResponse | Available slots response |
| ServiceCandidateSlot | Individual available time slot |

**Key Features:**

- Multi-channel booking (web, marketplace, partner)
- Calendar integration (Google, Outlook, Calendly, Yandex, custom)
- Pricing breakdown with deposits and payment status; slot and appointment pricing flag estimates (`isEstimate`)
- Automatic payment link on creation (`paymentLinkRequested`)
- Read-only check-in, event venue, and creation origin
- Provider assignment with slot indexing
- Timetable and single-event occurrence booking (`scheduleEntryId`, `occurrenceKey`)
- External system sync (Calendly, Acuity)
- Cancellation tracking with reasons

---

### [Dynamic Field Configuration](./service-appointment-management/appointment-fields.md)

Customizable booking form fields.

| Schema | Description |
|--------|-------------|
| AppointmentFieldConfig | Organization-level field library |
| AppointmentAdditionalInfo | Captured field values per appointment |

**Key Features:**

- Organization-level field definitions
- Field grouping for form sections
- Customer data reuse across appointments
- Required email/phone enforcement
- Dynamic field types (text, number, boolean, date, select)

---

### [Service Pricing Rules](./service-appointment-management/service-pricing-rules.md)

Conditional pricing and promotions.

| Schema | Description |
|--------|-------------|
| ServicePricingRule | Pricing rule with conditions and discount |
| ServicePricingRuleCondition | Matching criteria for rule application |

**Key Features:**

- Time-based promotions (effective dates in Unix seconds)
- Channel-specific pricing
- Service targeting (all, any, or specific services)
- Stackable vs. exclusive rules
- Priority-based rule ordering (lower values evaluated first)
- Percentage, fixed amount, or override adjustments

---

## Schema Relationships

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           SCHEMA RELATIONSHIPS                               │
└─────────────────────────────────────────────────────────────────────────────┘

         ┌──────────────────┐
         │ ServiceCategory  │
         │   (grouping)     │
         └────────┬─────────┘
                  │ 1:N
                  ▼
         ┌──────────────────┐
         │ BusinessService  │───────────────────────┐
         │   (offering)     │                       │
         └────────┬─────────┘                       │
                  │                                 │
     ┌────────────┼────────────┐                    │
     │            │            │                    │
     ▼            ▼            ▼                    │
┌─────────────┐ ┌─────────────┐ ┌─────────────────┐ │
│ServiceAvail-│ │ServiceDura- │ │ServiceBooking   │ │
│ability      │ │tionSegments │ │Rules            │ │
└─────────────┘ └─────────────┘ └─────────────────┘ │
                                                    │
                  ┌─────────────────────────────────┘
                  │
                  ▼
         ┌──────────────────┐
         │ ServiceProvider  │
         │  (assignment)    │
         └────────┬─────────┘
                  │
     ┌────────────┼────────────┐
     │            │            │
     ▼            ▼            ▼
┌─────────────┐ ┌─────────────┐ ┌─────────────────┐
│ServicePerson│ │ServiceAppt  │ │ServiceProvider  │
│  (staff)    │ │             │ │TimeOff          │
└─────────────┘ └─────────────┘ └─────────────────┘
                      │
         ┌────────────┼────────────┐
         │            │            │
         ▼            ▼            ▼
┌─────────────┐ ┌─────────────────┐ ┌─────────────────┐
│Appointment  │ │AppointmentAddi- │ │ServicePricing   │
│FieldConfig  │ │tionalInfo       │ │Rule             │
└─────────────┘ └─────────────────┘ └─────────────────┘
```

---

## External Integrations

The system supports integration with external calendar and booking platforms:

### Calendar Providers

| Provider | Description |
|----------|-------------|
| `google` | Google Calendar sync for appointments |
| `outlook` | Microsoft Outlook calendar sync |
| `calendly` | Calendly integration for external bookings |
| `yandex` | Yandex Calendar sync |
| `custom` | Custom calendar integration |

### Channel Mappings

Services, categories, providers, field configs, and pricing rules synced with a connected business integration carry one mapping per integration. Every mapping identifies the integration with `businessIntegrationConfigurationId` and `businessIntegrationProvider`, plus the record's ID in that system:

```json
{
  "channelMappings": [
    {
      "businessIntegrationConfigurationId": "bic_square_main",
      "businessIntegrationProvider": "SQUARE",
      "externalServiceId": "sq_item_12345",
      "externalCategoryId": "sq_cat_hair"
    },
    {
      "businessIntegrationConfigurationId": "bic_zoho_bookings",
      "businessIntegrationProvider": "ZOHO_BOOKINGS",
      "externalServiceId": "zb_service_abc"
    }
  ]
}
```

| Schema | External ID field |
|--------|-------------------|
| ServiceChannelMapping | `externalServiceId` (+ optional `externalCategoryId`) |
| ServiceCategoryChannelMapping | `externalCategoryId` |
| ServicePersonChannelMapping | `externalServicePersonId` |
| AppointmentFieldConfigChannelMapping | `externalFieldConfigId` |
| PricingRuleChannelMapping | `externalPricingRuleId` |

---

## Best Practices

### Service Configuration

1. **Organize with categories** - Group related services into categories for better navigation.

2. **Use duration segments** - Break down complex services into prep/active/processing/finish/turnover phases.

3. **Set appropriate buffers** - Use `bufferBefore` and `bufferAfter` to prevent scheduling conflicts.

4. **Configure booking rules** - Set `maxDaysOut`, `minNoticeHours`, and `lateCancelHours` to match business policies.

5. **Use deposit strategies** - Require deposits for high-value or frequently cancelled services.

### Provider Management

6. **Always link user accounts** - Connect ServicePerson to userAccountId for calendar sync and staff login.

7. **Define skills consistently** - Use organization-level skill definitions and assign to providers.

8. **Set explicit schedules** - Link providers to scheduleId for accurate availability calculations.

9. **Use location assignments** - Assign providers to specific locations or leave null for all-location availability.

### Appointments

10. **Capture customer info at booking** - Store customerName and customerEmail for communication.

11. **Use pricing breakdowns** - Store detailed pricing in the `pricing` field for transparency.

12. **Track deposits separately** - Use `depositPaid` field for partial payment tracking; `paymentStatus` is maintained by the platform.

13. **Record cancellation reasons** - Always populate `cancelReason` when cancelling.

14. **Book occurrences from slots** - For timetable and single-event services, pass the slot's `scheduleEntryId` and `occurrenceKey` when creating the appointment.

### Dynamic Fields

15. **Design fields at org level** - Define reusable field configurations that services can inherit.

16. **Enable data reuse** - Set `reuseDetails: true` to pre-populate forms for returning customers.

17. **Group related fields** - Use field groups for logical form sections.

### Pricing Rules

18. **Use effective dates** - Schedule promotions with `effectiveFrom`/`effectiveTo` timestamps (Unix seconds; null = open-ended).

19. **Set appropriate priorities** - Lower `priority` values are evaluated first.

20. **Consider stackability** - Decide if rules should combine or be exclusive.

---

## Quick Reference

### All Enums

| Enum | Values |
|------|--------|
| ServicePriceMode | FIXED, STARTS_AT, VARIABLE |
| ServiceGratuityMode | NONE, OPTIONAL, REQUIRED |
| ServiceAgeGroup | all, kids, adults |
| ServiceAvailabilityMode | ALWAYS, SCHEDULED, INHERIT |
| ServiceSchedulingMode | FLEXIBLE_APPOINTMENT, RECURRING_TIMETABLE, SINGLE_EVENT |
| ServiceDepositStrategy | NONE, FIXED, PERCENTAGE |
| ServiceCheckInAttendance | booking_required, open |
| ServiceAppointmentCheckInMethod | staff, qr_pass, kiosk, self_portal, external |
| CatalogTransactionCreationOrigin | WIIL, EXTERNAL, UNKNOWN |
| AppointmentStatus | pending, confirmed, completed, cancelled, no_show |
| PaymentStatus | not_required, pending, paid, partial, failed, refunded |
| CalendarProvider | google, outlook, calendly, yandex, custom |
| ServiceProviderTimeOffType | recurring, specific |
| ServiceProviderTimeOffStatus | approved, pending, rejected |
| PricingRuleApplyLevel | ITEM, ORDER |
| PricingRuleAdjustmentType | PERCENTAGE, FIXED, OVERRIDE |
| PricingChannel | ALL, DIRECT, ONLINE, PHONE, WALK_IN |
| CatalogItemDraftState | CREATED, UPDATED, DELETED |

### Common Query Patterns

List endpoints are paginated with:
- `page` (integer) - Page number (1-indexed)
- `pageSize` (integer) - Items per page
