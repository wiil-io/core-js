import z from "zod";
/**
 * @fileoverview Display order schema definitions for managing item and category ordering.
 * @module type-definitions/display-order
 */
/**
 * Display order position mode enum.
 */
export declare const DisplayOrderPositionModeSchema: z.ZodEnum<{
    BEGINNING: "BEGINNING";
    END: "END";
    KEEP_CURRENT: "KEEP_CURRENT";
    BEFORE_ITEM: "BEFORE_ITEM";
    AFTER_ITEM: "AFTER_ITEM";
    ABSOLUTE_INDEX: "ABSOLUTE_INDEX";
}>;
/**
 * Display order position intent schema.
 */
export declare const DisplayOrderPositionIntentSchema: z.ZodObject<{
    mode: z.ZodEnum<{
        BEGINNING: "BEGINNING";
        END: "END";
        KEEP_CURRENT: "KEEP_CURRENT";
        BEFORE_ITEM: "BEFORE_ITEM";
        AFTER_ITEM: "AFTER_ITEM";
        ABSOLUTE_INDEX: "ABSOLUTE_INDEX";
    }>;
}, z.core.$strip>;
/**
 * Create display order placement schema for create-time positioning.
 */
export declare const CreateDisplayOrderPlacementSchema: z.ZodObject<{
    placementIntent: z.ZodObject<{
        mode: z.ZodEnum<{
            BEGINNING: "BEGINNING";
            END: "END";
            KEEP_CURRENT: "KEEP_CURRENT";
            BEFORE_ITEM: "BEFORE_ITEM";
            AFTER_ITEM: "AFTER_ITEM";
            ABSOLUTE_INDEX: "ABSOLUTE_INDEX";
        }>;
    }, z.core.$strip>;
    anchorItemId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    absoluteIndex: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
export type DisplayOrderPositionMode = z.infer<typeof DisplayOrderPositionModeSchema>;
export type DisplayOrderPositionIntent = z.infer<typeof DisplayOrderPositionIntentSchema>;
export type CreateDisplayOrderPlacement = z.input<typeof CreateDisplayOrderPlacementSchema>;
