# Room Reservation Groups

Room reservation groups connect multiple room reservations to one booking group. A group can store a location, primary contact, source, notes, external reference, and metadata. Members link the group to reservation IDs.

## Schemas

- `RoomReservationGroupSchema` is the public group model.
- `CreateRoomReservationGroupSchema` omits server-managed IDs and timestamps.
- `UpdateRoomReservationGroupSchema` requires `id` and does not apply create defaults.
- `RoomReservationGroupMemberSchema` represents a single group-to-reservation link.
- `ReplaceRoomReservationGroupMembersSchema` accepts a complete reservation-ID list and rejects blank or duplicate IDs.

The public models omit `organizationId` and internal audit fields. The API derives organization scope from the caller's API key.

## API Operations

The group API supports create, get-by-ID, and partial update operations. Members can be listed or replaced as a complete list:

- `POST /room-reservation-groups`
- `GET /room-reservation-groups/:id`
- `PATCH /room-reservation-groups/:id`
- `GET /room-reservation-groups/:id/members`
- `PUT /room-reservation-groups/:id/members`

The replace operation accepts a JSON array of reservation IDs. An empty array removes all members.
