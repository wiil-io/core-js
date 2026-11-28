# Property Management System Overview

This document provides comprehensive documentation for the Property Management system, covering property listings, categories, addresses, and inquiries for real estate management.

## Table of Contents

1. [Overview](#overview)
2. [Catalog Draft State](#catalog-draft-state)
3. [PropertyCategory](#propertycategory)
4. [PropertyAddress](#propertyaddress)
5. [Property](#property)
6. [Type-Specific Details](#type-specific-details)
7. [PropertyInquiry](#propertyinquiry)
8. [Query Options](#query-options)
9. [Relationships](#relationships)
10. [Best Practices](#best-practices)

---

## Overview

The Property Management system provides a complete solution for real estate listings. It supports:

- **Property categories** for organizing listings (Luxury Homes, Commercial Offices)
- **Property addresses** with geolocation and verification
- **Properties** with type-specific details for residential, commercial, and land
- **Property inquiries** for lead tracking and viewing management
- **Viewing slots** through the shared `ServiceSlotQueryResponse` (see [Service Appointments](./service-appointment-management/service-appointments.md#serviceslotqueryresponse))

---

## Catalog Draft State

Categories, addresses, and properties belong to the versioned property catalog. When a working draft holds a pending change for an item, responses include its state:

```json
{ "draft": { "state": "UPDATED" } }
```

| `draft.state` | Meaning |
|---------------|---------|
| `CREATED` | The item was created in the draft and is not live until the draft is published |
| `UPDATED` | The item is live; the draft holds pending content |
| `DELETED` | The item is live; publishing the draft deletes it |

`draft` is read-only and absent (or null) when the item has no pending change. It is never accepted in create or update requests.

---

## PropertyCategory

Organizes properties into logical groups for navigation and display.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| name | string | Yes | - | Category name (e.g., Luxury Homes, Commercial Offices) |
| description | string | No | - | Category description |
| propertyType | enum | Yes | - | Type of property (residential, commercial, land) |
| displayOrder | integer | No | - | Display order in listing |
| isDefault | boolean | Yes | false | Whether this is the default category |
| draft | object \| null | No | - | Pending working-draft change (`state` only). Read-only |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

**Requests:** `CreatePropertyCategory` accepts every field except `id`, `createdAt`, `updatedAt`, and `draft`, plus an optional `placement` for display ordering. `UpdatePropertyCategory` makes those optional (with required `id`).

### Example

```json
{
  "id": "cat_luxury_homes",
  "name": "Luxury Homes",
  "description": "Premium residential properties over $1M",
  "propertyType": "residential",
  "displayOrder": 1,
  "isDefault": false,
  "draft": null,
  "createdAt": 1699900000,
  "updatedAt": 1699900000
}
```

---

## PropertyAddress

Standalone address entity for property locations with verification support.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| street | string | Yes | - | Street address |
| unit | string \| null | No | - | Unit or apartment number |
| city | string | Yes | - | City name |
| state | string | Yes | - | State or province |
| postalCode | string \| null | No | - | Postal or ZIP code |
| country | string | Yes | - | Country |
| coordinates | object \| null | No | - | Geographic coordinates (latitude, longitude) |
| neighborhood | string \| null | No | - | Neighborhood or district name |
| district | string \| null | No | - | Administrative district |
| isVerified | boolean | Yes | false | Whether address has been verified |
| verifiedAt | number \| null | No | - | Timestamp when address was verified. Read-only |
| primaryUserAccountId | string \| null | No | - | User account managing the property |
| draft | object \| null | No | - | Pending working-draft change (`state` only). Read-only |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

**Requests:** `CreatePropertyAddress` accepts every field except `id`, `createdAt`, `updatedAt`, `verifiedAt`, and `draft`. `UpdatePropertyAddress` makes those optional (with required `id`).

### Coordinates Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| latitude | number | Yes | Latitude (-90 to 90) |
| longitude | number | Yes | Longitude (-180 to 180) |

### Example

```json
{
  "id": "addr_123",
  "street": "1234 Oceanview Drive",
  "unit": "PH1",
  "city": "Miami",
  "state": "FL",
  "postalCode": "33139",
  "country": "US",
  "coordinates": {
    "latitude": 25.7617,
    "longitude": -80.1918
  },
  "neighborhood": "South Beach",
  "district": "Miami Beach",
  "isVerified": true,
  "verifiedAt": 1699900000,
  "draft": null,
  "createdAt": 1699900000,
  "updatedAt": 1699900000
}
```

---

## Property

Main property listing with pricing, details, and type-specific information.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| categoryId | string | Yes | - | Category this property belongs to |
| category | PropertyCategory | No | - | Populated category (read-only) |
| title | string | Yes | - | Property listing title |
| description | string \| null | No | - | Detailed property description |
| propertyType | enum | Yes | - | Type of property |
| propertySubType | enum | Yes | - | Subtype of property |
| addressId | string | Yes | - | ID of the property address |
| address | PropertyAddress \| null | No | - | Populated address (read-only) |
| listingType | enum | Yes | - | Type of listing (sale, rent, both) |
| listingStatus | enum | Yes | draft | Current listing status |
| salePrice | number \| null | No | - | Sale price |
| salePriceCurrency | string | Yes | USD | Currency for sale price |
| rentalPrice | number \| null | No | - | Rental price |
| rentalPeriod | enum \| null | No | - | Rental period |
| rentalPriceCurrency | string | Yes | USD | Currency for rental price |
| priceNegotiable | boolean | Yes | false | Whether price is negotiable |
| features | object | No | - | Property features |
| condition | enum \| null | No | - | Property condition |
| furnished | boolean | Yes | false | Whether property is furnished |
| images | string[] | Yes | [] | Array of image URLs |
| virtualTourUrl | string \| null | No | - | Virtual tour URL |
| videoUrl | string \| null | No | - | Video tour URL |
| availableFrom | number \| null | No | - | Available from date (timestamp) |
| availableTo | number \| null | No | - | Available until date (for rentals) |
| isActive | boolean | Yes | true | Whether property is active |
| isFeatured | boolean | Yes | false | Whether property is featured |
| isVerified | boolean | Yes | false | Whether property has been verified |
| externalId | string \| null | No | - | External system reference ID |
| mlsNumber | string \| null | No | - | MLS listing number |
| residentialDetails | object \| null | No | - | Residential-specific details |
| commercialDetails | object \| null | No | - | Commercial-specific details |
| landDetails | object \| null | No | - | Land-specific details |
| draft | object \| null | No | - | Pending working-draft change (`state` only). Read-only |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

**Requests:** `CreateProperty` accepts every field except `id`, `createdAt`, `updatedAt`, the populated `category` and `address`, and `draft`. `UpdateProperty` makes those optional (with required `id`) and leaves omitted fields unchanged.

### Property Features Object

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| parkingSpaces | integer \| null | - | Number of parking spaces |
| amenities | string[] | [] | List of amenities (pool, gym, etc.) |
| utilities | string[] | [] | Available utilities (gas, electric, water) |

### Enums

**PropertyType:**

| Value | Description |
|-------|-------------|
| residential | Residential property |
| commercial | Commercial property |
| land | Land/lot |

**PropertySubType:**

| Value | Description |
|-------|-------------|
| house | Single-family home |
| apartment | Apartment unit |
| condo | Condominium |
| townhouse | Townhouse |
| villa | Villa |
| office | Office space |
| retail | Retail space |
| warehouse | Warehouse |
| industrial | Industrial property |
| lot | Building lot |
| farm | Farm/agricultural |
| acreage | Raw acreage |

**ListingType:**

| Value | Description |
|-------|-------------|
| sale | For sale |
| rent | For rent |
| both | For sale or rent |

**ListingStatus:**

| Value | Description |
|-------|-------------|
| draft | Draft listing |
| active | Active listing |
| under_offer | Under offer |
| sold | Sold |
| leased | Leased |
| withdrawn | Withdrawn from the market |

**RentalPeriod:**

| Value | Description |
|-------|-------------|
| daily | Daily rental |
| weekly | Weekly rental |
| monthly | Monthly rental |
| yearly | Yearly rental |

**PropertyCondition:**

| Value | Description |
|-------|-------------|
| new | New construction |
| excellent | Excellent condition |
| good | Good condition |
| fair | Fair condition |
| needs_work | Needs renovation |

### Example

```json
{
  "id": "prop_oceanview_123",
  "categoryId": "cat_luxury_homes",
  "title": "Stunning Oceanfront Penthouse",
  "description": "Breathtaking 3BR penthouse with panoramic ocean views",
  "propertyType": "residential",
  "propertySubType": "condo",
  "addressId": "addr_123",
  "listingType": "sale",
  "listingStatus": "active",
  "salePrice": 2500000,
  "salePriceCurrency": "USD",
  "rentalPriceCurrency": "USD",
  "priceNegotiable": true,
  "features": {
    "parkingSpaces": 2,
    "amenities": ["pool", "gym", "concierge", "valet"],
    "utilities": ["electric", "water", "gas", "internet"]
  },
  "condition": "excellent",
  "furnished": true,
  "images": [
    "https://example.com/img1.jpg",
    "https://example.com/img2.jpg"
  ],
  "virtualTourUrl": "https://example.com/tour",
  "isActive": true,
  "isFeatured": true,
  "isVerified": true,
  "mlsNumber": "MLS123456",
  "residentialDetails": {
    "bedrooms": 3,
    "bathrooms": 3.5,
    "squareFootage": 3200,
    "lotSizeUnit": "sqft",
    "yearBuilt": 2020,
    "floors": 1,
    "hasPool": false,
    "hasFireplace": true
  },
  "draft": { "state": "UPDATED" },
  "createdAt": 1699900000,
  "updatedAt": 1699950000
}
```

---

## Type-Specific Details

### ResidentialDetails

For houses, apartments, condos, townhouses, villas.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| bedrooms | integer | Yes | - | Number of bedrooms |
| bathrooms | number | Yes | - | Number of bathrooms |
| halfBaths | integer | No | - | Number of half bathrooms |
| squareFootage | number | Yes | - | Total square footage |
| lotSize | number | No | - | Lot size |
| lotSizeUnit | enum | Yes | sqft | Unit for lot size (sqft, acres, sqm, hectares) |
| yearBuilt | integer | No | - | Year the property was built (1800-2100) |
| floors | integer | No | - | Number of floors |
| basementType | enum | No | - | Basement type (none, unfinished, partial, finished) |
| atticFinished | boolean | No | - | Whether attic is finished |
| heatingType | string | No | - | Heating system type |
| coolingType | string | No | - | Cooling system type |
| roofType | string | No | - | Roof material |
| exteriorMaterial | string | No | - | Exterior material |
| garageSpaces | integer | No | - | Number of garage spaces |
| hasPool | boolean | Yes | false | Whether property has a pool |
| hasFireplace | boolean | Yes | false | Whether property has a fireplace |

### CommercialDetails

For office, retail, warehouse, industrial.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| squareFootage | number | Yes | - | Total square footage |
| usableSquareFootage | number | No | - | Usable square footage |
| floors | integer | No | - | Number of floors |
| ceilingHeight | number | No | - | Ceiling height in feet |
| loadingDocks | integer | No | - | Number of loading docks |
| driveInDoors | integer | No | - | Number of drive-in doors |
| freightElevator | boolean | Yes | false | Has freight elevator |
| passengerElevator | boolean | Yes | false | Has passenger elevator |
| zoningType | string | Yes | - | Zoning classification |
| yearBuilt | integer | No | - | Year the property was built |
| previousUse | string | No | - | Previous use of the property |
| buildOutStatus | enum | No | - | Build-out status (shell, partial, turnkey) |
| hvacType | string | No | - | HVAC system type |
| powerCapacity | string | No | - | Electrical power capacity |
| sprinklerSystem | boolean | Yes | false | Has sprinkler system |

### LandDetails

For lots, farms, acreage.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| lotSize | number | Yes | - | Lot size |
| lotSizeUnit | enum | Yes | acres | Unit for lot size (sqft, acres, sqm, hectares) |
| zoning | string | Yes | - | Zoning classification |
| topography | enum | No | - | Land topography (flat, sloped, hilly, mixed) |
| roadFrontage | number | No | - | Road frontage in feet |
| roadAccess | enum | No | - | Road access type (paved, gravel, dirt, none) |
| utilitiesAvailable | string[] | Yes | [] | Available utilities |
| waterSource | enum | No | - | Water source (municipal, well, none, unknown) |
| sewerType | enum | No | - | Sewer type (municipal, septic, none, unknown) |
| soilType | string | No | - | Soil type or classification |
| floodZone | boolean | Yes | false | In a flood zone |
| floodZoneDesignation | string | No | - | FEMA flood zone designation |
| easements | string | No | - | Easements description |
| surveyAvailable | boolean | Yes | false | Survey is available |
| mineralRights | enum | No | - | Mineral rights status (included, excluded, partial, unknown) |
| timberValue | number | No | - | Estimated timber value |

Optional detail fields accept `null`.

---

## PropertyInquiry

Tracks customer inquiries about properties with viewing and follow-up management.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| propertyId | string | Yes | - | ID of the property being inquired about |
| customerId | string \| null | No | - | ID of existing contact in system |
| customer | Customer \| null | No | - | Populated contact details of the inquirer (read-only; see [Customer](./customer-management.md#customer)) |
| inquiryType | enum | Yes | - | Type of inquiry |
| message | string \| null | No | - | Inquiry message from the contact |
| source | string | Yes | direct | Source of the inquiry |
| status | enum | Yes | new | Current status of the inquiry |
| preferredViewingDate | number \| null | No | - | Contact's preferred viewing date (timestamp) |
| preferredViewingTime | string \| null | No | - | Contact's preferred viewing time |
| scheduledViewingDate | number \| null | No | - | Scheduled viewing date (Unix **seconds**) |
| viewingCompleted | boolean | Yes | false | Whether viewing has been completed |
| viewingNotes | string \| null | No | - | Notes from the viewing |
| followUpDate | number \| null | No | - | Next follow-up date (Unix **seconds**) |
| followUpNotes | string \| null | No | - | Notes for follow-up |
| assignedAgentId | string \| null | No | - | ID of the assigned agent |
| convertedToTransaction | boolean | Yes | false | Whether inquiry converted to transaction |
| transactionId | string \| null | No | - | ID of resulting transaction |
| transactionType | enum \| null | No | - | Type of transaction (purchase, lease) |
| interestedInBuying | boolean | Yes | false | Interested in buying |
| interestedInRenting | boolean | Yes | false | Interested in renting |
| budgetMin | number \| null | No | - | Minimum budget |
| budgetMax | number \| null | No | - | Maximum budget |
| notes | string \| null | No | - | Internal notes |
| appointmentRecordId | string \| null | No | - | Linked appointment record ID |
| cancelReason | string \| null | No | - | Reason for cancellation |
| serviceConversationConfigId | string \| null | No | - | Service conversation config ID |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last update timestamp |

**Requests:**

- `CreatePropertyInquiry` accepts every field except `id`, `createdAt`, `updatedAt`, and the populated `customer`; link the inquirer with `customerId`.
- `UpdatePropertyInquiry` makes those optional (with required `id`) and leaves omitted fields unchanged.
- `UpdatePropertyInquiryStatus` is a quick status update: required `id` and `status`, plus optional `scheduledViewingDate` (Unix seconds), `viewingCompleted`, `viewingNotes`, `followUpDate` (Unix seconds), and `followUpNotes`.

### Inquiry Enums

**PropertyInquiryType:**

| Value | Description |
|-------|-------------|
| offer | Offer inquiry |
| general | General inquiry |

**PropertyInquiryStatus:**

| Value | Description |
|-------|-------------|
| new | New inquiry |
| contacted | Customer contacted |
| viewing_scheduled | Viewing scheduled |
| follow_up | Follow-up pending |
| converted | Converted to transaction |
| closed | Closed/no conversion |

### Example

```json
{
  "id": "inq_abc123",
  "propertyId": "prop_oceanview_123",
  "customerId": "cust_jane_smith",
  "customer": null,
  "inquiryType": "general",
  "message": "I'd like to schedule a viewing this weekend",
  "source": "website",
  "status": "viewing_scheduled",
  "preferredViewingDate": 1700000000,
  "preferredViewingTime": "10:00 AM",
  "scheduledViewingDate": 1700050000,
  "viewingCompleted": false,
  "followUpDate": null,
  "assignedAgentId": "agent_john",
  "convertedToTransaction": false,
  "interestedInBuying": true,
  "interestedInRenting": false,
  "budgetMin": 2000000,
  "budgetMax": 3000000,
  "createdAt": 1699900000,
  "updatedAt": 1699950000
}
```

---

## Query Options

### PropertyInquiryFilters

| Field | Type | Description |
|-------|------|-------------|
| search | string | Text search across message/notes |
| propertyId | string | Filter by property ID |
| customerId | string | Filter by customer ID |
| status | array | Filter by status(es) |
| inquiryType | enum | Filter by inquiry type |
| assignedAgentId | string | Filter by assigned agent |
| source | string | Filter by source |
| convertedToTransaction | boolean | Filter by conversion status |
| interestedInBuying | boolean | Filter by buying interest |
| interestedInRenting | boolean | Filter by renting interest |
| viewingCompleted | boolean | Filter by viewing completed status |
| dateRange | object | Filter by createdAt range ({ start, end }, Unix milliseconds) |
| followUpDateRange | object | Filter by follow-up date range ({ start, end }, Unix seconds) |

**Pagination:** list endpoints accept

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| page | integer | Yes | Page number (1-indexed) |
| pageSize | integer | Yes | Items per page |

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────────┐
│                   PROPERTY MANAGEMENT STRUCTURE                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ┌──────────────────┐                                              │
│   │ PropertyCategory │                                              │
│   │  (organization)  │                                              │
│   └────────┬─────────┘                                              │
│            │                                                         │
│            │ 1:N                                                     │
│            ▼                                                         │
│   ┌──────────────────┐         ┌──────────────────┐                 │
│   │    Property      │────────▶│ PropertyAddress  │                 │
│   │                  │   N:1   │                  │                 │
│   │  - title         │         │  - street        │                 │
│   │  - propertyType  │         │  - city          │                 │
│   │  - listingType   │         │  - coordinates   │                 │
│   │  - salePrice     │         │  - isVerified    │                 │
│   │  - rentalPrice   │         └──────────────────┘                 │
│   │  - *Details      │                                              │
│   └────────┬─────────┘                                              │
│            │                                                         │
│            │ 1:N                                                     │
│            ▼                                                         │
│   ┌──────────────────┐         ┌──────────────────┐                 │
│   │ PropertyInquiry  │────────▶│    Customer      │                 │
│   │                  │   N:1   │   (optional)     │                 │
│   │  - inquiryType   │         └──────────────────┘                 │
│   │  - status        │                                              │
│   │  - viewing info  │                                              │
│   │  - follow-up     │                                              │
│   └──────────────────┘                                              │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Relationships

| From | To | Relationship | Description |
|------|----|--------------|-------------|
| Property | PropertyCategory | N:1 | Properties belong to a category |
| Property | PropertyAddress | N:1 | Properties have an address |
| PropertyInquiry | Property | N:1 | Inquiries reference a property |
| PropertyInquiry | Customer | N:1 | Inquiries may link to a customer |

---

## Best Practices

### Property Listings

1. **Use appropriate property types** - Select the correct propertyType and propertySubType for accurate filtering.

2. **Populate type-specific details** - Include residentialDetails, commercialDetails, or landDetails based on propertyType.

3. **Verify addresses** - Set isVerified on PropertyAddress after confirming accuracy.

4. **Include coordinates** - Add latitude/longitude for map displays and radius searches.

5. **Set listing status correctly** - Keep listingStatus updated through the sales/rental cycle.

6. **Check draft state** - An item with `draft.state` `CREATED` is not live until its catalog draft is published.

### Media and Presentation

7. **Multiple images** - Include multiple high-quality images for each listing.

8. **Virtual tours** - Add virtualTourUrl when available for enhanced engagement.

9. **Featured listings** - Use isFeatured to highlight premium properties.

### Inquiry Management

10. **Track inquiry source** - Populate source to understand lead channels.

11. **Assign agents promptly** - Set assignedAgentId for quick follow-up.

12. **Schedule viewings** - Update scheduledViewingDate (Unix seconds) and preferredViewingTime for viewing requests.

13. **Track conversions** - Set convertedToTransaction and transactionId when inquiries result in sales/leases.

### Data Quality

14. **Use MLS numbers** - Populate mlsNumber for MLS-listed properties.

15. **Track availability** - Set availableFrom/availableTo for rental properties.

16. **Budget tracking** - Capture budgetMin/budgetMax on inquiries for qualification.

---

## Quick Reference

### Enums

| Enum | Values |
|------|--------|
| PropertyType | residential, commercial, land |
| PropertySubType | house, apartment, condo, townhouse, villa, office, retail, warehouse, industrial, lot, farm, acreage |
| ListingType | sale, rent, both |
| ListingStatus | draft, active, under_offer, sold, leased, withdrawn |
| RentalPeriod | daily, weekly, monthly, yearly |
| PropertyCondition | new, excellent, good, fair, needs_work |
| PropertyInquiryType | offer, general |
| PropertyInquiryStatus | new, contacted, viewing_scheduled, follow_up, converted, closed |
| CatalogItemDraftState | CREATED, UPDATED, DELETED |
