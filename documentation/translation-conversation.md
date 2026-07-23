# Translation Conversation

Client-facing schemas for real-time, participant-to-participant translation.

> **Model change:** this domain was normalized. The former `TranslationServiceLog` (with embedded
> participants, messages, and tokens) is replaced by separate `TranslationSession`,
> `TranslationParticipant`, and `TranslationTranscriptEntry` records, plus runtime request/access DTOs.
> This is the SDK/client-facing package — schemas do **not** carry `organizationId`.

## Table of Contents

1. [Overview](#overview)
2. [TranslationSession](#translationsession)
3. [TranslationParticipant](#translationparticipant)
4. [TranslationTranscriptEntry](#translationtranscriptentry)
5. [Request and Access DTOs](#request-and-access-dtos)
6. [Enums](#enums)
7. [Invariants](#invariants)
8. [Relationships](#relationships)

---

## Overview

```text
TranslationSession
  ├── TranslationParticipant[]
  └── TranslationTranscriptEntry[]
```

- **TranslationSession** — the durable, bounded lifecycle root.
- **TranslationParticipant** — separate records holding identity, role, and language only.
- **TranslationTranscriptEntry** — immutable completed translations stored as separate, unbounded records.
- **Request/Access DTOs** — runtime-only. Access IDs and tokens live here and are never persisted on
  sessions or participants.

---

## TranslationSession

Durable root for a participant-to-participant translation session.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| projectId | string \| null | No | - | Project associated with this session |
| externalInitiatorId | string | Yes | - | External identifier of the initiating party |
| externalSessionId | string \| null | No | - | External session identifier from the initiating system |
| translationConfigId | string \| null | No | - | Translation configuration used by this session |
| sdrtnId | string \| null | No | - | Real-time networking session identifier |
| direction | enum | No | bidirectional | Permitted translation direction |
| status | enum | No | pending | Lifecycle status |
| startedAt | number \| null | No | - | Unix timestamp when translation started |
| endedAt | number \| null | No | - | Unix timestamp when translation ended |
| durationInSeconds | number \| null | No | - | Total active duration in seconds |
| summary | string \| null | No | - | Optional summary of the completed session |
| stateHistory | array \| null | No | - | Ordered lifecycle transition history |
| metadata | object \| null | No | - | Additional session metadata |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last modification timestamp |

### Create / Update / Transition

- **CreateTranslationSession** omits `id`, `createdAt`, `updatedAt`, and the system-managed lifecycle
  fields (`status`, `startedAt`, `endedAt`, `durationInSeconds`, `summary`, `stateHistory`).
- **UpdateTranslationSession** permits only `projectId`, `sdrtnId`, `summary`, `metadata` (plus required `id`).
  Identity and lifecycle are **not** changed here.
- **TransitionTranslationSession** is the dedicated command for lifecycle changes: `{ id, status, timestamp, reason?, durationInSeconds?, metadata? }`.

### Example

```json
{
  "id": "tsess_abc123",
  "externalInitiatorId": "caller_john_smith",
  "projectId": "proj_support",
  "translationConfigId": "prov_chain_en_es_v2",
  "sdrtnId": "sdrtn_webrtc_789",
  "direction": "bidirectional",
  "status": "active",
  "startedAt": 1699900000,
  "stateHistory": [
    { "status": "pending", "timestamp": 1699899990 },
    { "status": "active", "timestamp": 1699900000 }
  ],
  "createdAt": 1699899990,
  "updatedAt": 1699900000
}
```

---

## TranslationParticipant

A participant in a translation session — identity, role, and language only.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| translationSessionId | string | Yes | - | Session this participant belongs to |
| externalParticipantId | string \| null | No | - | Participant identifier from the integrating system |
| displayName | string \| null | No | - | Participant display name |
| role | enum | Yes | - | Participant role (`initiator`, `participant`) |
| language | string | Yes | - | Participant's spoken language (ISO 639-1) |
| metadata | object \| null | No | - | Additional participant metadata |
| createdAt | number | No | auto-generated | Creation timestamp |
| updatedAt | number | No | auto-generated | Last modification timestamp |

- **CreateTranslationParticipant** omits `id`, `createdAt`, `updatedAt`.
- **UpdateTranslationParticipant** permits only `displayName`, `language`, `metadata` (plus required `id`).
  Session ownership, external identity, and role are immutable.

### Example

```json
{
  "id": "tpart_001",
  "translationSessionId": "tsess_abc123",
  "externalParticipantId": "crm_contact_john_smith",
  "displayName": "John Smith",
  "role": "initiator",
  "language": "en-US"
}
```

---

## TranslationTranscriptEntry

An immutable completed transcript entry within a translation session. Entries are separate records —
transcripts are never embedded in sessions or participants — and are ordered within a session by
`sequenceNumber`.

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Unique identifier |
| translationSessionId | string | Yes | Session this entry belongs to |
| sequenceNumber | number | Yes | Monotonic sequence number ordering this entry within the session (positive integer) |
| speakerParticipantId | string | Yes | Participant who produced the source utterance |
| targetParticipantId | string | Yes | Participant for whom it was translated |
| sourceText | string | Yes | Transcribed source-language text (non-empty) |
| translatedText | string | Yes | Completed target-language translation (non-empty) |
| sourceLanguage | string | Yes | Language of the source utterance (ISO 639-1) |
| targetLanguage | string | Yes | Language of the translated text (ISO 639-1) |
| provisioningConfigId | string | Yes | Provisioning configuration that produced the translation |
| timestamp | number | Yes | Unix timestamp when the entry was translated |
| metadata | object \| null | No | Audio references, confidence scores, timing, etc. |

- **CreateTranslationTranscriptEntry** omits `id`, `createdAt`, `updatedAt`. There is no update variant — transcript entries are immutable.

### Example

```json
{
  "id": "ttx_001",
  "translationSessionId": "tsess_abc123",
  "sequenceNumber": 1,
  "speakerParticipantId": "tpart_001",
  "targetParticipantId": "tpart_002",
  "sourceText": "Hello, how can I help you today?",
  "translatedText": "Hola, ¿cómo puedo ayudarte hoy?",
  "sourceLanguage": "en-US",
  "targetLanguage": "es-MX",
  "provisioningConfigId": "prov_chain_en_es_v2",
  "timestamp": 1699900010
}
```

---

## Request and Access DTOs

Runtime-only schemas used to request a session and to return connection credentials. Tokens exist
only here — never on persisted entities.

### TranslationSessionRequest

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| projectId | string \| null | No | Project associated with the session |
| externalSessionId | string \| null | No | External session identifier from the requesting system |
| translationConfigId | string \| null | No | Translation configuration to use |
| direction | enum | No | Permitted translation direction (default `bidirectional`) |
| initiator | object | Yes | Initiating participant (`externalParticipantId` required, `language`, `displayName?`) |
| participant | object | Yes | Receiving participant (`externalParticipantId?`, `language`, `displayName?`) |

### TranslationSessionAccess (response)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| translationSessionId | string | Yes | Persisted session ID |
| sdrtnId | string \| null | No | Real-time networking session identifier |
| channelIdentifier | string | Yes | Communication channel identifier |
| initiator | object | Yes | Runtime access for the initiating participant |
| participant | object | Yes | Runtime access for the other participant |

**TranslationParticipantAccess** (per participant): `{ participantId, accessId, token }`.

### Example (request)

```json
{
  "direction": "bidirectional",
  "translationConfigId": "prov_chain_en_es_v2",
  "initiator": { "externalParticipantId": "caller_john_smith", "language": "en-US", "displayName": "John Smith" },
  "participant": { "language": "es-MX", "displayName": "Maria Garcia" }
}
```

### Example (access response)

```json
{
  "translationSessionId": "tsess_abc123",
  "sdrtnId": "sdrtn_webrtc_789",
  "channelIdentifier": "chan_555",
  "initiator": { "participantId": "tpart_001", "accessId": "acc_001", "token": "eyJ..." },
  "participant": { "participantId": "tpart_002", "accessId": "acc_002", "token": "eyJ..." }
}
```

---

## Enums

### TranslationSessionStatus

| Value | Description |
|-------|-------------|
| pending | Session created, not yet active |
| active | Translation in progress |
| paused | Temporarily suspended |
| completed | Concluded successfully |
| failed | Encountered errors |
| cancelled | Cancelled before completion |

### TranslationParticipantRole

| Value | Description |
|-------|-------------|
| initiator | Party that initiated the session |
| participant | The other party |

### TranslationDirection

| Value | Description |
|-------|-------------|
| bidirectional | Both participants receive translations (default) |
| unidirectional | Only one direction of translation |

---

## Invariants

1. Every persisted entity belongs to one translation session.
2. Participant access tokens are runtime credentials, not domain state.
3. A translation transcript entry always contains non-empty source and translated text.
4. Transcripts are not embedded in sessions or participant records.
5. Session identity and participant ownership are immutable after creation.
6. Session status changes use `TransitionTranslationSession`.

---

## Relationships

| From | To | Relationship | Description |
|------|----|--------------|-------------|
| TranslationSession | TranslationParticipant | 1:N | Session has participants |
| TranslationSession | TranslationTranscriptEntry | 1:N | Session has transcript entries |
| TranslationParticipant | TranslationSession | N:1 | Participant belongs to a session |
| TranslationTranscriptEntry | TranslationParticipant | N:1 | Entry references speaker and target |
| TranslationSession | ProvisioningConfig | N:1 | Transcript entries reference the provisioning config that produced them |
