/**
 * Fields to omit when deriving creation payloads from a persisted translation entity.
 * Scoped to this package's audit surface (BaseModelSchema: id/createdAt/updatedAt).
 */
export declare const TRANSLATION_AUDIT_OMIT: {
    readonly id: true;
    readonly createdAt: true;
    readonly updatedAt: true;
};
