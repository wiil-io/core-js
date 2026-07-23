# Translation Conversation

Client-facing schemas for real-time, participant-to-participant translation.

## Model

```text
TranslationSession
  ├── TranslationParticipant[]
  └── TranslationTranscriptEntry[]
```

- A session is the bounded lifecycle root.
- Participants are separate records and contain identity, role, and language only.
- Transcript entries are immutable completed translations stored as separate, unbounded records,
  ordered within a session by `sequenceNumber`.
- Access IDs and tokens exist only in runtime request/response DTOs and are never persisted in
  sessions or participants.

## Invariants

1. Every persisted entity belongs to one translation session.
2. Participant access tokens are runtime credentials, not domain state.
3. A translation transcript entry always contains non-empty source and translated text.
4. Transcripts are not embedded in sessions or participant records.
5. Session identity and participant ownership are immutable after creation.
6. Session status changes use `TransitionTranslationSessionSchema`.

## Notes

This is the SDK/client-facing package: schemas do not carry `organizationId`. Persistence audit
is limited to `id`/`createdAt`/`updatedAt` (see `internal.ts`).
