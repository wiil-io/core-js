import { z } from "zod";

type Defaulted<Inner extends z.core.SomeType> = z.ZodDefault<Inner> | z.ZodPrefault<Inner>;

/** The value inside a default, looking through any number of optional layers; never when undefaulted. */
type DefaultedInner<Field> =
    Field extends Defaulted<infer Inner extends z.core.SomeType>
        ? Inner
        : Field extends z.ZodOptional<infer Wrapped extends z.core.SomeType>
            ? DefaultedInner<Wrapped>
            : never;

/** A field's type once its default is removed: an omitted field stays absent. */
type WithoutDefault<Field> = [DefaultedInner<Field>] extends [never]
    ? Field
    : z.ZodOptional<DefaultedInner<Field>>;

export type WithoutUpdateDefaults<Shape extends z.core.$ZodShape> = {
    [Key in keyof Shape]: WithoutDefault<Shape[Key]>;
};

/** The optional field without its default, keeping the description of the nearest described layer. */
function withoutDefault(field: z.core.SomeType): z.ZodType | null {
    let current: z.core.SomeType = field;
    let description = (current as z.ZodType).description;
    while (current instanceof z.ZodOptional) {
        current = current.unwrap();
        description ??= (current as z.ZodType).description;
    }
    if (!(current instanceof z.ZodDefault || current instanceof z.ZodPrefault)) return null;

    const inner = current.unwrap() as z.ZodType;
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
export function withoutUpdateDefaults<Shape extends z.core.$ZodShape, Config extends z.core.$ZodObjectConfig>(
    schema: z.ZodObject<Shape, Config>,
): z.ZodObject<WithoutUpdateDefaults<Shape>, Config> {
    const replacements: z.core.$ZodLooseShape = {};
    for (const [key, field] of Object.entries(schema.shape)) {
        const replacement = withoutDefault(field);
        if (replacement) replacements[key] = replacement;
    }
    // The replacement shape is built at runtime, so its static type is declared by the mapped type.
    return (schema as z.ZodObject).safeExtend(replacements) as unknown as z.ZodObject<WithoutUpdateDefaults<Shape>, Config>;
}
