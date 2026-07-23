/**
 * Fields to omit when deriving creation payloads from a persisted translation entity.
 * Scoped to this package's audit surface (BaseModelSchema: id/createdAt/updatedAt).
 */
export const TRANSLATION_AUDIT_OMIT = {
    id: true,
    createdAt: true,
    updatedAt: true,
} as const;
