# Room Rate Plans and Calendars

Room rate plans describe the commercial terms for room inventory. Rate-plan applicability is assigned through room bindings; date-specific prices and availability are stored in separate calendars.

## Rate Plans

`RoomRatePlanSchema` exposes a public rate plan with `id`, optional `locationId`, `code`, `name`, `currency`, optional meal and cancellation/deposit policies, refundability, `status`, and channel mappings. The legacy `resourceId` field is intentionally excluded; use rate-plan/resource bindings instead.

`CreateRoomRatePlanSchema` omits server-managed IDs and timestamps. `UpdateRoomRatePlanSchema` requires `id` and makes other fields optional without applying create defaults.

## Rate-Plan Resource Bindings

`RoomRatePlanResourceBindingSchema` associates a rate plan with a room resource. A binding can include `locationId`, and requires `ratePlanId` and `resourceId`. `RoomRatePlanResourceBindingInputSchema` is used when replacing a plan's binding list; the plan ID is supplied by the containing API route.

## Rate Calendar

`RoomRateCalendarSchema` stores one nightly rate entry for a `resourceId`, `ratePlanId`, and `stayDate` (`YYYY-MM-DD`). Each entry specifies an uppercase three-letter `currency`, one or more occupancy rates, and optional booking restrictions.

Each occupancy rate requires a positive `occupancy` and non-negative `amountBeforeTax`; `amountAfterTax` is optional. Occupancy values must be unique within an entry. Restrictions cover minimum and maximum stay, advance-booking windows, arrival/departure closures, and stop-sell status. Maximum values cannot be less than their corresponding minimum values.

`ReplaceRoomRateCalendarSchema` accepts a complete list of date entries for a selected plan and date window. `ratePlanId` is supplied by the route, not by each replacement entry.

## Inventory Calendar

`RoomInventoryCalendarSchema` stores one nightly inventory entry for a `resourceId` and `stayDate`. `roomsToSell` is required and non-negative; out-of-service count and oversell limit default to zero, and `isClosed` defaults to false. The replacement schema accepts a complete list of entries for the selected resource and date window.

## Nightly Prices

Nightly prices are what room quotes and bookings charge. They are read and saved per room type and date, separately from the rate plans and calendars above.

| Operation | Route | Schemas |
|-----------|-------|---------|
| Read a location's prices | `GET /reservation-resources/by-location/:locationId/nightly-prices?from=&to=&resourceId=` | `RoomNightRangeQuerySchema`, `RoomNightlyPriceCalendarSchema` |
| Save a room type's prices | `PUT /reservation-resources/:resourceId/nightly-prices` | `SaveRoomNightlyPricesSchema`, `RoomTypeNightlyPricesSchema` |

- A range runs from `from` to `to`, both inclusive (`YYYY-MM-DD`), and covers at most 366 nights.
- Each saved night has a `date` and a `price` (before tax, for the standard number of guests), and optionally `closed` (default false) and `minimumStay` (default 1, at most 365). Dates must be unique and inside the range.
- Saving replaces the whole range. A night left out of `nights` returns to the room's weekday price with no rules.
- A returned night's `source` is `saved`, `weekday`, or `external`. `price` and `source` are null when the room has no price.
- `management` tells who manages the location's prices and which imported rates can be sold. When `externallyManaged` is true the prices are read-only, and saving returns 409 `ROOM_PRICES_EXTERNALLY_MANAGED`. Change the manager through `pricesManagedBy` in the room reservation settings.

## Public Schema Rules

All schemas omit `organizationId` and internal audit fields. Organization scope is derived by the API. Create defaults apply only to create/replacement inputs; update schemas do not fill in omitted fields.
