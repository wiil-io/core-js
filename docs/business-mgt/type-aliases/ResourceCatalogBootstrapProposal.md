[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / ResourceCatalogBootstrapProposal

# Type Alias: ResourceCatalogBootstrapProposal

```ts
type ResourceCatalogBootstrapProposal = 
  | {
  catalogType: TABLE;
  floorPlans: {
     sections: {
        name: string;
        capacity: number;
        color: string;
        isActive: boolean;
        sortOrder: number;
        geometry?:   | {
           kind: "auto";
         }
           | {
           kind: "rect";
           x: number;
           y: number;
           width: number;
           height: number;
           rotation?: number;
         }
           | {
           kind: "polygon";
           points: {
              x: number;
              y: number;
           }[];
           rotation?: number;
         }
           | null;
        tables: {
           number: string;
           x: number;
           y: number;
           width: number;
           height: number;
           shape: TableShape;
           rotation?: number | null;
           minParty: number;
           maxParty: number;
           combinableWith: string[];
           serverSectionId?: string | null;
        }[];
     }[];
     locationId?: string | null;
     name: string;
     description: string;
     imageUrls?: string[] | null;
     isActive: boolean;
     canvasDimensions: {
        width: number;
        height: number;
        unit: CanvasUnit;
     };
     capacity: number;
     metadata?: Record<string, any> | null;
  }[];
}
  | {
  locationId: string;
  categories: {
     localKey: string;
     category: {
        name: string;
        description?: string | null;
        displayOrder?: number | null;
        isActive: boolean;
        placement?: {
           placementIntent: {
              mode:   | "BEGINNING"
                 | "END"
                 | "KEEP_CURRENT"
                 | "BEFORE_ITEM"
                 | "AFTER_ITEM"
                 | "ABSOLUTE_INDEX";
           };
           anchorItemId?: string | null;
           absoluteIndex?: number | null;
        };
     };
  }[];
  catalogType: ROOM;
  resources: {
     locationId?: string | null;
     name: string;
     description?: string | null;
     imageUrls?: string[] | null;
     capacity?: number | null;
     capacityConfig?:   | {
        kind: "range";
        min: number;
        max: number;
      }
        | {
        kind: "occupancy";
        standard: number;
        max: number;
        extraFee?: number | null;
      }
        | {
        kind: "single";
        value: number;
        weightLimit?: number | null;
        skillLevel?: string | null;
      }
        | null;
     isAvailable: boolean;
     location?: string;
     amenities: string[];
     pricing?:   | {
        kind: "rentalHourly";
        currency?: string | null;
        pricePerHour: number;
        minimumDurationMinutes: number;
        maximumDurationMinutes?: number | null;
        incrementMinutes: number;
      }
        | {
        kind: "rentalFixed";
        currency?: string | null;
        options: {
           id: string;
           name: string;
           durationMinutes: number;
           price: number;
           sortOrder: number;
        }[];
      }
        | {
        kind: "none";
        holdPolicy?: string | null;
      }
        | {
        kind: "dayOfWeek";
        currency?: string | null;
        rates: {
           mon: number;
           tue: number;
           wed: number;
           thu: number;
           fri: number;
           sat: number;
           sun: number;
        };
      }
        | null;
     turnoverMinutes?: number | null;
     attributes?:   | {
        key: string;
        value: string;
      }[]
        | null;
     depositStrategy?:   | NONE
        | FIXED
        | PERCENTAGE
        | null;
     depositValue?: number | null;
     taxRuleIds?: string[] | null;
     displayOrder?: number | null;
     placement?: {
        placementIntent: {
           mode:   | "BEGINNING"
              | "END"
              | "KEEP_CURRENT"
              | "BEFORE_ITEM"
              | "AFTER_ITEM"
              | "ABSOLUTE_INDEX";
        };
        anchorItemId?: string | null;
        absoluteIndex?: number | null;
     };
     resourceType: ROOM;
     categoryKey: string;
     instances: {
        locationId?: string | null;
        name?: string | null;
        code?: string | null;
        status: ResourceInstanceStatus;
        isAvailable: boolean;
        attributes?:   | {
           key: string;
           value: string;
         }[]
           | null;
     }[];
  }[];
}
  | {
  locationId: string;
  categories: {
     localKey: string;
     category: {
        name: string;
        description?: string | null;
        displayOrder?: number | null;
        isActive: boolean;
        placement?: {
           placementIntent: {
              mode:   | "BEGINNING"
                 | "END"
                 | "KEEP_CURRENT"
                 | "BEFORE_ITEM"
                 | "AFTER_ITEM"
                 | "ABSOLUTE_INDEX";
           };
           anchorItemId?: string | null;
           absoluteIndex?: number | null;
        };
     };
  }[];
  catalogType: RENTAL;
  resources: {
     locationId?: string | null;
     name: string;
     description?: string | null;
     imageUrls?: string[] | null;
     capacity?: number | null;
     capacityConfig?:   | {
        kind: "range";
        min: number;
        max: number;
      }
        | {
        kind: "occupancy";
        standard: number;
        max: number;
        extraFee?: number | null;
      }
        | {
        kind: "single";
        value: number;
        weightLimit?: number | null;
        skillLevel?: string | null;
      }
        | null;
     isAvailable: boolean;
     location?: string;
     amenities: string[];
     pricing?:   | {
        kind: "rentalHourly";
        currency?: string | null;
        pricePerHour: number;
        minimumDurationMinutes: number;
        maximumDurationMinutes?: number | null;
        incrementMinutes: number;
      }
        | {
        kind: "rentalFixed";
        currency?: string | null;
        options: {
           id: string;
           name: string;
           durationMinutes: number;
           price: number;
           sortOrder: number;
        }[];
      }
        | {
        kind: "none";
        holdPolicy?: string | null;
      }
        | {
        kind: "dayOfWeek";
        currency?: string | null;
        rates: {
           mon: number;
           tue: number;
           wed: number;
           thu: number;
           fri: number;
           sat: number;
           sun: number;
        };
      }
        | null;
     turnoverMinutes?: number | null;
     attributes?:   | {
        key: string;
        value: string;
      }[]
        | null;
     bookingRules?:   | {
        onlineEnabled: boolean;
        existingOnly: boolean;
        requiresConsult: boolean;
        maxDaysOut: number;
        minNoticeHours: number;
        lateCancelHours: number;
      }
        | null;
     depositStrategy?:   | NONE
        | FIXED
        | PERCENTAGE
        | null;
     depositValue?: number | null;
     taxRuleIds?: string[] | null;
     reservationDuration?: number | null;
     reservationDurationUnit?:   | MINUTES
        | HOURS
        | NIGHTS
        | null;
     checklistTemplate: {
        id: string;
        label: string;
        required: boolean;
        phase: "both" | "pickup" | "return";
     }[];
     displayOrder?: number | null;
     placement?: {
        placementIntent: {
           mode:   | "BEGINNING"
              | "END"
              | "KEEP_CURRENT"
              | "BEFORE_ITEM"
              | "AFTER_ITEM"
              | "ABSOLUTE_INDEX";
        };
        anchorItemId?: string | null;
        absoluteIndex?: number | null;
     };
     resourceType: RENTAL;
     categoryKey: string;
     instances: {
        locationId?: string | null;
        name?: string | null;
        code?: string | null;
        status: ResourceInstanceStatus;
        isAvailable: boolean;
        attributes?:   | {
           key: string;
           value: string;
         }[]
           | null;
     }[];
  }[];
}
  | {
  locationId: string;
  categories: {
     localKey: string;
     category: {
        name: string;
        description?: string | null;
        displayOrder?: number | null;
        isActive: boolean;
        placement?: {
           placementIntent: {
              mode:   | "BEGINNING"
                 | "END"
                 | "KEEP_CURRENT"
                 | "BEFORE_ITEM"
                 | "AFTER_ITEM"
                 | "ABSOLUTE_INDEX";
           };
           anchorItemId?: string | null;
           absoluteIndex?: number | null;
        };
     };
  }[];
  catalogType: RESOURCE;
  resources: {
     locationId?: string | null;
     name: string;
     description?: string | null;
     imageUrls?: string[] | null;
     capacity?: number | null;
     capacityConfig?:   | {
        kind: "range";
        min: number;
        max: number;
      }
        | {
        kind: "occupancy";
        standard: number;
        max: number;
        extraFee?: number | null;
      }
        | {
        kind: "single";
        value: number;
        weightLimit?: number | null;
        skillLevel?: string | null;
      }
        | null;
     isAvailable: boolean;
     location?: string;
     amenities: string[];
     pricing?:   | {
        kind: "rentalHourly";
        currency?: string | null;
        pricePerHour: number;
        minimumDurationMinutes: number;
        maximumDurationMinutes?: number | null;
        incrementMinutes: number;
      }
        | {
        kind: "rentalFixed";
        currency?: string | null;
        options: {
           id: string;
           name: string;
           durationMinutes: number;
           price: number;
           sortOrder: number;
        }[];
      }
        | {
        kind: "none";
        holdPolicy?: string | null;
      }
        | {
        kind: "dayOfWeek";
        currency?: string | null;
        rates: {
           mon: number;
           tue: number;
           wed: number;
           thu: number;
           fri: number;
           sat: number;
           sun: number;
        };
      }
        | null;
     turnoverMinutes?: number | null;
     attributes?:   | {
        key: string;
        value: string;
      }[]
        | null;
     bookingRules?:   | {
        onlineEnabled: boolean;
        existingOnly: boolean;
        requiresConsult: boolean;
        maxDaysOut: number;
        minNoticeHours: number;
        lateCancelHours: number;
      }
        | null;
     depositStrategy?:   | NONE
        | FIXED
        | PERCENTAGE
        | null;
     depositValue?: number | null;
     taxRuleIds?: string[] | null;
     reservationDuration?: number | null;
     reservationDurationUnit?:   | MINUTES
        | HOURS
        | NIGHTS
        | null;
     checklistTemplate: {
        id: string;
        label: string;
        required: boolean;
        phase: "both" | "pickup" | "return";
     }[];
     displayOrder?: number | null;
     placement?: {
        placementIntent: {
           mode:   | "BEGINNING"
              | "END"
              | "KEEP_CURRENT"
              | "BEFORE_ITEM"
              | "AFTER_ITEM"
              | "ABSOLUTE_INDEX";
        };
        anchorItemId?: string | null;
        absoluteIndex?: number | null;
     };
     resourceType: RESOURCE;
     categoryKey: string;
     instances: {
        locationId?: string | null;
        name?: string | null;
        code?: string | null;
        status: ResourceInstanceStatus;
        isAvailable: boolean;
        attributes?:   | {
           key: string;
           value: string;
         }[]
           | null;
     }[];
  }[];
};
```

Defined in: [src/core/business-mgt/reservation-mgt/resource/resource-catalog-bootstrap.schema.ts:112](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/business-mgt/reservation-mgt/resource/resource-catalog-bootstrap.schema.ts#L112)
