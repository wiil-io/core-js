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

## Public Schema Rules

All schemas omit `organizationId` and internal audit fields. Organization scope is derived by the API. Create defaults apply only to create/replacement inputs; update schemas do not fill in omitted fields.
