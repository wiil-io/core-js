"use strict";
/**
 * Dynamic Field Types
 *
 * Defines the supported field types for dynamic form field definitions.
 * Used across appointment and other configurable form schemas.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicFieldTypes = exports.DynamicFieldType = void 0;
var DynamicFieldType;
(function (DynamicFieldType) {
    /** Single-line text input */
    DynamicFieldType["TEXT"] = "text";
    /** Multi-line text input */
    DynamicFieldType["TEXTAREA"] = "textarea";
    /** Numeric input */
    DynamicFieldType["NUMBER"] = "number";
    /** Boolean checkbox/toggle */
    DynamicFieldType["BOOLEAN"] = "boolean";
    /** Date picker (date only) */
    DynamicFieldType["DATE"] = "date";
    /** Time picker (time only) */
    DynamicFieldType["TIME"] = "time";
    /** DateTime picker (date and time) */
    DynamicFieldType["DATETIME"] = "datetime";
    /** Email input with validation */
    DynamicFieldType["EMAIL"] = "email";
    /** Phone number input */
    DynamicFieldType["PHONE"] = "phone";
    /** Single selection dropdown */
    DynamicFieldType["SELECT"] = "select";
    /** Multiple selection input */
    DynamicFieldType["MULTISELECT"] = "multiselect";
})(DynamicFieldType || (exports.DynamicFieldType = DynamicFieldType = {}));
/** Array of all dynamic field types for Zod enum usage */
exports.DynamicFieldTypes = [
    DynamicFieldType.TEXT,
    DynamicFieldType.TEXTAREA,
    DynamicFieldType.NUMBER,
    DynamicFieldType.BOOLEAN,
    DynamicFieldType.DATE,
    DynamicFieldType.TIME,
    DynamicFieldType.DATETIME,
    DynamicFieldType.EMAIL,
    DynamicFieldType.PHONE,
    DynamicFieldType.SELECT,
    DynamicFieldType.MULTISELECT,
];
