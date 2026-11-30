import { z } from "zod";
/**
 * @fileoverview Floor plan schema definitions for table reservations.
 * @module business-mgt/reservation-mgt/table-layout
 */
/**
 * Canvas coordinate unit.
 *
 * @enum {string}
 */
export declare enum CanvasUnit {
    PX = "px",
    FT = "ft",
    M = "m"
}
/**
 * Canvas dimensions schema.
 * Defines the coordinate space used for floor plan rendering.
 *
 * @typedef {Object} CanvasDimensions
 * @property {number} width - Canvas width
 * @property {number} height - Canvas height
 * @property {CanvasUnit} unit - Coordinate unit
 */
export declare const CanvasDimensionsSchema: z.ZodObject<{
    width: z.ZodNumber;
    height: z.ZodNumber;
    unit: z.ZodDefault<z.ZodEnum<typeof CanvasUnit>>;
}, z.core.$strip>;
/**
 * Floor plan schema.
 * Represents a table layout canvas for a reservable business location.
 *
 * @typedef {Object} FloorPlan
 * @property {string} [locationId] - Business location where the floor plan applies
 * @property {string} name - Floor plan name
 * @property {string} description - Floor plan description
 * @property {string[]} [imageUrls] - Optional floor plan reference images
 * @property {boolean} isActive - Whether the floor plan is active
 * @property {CanvasDimensions} canvasDimensions - Floor plan coordinate space
 * @property {number} capacity - Total seating capacity
 * @property {Object} [metadata] - Additional floor plan metadata
 */
export declare const FloorPlanSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodNumber>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    description: z.ZodString;
    imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    canvasDimensions: z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
        unit: z.ZodDefault<z.ZodEnum<typeof CanvasUnit>>;
    }, z.core.$strip>;
    capacity: z.ZodNumber;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
}, z.core.$strip>;
/**
 * Schema for creating a new floor plan.
 * Omits auto-generated fields.
 */
export declare const CreateFloorPlanSchema: z.ZodObject<{
    capacity: z.ZodNumber;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>;
    description: z.ZodString;
    name: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
    canvasDimensions: z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
        unit: z.ZodDefault<z.ZodEnum<typeof CanvasUnit>>;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * Schema for updating an existing floor plan.
 * All fields optional except id.
 */
export declare const UpdateFloorPlanSchema: z.ZodObject<import("../../utils/update-schema.utils").WithoutUpdateDefaults<{
    capacity: z.ZodOptional<z.ZodNumber>;
    metadata: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>>>;
    description: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    locationId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    imageUrls: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>>;
    canvasDimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
        unit: z.ZodDefault<z.ZodEnum<typeof CanvasUnit>>;
    }, z.core.$strip>>;
    id: z.ZodString;
}>, z.core.$strip>;
export type CanvasDimensions = z.infer<typeof CanvasDimensionsSchema>;
export type FloorPlan = z.infer<typeof FloorPlanSchema>;
export type CreateFloorPlan = z.input<typeof CreateFloorPlanSchema>;
export type UpdateFloorPlan = z.input<typeof UpdateFloorPlanSchema>;
