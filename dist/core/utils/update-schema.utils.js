"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withoutUpdateDefaults = withoutUpdateDefaults;
const zod_1 = require("zod");
/** The optional field without its default, keeping the description of the nearest described layer. */
function withoutDefault(field) {
    let current = field;
    let description = current.description;
    while (current instanceof zod_1.z.ZodOptional) {
        current = current.unwrap();
        description ??= current.description;
    }
    if (!(current instanceof zod_1.z.ZodDefault || current instanceof zod_1.z.ZodPrefault))
        return null;
    const inner = current.unwrap();
    description ??= current.description ?? inner.description;
    return description ? inner.optional().describe(description) : inner.optional();
}
/**
 * Makes an update schema leave every omitted field untouched.
 *
 * `.partial()` keeps each field's `.default()`, and zod applies a default to an omitted field, so a
 * partial update would overwrite stored values with defaults. This removes the defaults from the
 * top-level fields, keeping each field's other rules and description, and the object's refinements
 * and unknown-key behavior.
 */
function withoutUpdateDefaults(schema) {
    const replacements = {};
    for (const [key, field] of Object.entries(schema.shape)) {
        const replacement = withoutDefault(field);
        if (replacement)
            replacements[key] = replacement;
    }
    // The replacement shape is built at runtime, so its static type is declared by the mapped type.
    return schema.safeExtend(replacements);
}
