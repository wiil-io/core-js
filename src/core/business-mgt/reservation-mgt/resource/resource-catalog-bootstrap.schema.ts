import { z } from "zod";
import { ResourceType } from "../../../type-definitions";
import { CreateFloorPlanDefinitionSchema } from "../reservation-floor-plan-definition.schema";
import { CreateResourceCategorySchema } from "./reservation-resource-category.schema";
import { CreateResourceInstanceSchema } from "./reservation-resource-instance.schema";
import { CreateResourceSchema } from "./reservation-resource.schema";

export const ResourceCatalogBootstrapReferenceKeySchema = z
    .string()
    .regex(/^[a-z][a-z0-9_-]{1,63}$/);

export const ResourceCatalogBootstrapCategorySchema = z.object({
    localKey: ResourceCatalogBootstrapReferenceKeySchema,
    category: CreateResourceCategorySchema.omit({
        locationId: true,
        resourceType: true,
        channelMappings: true,
        metadata: true,
    }),
});

const ResourceCatalogBootstrapInstanceSchema = CreateResourceInstanceSchema.omit({
    resourceId: true,
    channelMappings: true,
    metadata: true,
});

const ResourceCatalogBootstrapRoomSchema = CreateResourceSchema.omit({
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
    resourceType: z.literal(ResourceType.ROOM),
    categoryKey: ResourceCatalogBootstrapReferenceKeySchema,
    instances: z.array(ResourceCatalogBootstrapInstanceSchema).min(1),
});

const ResourceCatalogBootstrapRentalSchema = CreateResourceSchema.omit({
    categoryId: true,
    resourceType: true,
    instances: true,
    channelMappings: true,
    metadata: true,
}).safeExtend({
    resourceType: z.literal(ResourceType.RENTAL),
    categoryKey: ResourceCatalogBootstrapReferenceKeySchema,
    instances: z.array(ResourceCatalogBootstrapInstanceSchema).min(1),
});

const ResourceCatalogBootstrapGenericResourceSchema = CreateResourceSchema.omit({
    categoryId: true,
    resourceType: true,
    instances: true,
    channelMappings: true,
    metadata: true,
}).safeExtend({
    resourceType: z.literal(ResourceType.RESOURCE),
    categoryKey: ResourceCatalogBootstrapReferenceKeySchema,
    instances: z.array(ResourceCatalogBootstrapInstanceSchema).default([]),
});

const ResourceCatalogBootstrapBaseSchema = z.object({
    locationId: z.string().min(1),
    categories: z.array(ResourceCatalogBootstrapCategorySchema).min(1),
});

export const ResourceCatalogBootstrapProposalSchema = z.discriminatedUnion(
    "catalogType",
    [
        z.object({
            catalogType: z.literal(ResourceType.TABLE),
            floorPlans: z.array(CreateFloorPlanDefinitionSchema).min(1),
        }),
        ResourceCatalogBootstrapBaseSchema.extend({
            catalogType: z.literal(ResourceType.ROOM),
            resources: z.array(ResourceCatalogBootstrapRoomSchema).min(1),
        }),
        ResourceCatalogBootstrapBaseSchema.extend({
            catalogType: z.literal(ResourceType.RENTAL),
            resources: z.array(ResourceCatalogBootstrapRentalSchema).min(1),
        }),
        ResourceCatalogBootstrapBaseSchema.extend({
            catalogType: z.literal(ResourceType.RESOURCE),
            resources: z.array(ResourceCatalogBootstrapGenericResourceSchema).min(1),
        }),
    ],
);

export const CreateResourceCatalogBootstrapPlanSchema = z.object({
    proposal: ResourceCatalogBootstrapProposalSchema,
});

export const ResourceCatalogBootstrapResultSchema = z.object({
    categoryIds: z.array(z.string()),
    resourceIds: z.array(z.string()),
    resourceInstanceIds: z.array(z.string()),
    floorPlanIds: z.array(z.string()),
});

export type ResourceCatalogBootstrapReferenceKey = z.infer<
    typeof ResourceCatalogBootstrapReferenceKeySchema
>;
export type ResourceCatalogBootstrapCategory = z.infer<
    typeof ResourceCatalogBootstrapCategorySchema
>;
export type ResourceCatalogBootstrapProposal = z.infer<
    typeof ResourceCatalogBootstrapProposalSchema
>;
export type CreateResourceCatalogBootstrapPlan = z.input<
    typeof CreateResourceCatalogBootstrapPlanSchema
>;
export type ResourceCatalogBootstrapResult = z.infer<
    typeof ResourceCatalogBootstrapResultSchema
>;
