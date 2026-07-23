# Translation Configuration (moved)

> **This document has moved.** The translation request and connection schemas
> (`TranslationServiceRequest`, `TranslationConversationConfig`) were replaced by the normalized
> translation module.

The request and access DTOs are now:

- `TranslationSessionRequestSchema` — request to create a two-party translation session
- `TranslationSessionAccessSchema` / `TranslationParticipantAccessSchema` — runtime connection credentials returned after creation

See **[Translation Conversation → Request and Access DTOs](./translation-conversation.md#request-and-access-dtos)** for the current schemas and examples.
