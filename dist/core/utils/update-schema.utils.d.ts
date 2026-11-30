import { z } from "zod";
type Defaulted<Inner extends z.core.SomeType> = z.ZodDefault<Inner> | z.ZodPrefault<Inner>;
/** The value inside a default, looking through any number of optional layers; never when undefaulted. */
type DefaultedInner<Field> = Field extends Defaulted<infer Inner extends z.core.SomeType> ? Inner : Field extends z.ZodOptional<infer Wrapped extends z.core.SomeType> ? DefaultedInner<Wrapped> : never;
/** A field's type once its default is removed: an omitted field stays absent. */
type WithoutDefault<Field> = [DefaultedInner<Field>] extends [never] ? Field : z.ZodOptional<DefaultedInner<Field>>;
export type WithoutUpdateDefaults<Shape extends z.core.$ZodShape> = {
    [Key in keyof Shape]: WithoutDefault<Shape[Key]>;
};
/**
 * Makes an update schema leave every omitted field untouched.
 *
 * `.partial()` keeps each field's `.default()`, and zod applies a default to an omitted field, so a
 * partial update would overwrite stored values with defaults. This removes the defaults from the
 * top-level fields, keeping each field's other rules and description, and the object's refinements
 * and unknown-key behavior.
 */
export declare function withoutUpdateDefaults<Shape extends z.core.$ZodShape, Config extends z.core.$ZodObjectConfig>(schema: z.ZodObject<Shape, Config>): z.ZodObject<WithoutUpdateDefaults<Shape>, Config>;
export {};
