"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResourceCatalogBootstrapResultSchema = exports.CreateResourceCatalogBootstrapPlanSchema = exports.ResourceCatalogBootstrapProposalSchema = exports.ResourceCatalogBootstrapCategorySchema = exports.ResourceCatalogBootstrapReferenceKeySchema = void 0;
const zod_1 = require("zod");
const type_definitions_1 = require("../../../type-definitions");
const reservation_floor_plan_definition_schema_1 = require("../reservation-floor-plan-definition.schema");
const reservation_resource_category_schema_1 = require("./reservation-resource-category.schema");
const reservation_resource_instance_schema_1 = require("./reservation-resource-instance.schema");
const reservation_resource_schema_1 = require("./reservation-resource.schema");
exports.ResourceCatalogBootstrapReferenceKeySchema = zod_1.z
    .string()
    .regex(/^[a-z][a-z0-9_-]{1,63}$/);
exports.ResourceCatalogBootstrapCategorySchema = zod_1.z.object({
    localKey: exports.ResourceCatalogBootstrapReferenceKeySchema,
    category: reservation_resource_category_schema_1.CreateResourceCategorySchema.omit({
        locationId: true,
        resourceType: true,
        channelMappings: true,
        metadata: true,
    }),
});
const ResourceCatalogBootstrapInstanceSchema = reservation_resource_instance_schema_1.CreateResourceInstanceSchema.omit({
    resourceId: true,
    channelMappings: true,
    metadata: true,
});
const ResourceCatalogBootstrapRoomSchema = reservation_resource_schema_1.CreateResourceSchema.omit({
    categoryId: true,
    resourceType: true,
    instances: true,
    channelMappings: true,
    metadata: true,
    reservationDuration: true,
    reservationDurationUnit: true,
    checklistTemplate: true,
    bookingRules: true,
}).safeExtend({
    resourceType: zod_1.z.literal(type_definitions_1.ResourceType.ROOM),
    categoryKey: exports.ResourceCatalogBootstrapReferenceKeySchema,
    instances: zod_1.z.array(ResourceCatalogBootstrapInstanceSchema).min(1),
});
const ResourceCatalogBootstrapRentalSchema = reservation_resource_schema_1.CreateResourceSchema.omit({
    categoryId: true,
    resourceType: true,
    instances: true,
    channelMappings: true,
    metadata: true,
}).safeExtend({
    resourceType: zod_1.z.literal(type_definitions_1.ResourceType.RENTAL),
    categoryKey: exports.ResourceCatalogBootstrapReferenceKeySchema,
    instances: zod_1.z.array(ResourceCatalogBootstrapInstanceSchema).min(1),
});
const ResourceCatalogBootstrapGenericResourceSchema = reservation_resource_schema_1.CreateResourceSchema.omit({
    categoryId: true,
    resourceType: true,
    instances: true,
    channelMappings: true,
    metadata: true,
}).safeExtend({
    resourceType: zod_1.z.literal(type_definitions_1.ResourceType.RESOURCE),
    categoryKey: exports.ResourceCatalogBootstrapReferenceKeySchema,
    instances: zod_1.z.array(ResourceCatalogBootstrapInstanceSchema).default([]),
});
const ResourceCatalogBootstrapBaseSchema = zod_1.z.object({
    locationId: zod_1.z.string().min(1),
    categories: zod_1.z.array(exports.ResourceCatalogBootstrapCategorySchema).min(1),
});
exports.ResourceCatalogBootstrapProposalSchema = zod_1.z.discriminatedUnion("catalogType", [
    zod_1.z.object({
        catalogType: zod_1.z.literal(type_definitions_1.ResourceType.TABLE),
        floorPlans: zod_1.z.array(reservation_floor_plan_definition_schema_1.CreateFloorPlanDefinitionSchema).min(1),
    }),
    ResourceCatalogBootstrapBaseSchema.extend({
        catalogType: zod_1.z.literal(type_definitions_1.ResourceType.ROOM),
        resources: zod_1.z.array(ResourceCatalogBootstrapRoomSchema).min(1),
    }),
    ResourceCatalogBootstrapBaseSchema.extend({
        catalogType: zod_1.z.literal(type_definitions_1.ResourceType.RENTAL),
        resources: zod_1.z.array(ResourceCatalogBootstrapRentalSchema).min(1),
    }),
    ResourceCatalogBootstrapBaseSchema.extend({
        catalogType: zod_1.z.literal(type_definitions_1.ResourceType.RESOURCE),
        resources: zod_1.z.array(ResourceCatalogBootstrapGenericResourceSchema).min(1),
    }),
]);
exports.CreateResourceCatalogBootstrapPlanSchema = zod_1.z.object({
    proposal: exports.ResourceCatalogBootstrapProposalSchema,
});
exports.ResourceCatalogBootstrapResultSchema = zod_1.z.object({
    categoryIds: zod_1.z.array(zod_1.z.string()),
    resourceIds: zod_1.z.array(zod_1.z.string()),
    resourceInstanceIds: zod_1.z.array(zod_1.z.string()),
    floorPlanIds: zod_1.z.array(zod_1.z.string()),
});
