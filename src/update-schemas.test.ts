import { expect, test } from "vitest";
import { z } from "zod";
import * as schemas from "./index";

/** Whether a field applies a default when omitted, looking through optional and nullable layers. */
function isDefaulted(field: z.core.SomeType): boolean {
    let current: z.core.SomeType = field;
    while (current instanceof z.ZodOptional || current instanceof z.ZodNullable) current = current.unwrap();
    return current instanceof z.ZodDefault || current instanceof z.ZodPrefault;
}

const updateSchemas: [string, z.ZodObject][] = [];
for (const [name, value] of Object.entries(schemas)) {
    if (/^Update\w*Schema$/.test(name) && value instanceof z.ZodObject) updateSchemas.push([name, value]);
}

test("the package exports update schemas", () => {
    expect(updateSchemas.length).toBeGreaterThan(0);
});

test.each(updateSchemas)("%s leaves omitted fields untouched", (_name, schema) => {
    const defaulted = Object.entries(schema.shape).filter(([, field]) => isDefaulted(field)).map(([key]) => key);
    expect(defaulted).toEqual([]);
});
