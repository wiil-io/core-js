"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TRANSLATION_AUDIT_OMIT = void 0;
/**
 * Fields to omit when deriving creation payloads from a persisted translation entity.
 * Scoped to this package's audit surface (BaseModelSchema: id/createdAt/updatedAt).
 */
exports.TRANSLATION_AUDIT_OMIT = {
    id: true,
    createdAt: true,
    updatedAt: true,
};
