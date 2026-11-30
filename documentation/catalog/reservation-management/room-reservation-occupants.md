# Room Reservation Occupants

Room reservation occupants identify the customers staying in a room reservation. The primary occupant must match the reservation's `primaryGuestId`; additional occupants are optional. The API reads the primary guest and party size from the stored reservation, so callers submit only customer IDs and roles.

## Schemas

- `RoomReservationOccupantSchema` is the public response model, with the reservation ID, customer ID, and role.
- `RoomReservationOccupantRole` is either `primary` or `additional`.
- `RoomReservationOccupantInputSchema` accepts a customer ID and optional role; the role defaults to `additional`.
- `ReplaceRoomReservationOccupantsSchema` accepts a complete, non-empty replacement list. It requires one primary occupant and rejects duplicate or blank customer IDs.

Public schemas omit `organizationId` and internal audit fields. Organization scope is derived by the API, which also verifies the referenced customers belong to that organization.

## API Operations

- `GET /room-reservations/:id/occupants`
- `PUT /room-reservations/:id/occupants`
- `GET /room-reservation-occupants/by-customer/:customerId?page=1&pageSize=20&includeDeleted=false`

Replacing occupants replaces the complete list. The number of named occupants cannot exceed the reservation's `personsNumber`.
