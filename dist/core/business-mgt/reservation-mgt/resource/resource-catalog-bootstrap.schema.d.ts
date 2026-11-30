import { z } from "zod";
import { ResourceType } from "../../../type-definitions";
export declare const ResourceCatalogBootstrapReferenceKeySchema: z.ZodString;
export declare const ResourceCatalogBootstrapCategorySchema: z.ZodObject<{
    localKey: z.ZodString;
    category: z.ZodObject<{
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        name: z.ZodString;
        isActive: z.ZodDefault<z.ZodBoolean>;
        placement: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
        displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const ResourceCatalogBootstrapProposalSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    catalogType: z.ZodLiteral<ResourceType.TABLE>;
    floorPlans: z.ZodArray<z.ZodObject<{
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
            unit: z.ZodDefault<z.ZodEnum<typeof import("..").CanvasUnit>>;
        }, z.core.$strip>;
        sections: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            capacity: z.ZodNumber;
            color: z.ZodString;
            isActive: z.ZodDefault<z.ZodBoolean>;
            sortOrder: z.ZodDefault<z.ZodNumber>;
            geometry: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"auto">;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"rect">;
                x: z.ZodNumber;
                y: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                rotation: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"polygon">;
                points: z.ZodArray<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                }, z.core.$strip>>;
                rotation: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>], "kind">>>;
            tables: z.ZodArray<z.ZodObject<{
                number: z.ZodString;
                x: z.ZodNumber;
                y: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                shape: z.ZodEnum<typeof import("..").TableShape>;
                rotation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                minParty: z.ZodNumber;
                maxParty: z.ZodNumber;
                combinableWith: z.ZodDefault<z.ZodArray<z.ZodString>>;
                serverSectionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    locationId: z.ZodString;
    categories: z.ZodArray<z.ZodObject<{
        localKey: z.ZodString;
        category: z.ZodObject<{
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            name: z.ZodString;
            isActive: z.ZodDefault<z.ZodBoolean>;
            placement: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strip>>;
            displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
    catalogType: z.ZodLiteral<ResourceType.ROOM>;
    resources: z.ZodArray<z.ZodObject<{
        capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        name: z.ZodString;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        placement: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
        isAvailable: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
        pricing: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"none">;
            holdPolicy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"dayOfWeek">;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            rates: z.ZodObject<{
                mon: z.ZodNumber;
                tue: z.ZodNumber;
                wed: z.ZodNumber;
                thu: z.ZodNumber;
                fri: z.ZodNumber;
                sat: z.ZodNumber;
                sun: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rentalHourly">;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            pricePerHour: z.ZodNumber;
            minimumDurationMinutes: z.ZodNumber;
            maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            incrementMinutes: z.ZodNumber;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rentalFixed">;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            options: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                durationMinutes: z.ZodNumber;
                price: z.ZodNumber;
                sortOrder: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>], "kind">>>;
        attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            value: z.ZodString;
        }, z.core.$strip>>>>;
        amenities: z.ZodDefault<z.ZodArray<z.ZodString>>;
        capacityConfig: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"range">;
            min: z.ZodNumber;
            max: z.ZodNumber;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"occupancy">;
            standard: z.ZodNumber;
            max: z.ZodNumber;
            extraFee: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"single">;
            value: z.ZodNumber;
            weightLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            skillLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>], "kind">>>;
        location: z.ZodOptional<z.ZodString>;
        turnoverMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        depositStrategy: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("../..").ServiceDepositStrategy>>>;
        depositValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        resourceType: z.ZodLiteral<ResourceType.ROOM>;
        categoryKey: z.ZodString;
        instances: z.ZodArray<z.ZodObject<{
            code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodDefault<z.ZodEnum<typeof import("./reservation-resource-instance.schema").ResourceInstanceStatus>>;
            name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            isAvailable: z.ZodDefault<z.ZodBoolean>;
            attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                key: z.ZodString;
                value: z.ZodString;
            }, z.core.$strip>>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    locationId: z.ZodString;
    categories: z.ZodArray<z.ZodObject<{
        localKey: z.ZodString;
        category: z.ZodObject<{
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            name: z.ZodString;
            isActive: z.ZodDefault<z.ZodBoolean>;
            placement: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strip>>;
            displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
    catalogType: z.ZodLiteral<ResourceType.RENTAL>;
    resources: z.ZodArray<z.ZodObject<{
        capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        name: z.ZodString;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        placement: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
        isAvailable: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
        pricing: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"none">;
            holdPolicy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"dayOfWeek">;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            rates: z.ZodObject<{
                mon: z.ZodNumber;
                tue: z.ZodNumber;
                wed: z.ZodNumber;
                thu: z.ZodNumber;
                fri: z.ZodNumber;
                sat: z.ZodNumber;
                sun: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rentalHourly">;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            pricePerHour: z.ZodNumber;
            minimumDurationMinutes: z.ZodNumber;
            maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            incrementMinutes: z.ZodNumber;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rentalFixed">;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            options: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                durationMinutes: z.ZodNumber;
                price: z.ZodNumber;
                sortOrder: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>], "kind">>>;
        attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            value: z.ZodString;
        }, z.core.$strip>>>>;
        amenities: z.ZodDefault<z.ZodArray<z.ZodString>>;
        capacityConfig: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"range">;
            min: z.ZodNumber;
            max: z.ZodNumber;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"occupancy">;
            standard: z.ZodNumber;
            max: z.ZodNumber;
            extraFee: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"single">;
            value: z.ZodNumber;
            weightLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            skillLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>], "kind">>>;
        location: z.ZodOptional<z.ZodString>;
        turnoverMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        bookingRules: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            onlineEnabled: z.ZodDefault<z.ZodBoolean>;
            existingOnly: z.ZodDefault<z.ZodBoolean>;
            requiresConsult: z.ZodDefault<z.ZodBoolean>;
            maxDaysOut: z.ZodDefault<z.ZodNumber>;
            minNoticeHours: z.ZodDefault<z.ZodNumber>;
            lateCancelHours: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>>;
        depositStrategy: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("../..").ServiceDepositStrategy>>>;
        depositValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        reservationDuration: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        reservationDurationUnit: z.ZodNullable<z.ZodOptional<z.ZodEnum<typeof import("../../../type-definitions").ResourceReservationDurationUnit>>>;
        checklistTemplate: z.ZodDefault<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            required: z.ZodDefault<z.ZodBoolean>;
            phase: z.ZodDefault<z.ZodEnum<{
                both: "both";
                pickup: "pickup";
                return: "return";
            }>>;
        }, z.core.$strip>>>;
        resourceType: z.ZodLiteral<ResourceType.RENTAL>;
        categoryKey: z.ZodString;
        instances: z.ZodArray<z.ZodObject<{
            code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodDefault<z.ZodEnum<typeof import("./reservation-resource-instance.schema").ResourceInstanceStatus>>;
            name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            isAvailable: z.ZodDefault<z.ZodBoolean>;
            attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                key: z.ZodString;
                value: z.ZodString;
            }, z.core.$strip>>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    locationId: z.ZodString;
    categories: z.ZodArray<z.ZodObject<{
        localKey: z.ZodString;
        category: z.ZodObject<{
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            name: z.ZodString;
            isActive: z.ZodDefault<z.ZodBoolean>;
            placement: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strip>>;
            displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
    catalogType: z.ZodLiteral<ResourceType.RESOURCE>;
    resources: z.ZodArray<z.ZodObject<{
        capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        name: z.ZodString;
        locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        placement: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
        isAvailable: z.ZodDefault<z.ZodBoolean>;
        displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
        pricing: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"none">;
            holdPolicy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"dayOfWeek">;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            rates: z.ZodObject<{
                mon: z.ZodNumber;
                tue: z.ZodNumber;
                wed: z.ZodNumber;
                thu: z.ZodNumber;
                fri: z.ZodNumber;
                sat: z.ZodNumber;
                sun: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rentalHourly">;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            pricePerHour: z.ZodNumber;
            minimumDurationMinutes: z.ZodNumber;
            maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            incrementMinutes: z.ZodNumber;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rentalFixed">;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            options: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                durationMinutes: z.ZodNumber;
                price: z.ZodNumber;
                sortOrder: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>], "kind">>>;
        attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            value: z.ZodString;
        }, z.core.$strip>>>>;
        amenities: z.ZodDefault<z.ZodArray<z.ZodString>>;
        capacityConfig: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"range">;
            min: z.ZodNumber;
            max: z.ZodNumber;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"occupancy">;
            standard: z.ZodNumber;
            max: z.ZodNumber;
            extraFee: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"single">;
            value: z.ZodNumber;
            weightLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            skillLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>], "kind">>>;
        location: z.ZodOptional<z.ZodString>;
        turnoverMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        bookingRules: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            onlineEnabled: z.ZodDefault<z.ZodBoolean>;
            existingOnly: z.ZodDefault<z.ZodBoolean>;
            requiresConsult: z.ZodDefault<z.ZodBoolean>;
            maxDaysOut: z.ZodDefault<z.ZodNumber>;
            minNoticeHours: z.ZodDefault<z.ZodNumber>;
            lateCancelHours: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>>;
        depositStrategy: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("../..").ServiceDepositStrategy>>>;
        depositValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        reservationDuration: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        reservationDurationUnit: z.ZodNullable<z.ZodOptional<z.ZodEnum<typeof import("../../../type-definitions").ResourceReservationDurationUnit>>>;
        checklistTemplate: z.ZodDefault<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            required: z.ZodDefault<z.ZodBoolean>;
            phase: z.ZodDefault<z.ZodEnum<{
                both: "both";
                pickup: "pickup";
                return: "return";
            }>>;
        }, z.core.$strip>>>;
        resourceType: z.ZodLiteral<ResourceType.RESOURCE>;
        categoryKey: z.ZodString;
        instances: z.ZodDefault<z.ZodArray<z.ZodObject<{
            code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodDefault<z.ZodEnum<typeof import("./reservation-resource-instance.schema").ResourceInstanceStatus>>;
            name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            isAvailable: z.ZodDefault<z.ZodBoolean>;
            attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                key: z.ZodString;
                value: z.ZodString;
            }, z.core.$strip>>>>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
}, z.core.$strip>], "catalogType">;
export declare const CreateResourceCatalogBootstrapPlanSchema: z.ZodObject<{
    proposal: z.ZodDiscriminatedUnion<[z.ZodObject<{
        catalogType: z.ZodLiteral<ResourceType.TABLE>;
        floorPlans: z.ZodArray<z.ZodObject<{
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
                unit: z.ZodDefault<z.ZodEnum<typeof import("..").CanvasUnit>>;
            }, z.core.$strip>;
            sections: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                capacity: z.ZodNumber;
                color: z.ZodString;
                isActive: z.ZodDefault<z.ZodBoolean>;
                sortOrder: z.ZodDefault<z.ZodNumber>;
                geometry: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
                    kind: z.ZodLiteral<"auto">;
                }, z.core.$strip>, z.ZodObject<{
                    kind: z.ZodLiteral<"rect">;
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    rotation: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>, z.ZodObject<{
                    kind: z.ZodLiteral<"polygon">;
                    points: z.ZodArray<z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>>;
                    rotation: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>], "kind">>>;
                tables: z.ZodArray<z.ZodObject<{
                    number: z.ZodString;
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    shape: z.ZodEnum<typeof import("..").TableShape>;
                    rotation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    minParty: z.ZodNumber;
                    maxParty: z.ZodNumber;
                    combinableWith: z.ZodDefault<z.ZodArray<z.ZodString>>;
                    serverSectionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        locationId: z.ZodString;
        categories: z.ZodArray<z.ZodObject<{
            localKey: z.ZodString;
            category: z.ZodObject<{
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                name: z.ZodString;
                isActive: z.ZodDefault<z.ZodBoolean>;
                placement: z.ZodOptional<z.ZodObject<{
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
                }, z.core.$strip>>;
                displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        catalogType: z.ZodLiteral<ResourceType.ROOM>;
        resources: z.ZodArray<z.ZodObject<{
            capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            name: z.ZodString;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            placement: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strip>>;
            isAvailable: z.ZodDefault<z.ZodBoolean>;
            displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
            imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
            pricing: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"none">;
                holdPolicy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"dayOfWeek">;
                currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                rates: z.ZodObject<{
                    mon: z.ZodNumber;
                    tue: z.ZodNumber;
                    wed: z.ZodNumber;
                    thu: z.ZodNumber;
                    fri: z.ZodNumber;
                    sat: z.ZodNumber;
                    sun: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"rentalHourly">;
                currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                pricePerHour: z.ZodNumber;
                minimumDurationMinutes: z.ZodNumber;
                maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                incrementMinutes: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"rentalFixed">;
                currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                options: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                    durationMinutes: z.ZodNumber;
                    price: z.ZodNumber;
                    sortOrder: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>], "kind">>>;
            attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                key: z.ZodString;
                value: z.ZodString;
            }, z.core.$strip>>>>;
            amenities: z.ZodDefault<z.ZodArray<z.ZodString>>;
            capacityConfig: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"range">;
                min: z.ZodNumber;
                max: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"occupancy">;
                standard: z.ZodNumber;
                max: z.ZodNumber;
                extraFee: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"single">;
                value: z.ZodNumber;
                weightLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                skillLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>], "kind">>>;
            location: z.ZodOptional<z.ZodString>;
            turnoverMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            depositStrategy: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("../..").ServiceDepositStrategy>>>;
            depositValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            resourceType: z.ZodLiteral<ResourceType.ROOM>;
            categoryKey: z.ZodString;
            instances: z.ZodArray<z.ZodObject<{
                code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                status: z.ZodDefault<z.ZodEnum<typeof import("./reservation-resource-instance.schema").ResourceInstanceStatus>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                isAvailable: z.ZodDefault<z.ZodBoolean>;
                attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                    key: z.ZodString;
                    value: z.ZodString;
                }, z.core.$strip>>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        locationId: z.ZodString;
        categories: z.ZodArray<z.ZodObject<{
            localKey: z.ZodString;
            category: z.ZodObject<{
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                name: z.ZodString;
                isActive: z.ZodDefault<z.ZodBoolean>;
                placement: z.ZodOptional<z.ZodObject<{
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
                }, z.core.$strip>>;
                displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        catalogType: z.ZodLiteral<ResourceType.RENTAL>;
        resources: z.ZodArray<z.ZodObject<{
            capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            name: z.ZodString;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            placement: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strip>>;
            isAvailable: z.ZodDefault<z.ZodBoolean>;
            displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
            imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
            pricing: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"none">;
                holdPolicy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"dayOfWeek">;
                currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                rates: z.ZodObject<{
                    mon: z.ZodNumber;
                    tue: z.ZodNumber;
                    wed: z.ZodNumber;
                    thu: z.ZodNumber;
                    fri: z.ZodNumber;
                    sat: z.ZodNumber;
                    sun: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"rentalHourly">;
                currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                pricePerHour: z.ZodNumber;
                minimumDurationMinutes: z.ZodNumber;
                maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                incrementMinutes: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"rentalFixed">;
                currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                options: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                    durationMinutes: z.ZodNumber;
                    price: z.ZodNumber;
                    sortOrder: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>], "kind">>>;
            attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                key: z.ZodString;
                value: z.ZodString;
            }, z.core.$strip>>>>;
            amenities: z.ZodDefault<z.ZodArray<z.ZodString>>;
            capacityConfig: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"range">;
                min: z.ZodNumber;
                max: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"occupancy">;
                standard: z.ZodNumber;
                max: z.ZodNumber;
                extraFee: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"single">;
                value: z.ZodNumber;
                weightLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                skillLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>], "kind">>>;
            location: z.ZodOptional<z.ZodString>;
            turnoverMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            bookingRules: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                onlineEnabled: z.ZodDefault<z.ZodBoolean>;
                existingOnly: z.ZodDefault<z.ZodBoolean>;
                requiresConsult: z.ZodDefault<z.ZodBoolean>;
                maxDaysOut: z.ZodDefault<z.ZodNumber>;
                minNoticeHours: z.ZodDefault<z.ZodNumber>;
                lateCancelHours: z.ZodDefault<z.ZodNumber>;
            }, z.core.$strip>>>;
            depositStrategy: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("../..").ServiceDepositStrategy>>>;
            depositValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            reservationDuration: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            reservationDurationUnit: z.ZodNullable<z.ZodOptional<z.ZodEnum<typeof import("../../../type-definitions").ResourceReservationDurationUnit>>>;
            checklistTemplate: z.ZodDefault<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                label: z.ZodString;
                required: z.ZodDefault<z.ZodBoolean>;
                phase: z.ZodDefault<z.ZodEnum<{
                    both: "both";
                    pickup: "pickup";
                    return: "return";
                }>>;
            }, z.core.$strip>>>;
            resourceType: z.ZodLiteral<ResourceType.RENTAL>;
            categoryKey: z.ZodString;
            instances: z.ZodArray<z.ZodObject<{
                code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                status: z.ZodDefault<z.ZodEnum<typeof import("./reservation-resource-instance.schema").ResourceInstanceStatus>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                isAvailable: z.ZodDefault<z.ZodBoolean>;
                attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                    key: z.ZodString;
                    value: z.ZodString;
                }, z.core.$strip>>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        locationId: z.ZodString;
        categories: z.ZodArray<z.ZodObject<{
            localKey: z.ZodString;
            category: z.ZodObject<{
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                name: z.ZodString;
                isActive: z.ZodDefault<z.ZodBoolean>;
                placement: z.ZodOptional<z.ZodObject<{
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
                }, z.core.$strip>>;
                displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        catalogType: z.ZodLiteral<ResourceType.RESOURCE>;
        resources: z.ZodArray<z.ZodObject<{
            capacity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            name: z.ZodString;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            placement: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strip>>;
            isAvailable: z.ZodDefault<z.ZodBoolean>;
            displayOrder: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            taxRuleIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
            imageUrls: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodURL>>>;
            pricing: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"none">;
                holdPolicy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"dayOfWeek">;
                currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                rates: z.ZodObject<{
                    mon: z.ZodNumber;
                    tue: z.ZodNumber;
                    wed: z.ZodNumber;
                    thu: z.ZodNumber;
                    fri: z.ZodNumber;
                    sat: z.ZodNumber;
                    sun: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"rentalHourly">;
                currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                pricePerHour: z.ZodNumber;
                minimumDurationMinutes: z.ZodNumber;
                maximumDurationMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                incrementMinutes: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"rentalFixed">;
                currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                options: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                    durationMinutes: z.ZodNumber;
                    price: z.ZodNumber;
                    sortOrder: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>], "kind">>>;
            attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                key: z.ZodString;
                value: z.ZodString;
            }, z.core.$strip>>>>;
            amenities: z.ZodDefault<z.ZodArray<z.ZodString>>;
            capacityConfig: z.ZodOptional<z.ZodNullable<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"range">;
                min: z.ZodNumber;
                max: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"occupancy">;
                standard: z.ZodNumber;
                max: z.ZodNumber;
                extraFee: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"single">;
                value: z.ZodNumber;
                weightLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                skillLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>], "kind">>>;
            location: z.ZodOptional<z.ZodString>;
            turnoverMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            bookingRules: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                onlineEnabled: z.ZodDefault<z.ZodBoolean>;
                existingOnly: z.ZodDefault<z.ZodBoolean>;
                requiresConsult: z.ZodDefault<z.ZodBoolean>;
                maxDaysOut: z.ZodDefault<z.ZodNumber>;
                minNoticeHours: z.ZodDefault<z.ZodNumber>;
                lateCancelHours: z.ZodDefault<z.ZodNumber>;
            }, z.core.$strip>>>;
            depositStrategy: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("../..").ServiceDepositStrategy>>>;
            depositValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            reservationDuration: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            reservationDurationUnit: z.ZodNullable<z.ZodOptional<z.ZodEnum<typeof import("../../../type-definitions").ResourceReservationDurationUnit>>>;
            checklistTemplate: z.ZodDefault<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                label: z.ZodString;
                required: z.ZodDefault<z.ZodBoolean>;
                phase: z.ZodDefault<z.ZodEnum<{
                    both: "both";
                    pickup: "pickup";
                    return: "return";
                }>>;
            }, z.core.$strip>>>;
            resourceType: z.ZodLiteral<ResourceType.RESOURCE>;
            categoryKey: z.ZodString;
            instances: z.ZodDefault<z.ZodArray<z.ZodObject<{
                code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                status: z.ZodDefault<z.ZodEnum<typeof import("./reservation-resource-instance.schema").ResourceInstanceStatus>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                isAvailable: z.ZodDefault<z.ZodBoolean>;
                attributes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                    key: z.ZodString;
                    value: z.ZodString;
                }, z.core.$strip>>>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>], "catalogType">;
}, z.core.$strip>;
export declare const ResourceCatalogBootstrapResultSchema: z.ZodObject<{
    categoryIds: z.ZodArray<z.ZodString>;
    resourceIds: z.ZodArray<z.ZodString>;
    resourceInstanceIds: z.ZodArray<z.ZodString>;
    floorPlanIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type ResourceCatalogBootstrapReferenceKey = z.infer<typeof ResourceCatalogBootstrapReferenceKeySchema>;
export type ResourceCatalogBootstrapCategory = z.infer<typeof ResourceCatalogBootstrapCategorySchema>;
export type ResourceCatalogBootstrapProposal = z.infer<typeof ResourceCatalogBootstrapProposalSchema>;
export type CreateResourceCatalogBootstrapPlan = z.input<typeof CreateResourceCatalogBootstrapPlanSchema>;
export type ResourceCatalogBootstrapResult = z.infer<typeof ResourceCatalogBootstrapResultSchema>;
