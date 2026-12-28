[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.94**](../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../README.md) / business-mgt

# business-mgt

## Fileoverview

Central export point for business management schemas.

## Enumerations

| Enumeration | Description |
| ------ | ------ |
| [ServiceDepositStrategy](enumerations/ServiceDepositStrategy.md) | Service deposit strategy options. |
| [PaymentTerms](enumerations/PaymentTerms.md) | Default payment terms for a customer group (B2B). |
| [CallPriority](enumerations/CallPriority.md) | Priority level for customer calls and support. |
| [CustomerGender](enumerations/CustomerGender.md) | Customer gender, recorded only when the customer chose to share it. |
| [CustomerLifecycleStage](enumerations/CustomerLifecycleStage.md) | Whether a person is still a lead or already a customer. |
| [MenuSetPricingMode](enumerations/MenuSetPricingMode.md) | Menu set pricing mode. Determines how set pricing is calculated. |
| [MenuSetTargetingMode](enumerations/MenuSetTargetingMode.md) | Menu set targeting mode. Determines how set members are selected. |
| [CategoryLocationScope](enumerations/CategoryLocationScope.md) | Category location scope. Determines whether category is inherited across locations or local. |
| [BarcodeFormat](enumerations/BarcodeFormat.md) | Barcode format types. Supported barcode formats for product identifiers. |
| [ProductSetPricingMode](enumerations/ProductSetPricingMode.md) | Product set pricing mode. Determines how the set price is calculated. |
| [ProductSetTargetingMode](enumerations/ProductSetTargetingMode.md) | Product set targeting mode. Determines how products are selected for the set. |
| [RentalAssignmentStatus](enumerations/RentalAssignmentStatus.md) | Rental assignment lifecycle status. |
| [RentalAssignmentType](enumerations/RentalAssignmentType.md) | Rental assignment lock type. |
| [RoomAssignmentStatus](enumerations/RoomAssignmentStatus.md) | Room assignment lifecycle status. |
| [RoomAssignmentType](enumerations/RoomAssignmentType.md) | Room assignment lock type. |
| [TableAssignmentType](enumerations/TableAssignmentType.md) | Table assignment lock type. |
| [TableAssignmentStatus](enumerations/TableAssignmentStatus.md) | Table assignment lifecycle status. |
| [RentalReservationStatus](enumerations/RentalReservationStatus.md) | Rental reservation lifecycle status. |
| [RoomReservationOccupantRole](enumerations/RoomReservationOccupantRole.md) | - |
| [TableStatusState](enumerations/TableStatusState.md) | - |
| [FloorTableState](enumerations/FloorTableState.md) | - |
| [SeatingErrorCode](enumerations/SeatingErrorCode.md) | - |
| [TableShape](enumerations/TableShape.md) | Rendered table shape for floor plan layouts. |
| [CanvasUnit](enumerations/CanvasUnit.md) | Canvas coordinate unit. |
| [ResourceInstanceStatus](enumerations/ResourceInstanceStatus.md) | Operational status of a physical resource instance. |
| [RoomNightlyPriceSource](enumerations/RoomNightlyPriceSource.md) | Where a night's price comes from. |
| [RoomPriceManager](enumerations/RoomPriceManager.md) | Who sets room prices, closed nights, and stay rules. They always move together. |
| [RoomManagementModel](enumerations/RoomManagementModel.md) | How a location's rooms and prices are managed. |
| [RoomMealPlan](enumerations/RoomMealPlan.md) | - |
| [RoomRatePlanStatus](enumerations/RoomRatePlanStatus.md) | - |
| [ServicePriceMode](enumerations/ServicePriceMode.md) | Service pricing mode options. |
| [ServiceGratuityMode](enumerations/ServiceGratuityMode.md) | Service gratuity mode options. |
| [ServiceAvailabilityMode](enumerations/ServiceAvailabilityMode.md) | Service availability mode options. |
| [ServiceSchedulingMode](enumerations/ServiceSchedulingMode.md) | How bookable times are produced for a service. |
| [ServiceAgeGroup](enumerations/ServiceAgeGroup.md) | Who a service is for. A label for presenting and filtering services; it never blocks a booking. |
| [ServiceAppointmentCheckInMethod](enumerations/ServiceAppointmentCheckInMethod.md) | How an attendee was checked in. |
| [ServiceCheckInAttendance](enumerations/ServiceCheckInAttendance.md) | Whether a class admits attendees who did not book first. With `open`, checking in to an occurrence the attendee has no booking for creates the booking and checks it in. |

## Interfaces

| Interface | Description |
| ------ | ------ |
| [CustomerFilters](interfaces/CustomerFilters.md) | Customer filter options. CustomerFilters |
| [DiscountRuleFilters](interfaces/DiscountRuleFilters.md) | Discount rule filter options. DiscountRuleFilters |
| [ProductCategoryFilters](interfaces/ProductCategoryFilters.md) | Product category filter options. ProductCategoryFilters |
| [ProductOrderFilters](interfaces/ProductOrderFilters.md) | Product order filter options. ProductOrderFilters |
| [ProductPricingRuleFilters](interfaces/ProductPricingRuleFilters.md) | Product pricing rule filter options. ProductPricingRuleFilters |
| [ProductSetFilters](interfaces/ProductSetFilters.md) | Product set filter options. ProductSetFilters |
| [VariantAxisFilters](interfaces/VariantAxisFilters.md) | Variant axis filter options. VariantAxisFilters |
| [PropertyInquiryFilters](interfaces/PropertyInquiryFilters.md) | Property inquiry filter options. PropertyInquiryFilters |
| [RentalAssignmentFilters](interfaces/RentalAssignmentFilters.md) | Rental assignment filter options. RentalAssignmentFilters |
| [RoomAssignmentFilters](interfaces/RoomAssignmentFilters.md) | Room assignment filter options. RoomAssignmentFilters |
| [TableAssignmentFilters](interfaces/TableAssignmentFilters.md) | Table assignment filter options. TableAssignmentFilters |
| [RentalReservationFilters](interfaces/RentalReservationFilters.md) | Rental reservation filter options. RentalReservationFilters |
| [RoomReservationFilters](interfaces/RoomReservationFilters.md) | Room reservation filter options. RoomReservationFilters |
| [TableReservationFilters](interfaces/TableReservationFilters.md) | Table reservation filter options. TableReservationFilters |
| [ResourceCategoryFilters](interfaces/ResourceCategoryFilters.md) | Resource category filter options. ResourceCategoryFilters |
| [ResourceInstanceFilters](interfaces/ResourceInstanceFilters.md) | Resource instance filter options. ResourceInstanceFilters |
| [ResourceFilters](interfaces/ResourceFilters.md) | Resource filter options. ResourceFilters |
| [ServiceAppointmentFilters](interfaces/ServiceAppointmentFilters.md) | Service appointment filter options. ServiceAppointmentFilters |
| [ServicePricingRuleFilters](interfaces/ServicePricingRuleFilters.md) | Service pricing rule filter options. ServicePricingRuleFilters |
| [ServiceProviderTimeOffFilters](interfaces/ServiceProviderTimeOffFilters.md) | Service provider time off filter options. ServiceProviderTimeOffFilters |
| [TaxRuleFilters](interfaces/TaxRuleFilters.md) | Tax rule filter options. TaxRuleFilters |

## Type Aliases

| Type Alias | Description |
| ------ | ------ |
| [ServiceBookingRules](type-aliases/ServiceBookingRules.md) | Service booking rules schema. Configures online booking availability, customer restrictions, and cancellation policies. |
| [GeoCoordinates](type-aliases/GeoCoordinates.md) | Geographic coordinates inferred from [GeoCoordinatesSchema](variables/GeoCoordinatesSchema.md). |
| [BusinessLocationChannelMapping](type-aliases/BusinessLocationChannelMapping.md) | Per-integration external location ID mapping inferred from [BusinessLocationChannelMappingSchema](variables/BusinessLocationChannelMappingSchema.md). |
| [BusinessLocationAppointmentSettings](type-aliases/BusinessLocationAppointmentSettings.md) | Appointment settings for a location. |
| [BusinessLocationProductOrderSettings](type-aliases/BusinessLocationProductOrderSettings.md) | Product order settings for a location. |
| [BusinessLocationInDiningOrderSettings](type-aliases/BusinessLocationInDiningOrderSettings.md) | In-dining order settings for a location. Independent policy for customer-created dining orders; staff table tabs do not use this allowance. |
| [BusinessLocationMenuOrderSettings](type-aliases/BusinessLocationMenuOrderSettings.md) | Menu order settings for a location. |
| [BusinessLocationPropertySettings](type-aliases/BusinessLocationPropertySettings.md) | Property catalog settings for a location. |
| [BusinessLocationCheckInSettings](type-aliases/BusinessLocationCheckInSettings.md) | Class check-in settings for a location. Self check-in from the customer portal is accepted only from a device within `selfCheckInRadiusMeters` of the location's `coordinates`; a location without coordinates never offers it. |
| [BusinessLocation](type-aliases/BusinessLocation.md) | Complete business location record inferred from [BusinessLocationSchema](variables/BusinessLocationSchema.md). |
| [CreateBusinessLocation](type-aliases/CreateBusinessLocation.md) | Payload for creating a business location, inferred from [CreateBusinessLocationSchema](variables/CreateBusinessLocationSchema.md). |
| [UpdateBusinessLocation](type-aliases/UpdateBusinessLocation.md) | Partial update payload (with required `id`) inferred from [UpdateBusinessLocationSchema](variables/UpdateBusinessLocationSchema.md). |
| [CustomerGroupChannelMapping](type-aliases/CustomerGroupChannelMapping.md) | Per-integration external customer group ID mapping. |
| [CustomerGroup](type-aliases/CustomerGroup.md) | Customer Group schema. Groups customers for pricing tiers, discounts, and payment terms. |
| [CreateCustomerGroup](type-aliases/CreateCustomerGroup.md) | Schema for creating a new customer group. Omits auto-generated fields. |
| [UpdateCustomerGroup](type-aliases/UpdateCustomerGroup.md) | Schema for updating an existing customer group. All fields optional except id (required). |
| [CustomerEmergencyContact](type-aliases/CustomerEmergencyContact.md) | Emergency contact for a customer. |
| [CustomerChannelMapping](type-aliases/CustomerChannelMapping.md) | Per-integration external customer ID mapping. |
| [Customer](type-aliases/Customer.md) | Customer schema. Individual customer record with contact info and preferences. |
| [CreateCustomer](type-aliases/CreateCustomer.md) | Schema for creating a new customer. Omits auto-generated fields and the server-managed verification, anonymization, and resolution state. |
| [UpdateCustomer](type-aliases/UpdateCustomer.md) | Schema for updating an existing customer. All fields optional except id (required). |
| [ShippingAddress](type-aliases/ShippingAddress.md) | Shipping Address schema. Customer shipping address record with delivery details. |
| [CreateShippingAddress](type-aliases/CreateShippingAddress.md) | Schema for creating a new shipping address. Omits auto-generated fields. |
| [UpdateShippingAddress](type-aliases/UpdateShippingAddress.md) | Schema for updating an existing shipping address. All fields optional except id (required). |
| [DiscountRuleChannelMapping](type-aliases/DiscountRuleChannelMapping.md) | Discount rule channel mapping schema. Maps discount rules to external platform discount IDs. |
| [DiscountRule](type-aliases/DiscountRule.md) | Discount rule schema. Defines discount configurations for orders including percentage and fixed amount discounts. |
| [CreateDiscountRule](type-aliases/CreateDiscountRule.md) | Schema for creating a new discount rule. Omits auto-generated fields. |
| [UpdateDiscountRule](type-aliases/UpdateDiscountRule.md) | Schema for updating an existing discount rule. All fields optional except id. Fields that carry a default on create (scope, type, currency, catalogScope, firstOrderOnly, isStackable, priority, isActive) accept a value but not null. Display placement is set on create only. |
| [MenuItemCatalog](type-aliases/MenuItemCatalog.md) | Menu item catalog schema. Menu item with its variants, price range, and modifier groups. Carries every [BusinessMenuItemSchema](variables/BusinessMenuItemSchema.md) field, including `requiresAmount` and `taxRuleIds`. |
| [MenuCategory](type-aliases/MenuCategory.md) | Menu category schema. Categories for organizing menu items (e.g., Appetizers, Main Course, Desserts). |
| [BusinessMenuItem](type-aliases/BusinessMenuItem.md) | Business menu item schema. Individual menu items available for ordering. Prices are set on the item's variants. |
| [CreateMenuCategory](type-aliases/CreateMenuCategory.md) | Schema for creating a new menu category. Omits auto-generated and read-only fields; accepts an optional create-time placement. |
| [CreateBusinessMenuItem](type-aliases/CreateBusinessMenuItem.md) | Schema for creating a new business menu item together with its variants. |
| [UpdateMenuCategory](type-aliases/UpdateMenuCategory.md) | Schema for updating an existing menu category. All fields optional except id; omitted fields are left unchanged. |
| [UpdateBusinessMenuItem](type-aliases/UpdateBusinessMenuItem.md) | Schema for updating an existing business menu item. All fields optional except id; omitted fields are left unchanged. Variants are managed through the menu item variant endpoints. |
| [MenuCategoryChannelMapping](type-aliases/MenuCategoryChannelMapping.md) | Menu category channel mapping schema. Maps a menu category to its ID on an external platform integration. |
| [MenuItemChannelMapping](type-aliases/MenuItemChannelMapping.md) | Menu item channel mapping schema. Maps a menu item to its ID on an external platform integration. |
| [MenuItemVariant](type-aliases/MenuItemVariant.md) | Menu item variant schema. Different sizes/options for the same menu item. Every menu item has at least one variant, and the variant's price is the price a customer pays for that option. |
| [CreateMenuItemVariant](type-aliases/CreateMenuItemVariant.md) | Schema for creating a new menu item variant. Omits auto-generated and read-only fields. |
| [UpdateMenuItemVariant](type-aliases/UpdateMenuItemVariant.md) | Schema for updating an existing menu item variant. All fields are optional except id; omitted fields are left unchanged. |
| [MenuItemVariantChannelMapping](type-aliases/MenuItemVariantChannelMapping.md) | Menu item variant channel mapping schema. Maps a menu item variant to its ID on an external platform integration. |
| [MenuPricingRuleCondition](type-aliases/MenuPricingRuleCondition.md) | Menu pricing rule condition schema. Shared schedule, segment, and channel conditions plus the menu set whose members are eligible. |
| [MenuPricingRule](type-aliases/MenuPricingRule.md) | Menu pricing rule schema. Applies a discount rule to a menu set's members when its conditions match. |
| [CreateMenuPricingRule](type-aliases/CreateMenuPricingRule.md) | Schema for creating a new menu pricing rule. Omits auto-generated and read-only fields; accepts an optional create-time placement. |
| [UpdateMenuPricingRule](type-aliases/UpdateMenuPricingRule.md) | Schema for updating an existing menu pricing rule. All fields optional except id; omitted fields are left unchanged. |
| [MenuSetItem](type-aliases/MenuSetItem.md) | Menu set item schema. Individual item within a menu set. |
| [MenuSetChannelMapping](type-aliases/MenuSetChannelMapping.md) | Menu set channel mapping schema. Maps a menu set to its ID on an external platform integration. |
| [MenuSetSelector](type-aliases/MenuSetSelector.md) | Menu set selector schema. Defines dynamic rules for set membership. |
| [MenuSet](type-aliases/MenuSet.md) | Menu set schema. Bundled menu items (combos, deals, meal sets). |
| [CreateMenuSet](type-aliases/CreateMenuSet.md) | Schema for creating a new menu set. Omits auto-generated and read-only fields. |
| [UpdateMenuSet](type-aliases/UpdateMenuSet.md) | Schema for updating an existing menu set. All fields optional except id; omitted fields are left unchanged. |
| [MenuDeliveryAddress](type-aliases/MenuDeliveryAddress.md) | Menu delivery address schema. A menu order's delivery address. Every field beyond the street is optional; a courier is only quoted for an address with its street, city, state, postal code and country. |
| [KitchenTiming](type-aliases/KitchenTiming.md) | Kitchen timing schema. Timing computed by the server for kitchen work at the time of a read; never persisted. |
| [MenuOrderItemBase](type-aliases/MenuOrderItemBase.md) | Base menu order item schema. |
| [MenuOrderItem](type-aliases/MenuOrderItem.md) | Menu order item schema. Item with IDs (for existing items). |
| [UpdateMenuOrderLine](type-aliases/UpdateMenuOrderLine.md) | Menu order update line schema. A line of an order update's full line list: with the `id` of one of the order's lines it changes that line; without one it is a new line. Line defaults are not applied here, so an omitted field is never sent as its default; the server applies defaults to new lines. |
| [MenuOrder](type-aliases/MenuOrder.md) | Menu order schema. |
| [CreateMenuOrder](type-aliases/CreateMenuOrder.md) | Schema for creating a new menu order. Omits auto-generated and server-set fields and uses base items without IDs or server-set line fields. |
| [UpdateMenuOrder](type-aliases/UpdateMenuOrder.md) | Schema for updating an existing menu order. All fields are optional except id; omitted fields are left unchanged. `paymentLinkRequested` applies only when an order is created and is not accepted here. When `items` is given it is the order's full line list: a line with an `id` changes that line, a line without one is added, and lines not listed are removed. |
| [UpdateMenuOrderStatus](type-aliases/UpdateMenuOrderStatus.md) | Quick status update schema for menu orders. Streamlined update for status transitions. |
| [CreateMenuOrderItem](type-aliases/CreateMenuOrderItem.md) | Base menu order item schema. |
| [ModifierOption](type-aliases/ModifierOption.md) | Modifier option schema. Individual option within a modifier group. |
| [ModifierGroup](type-aliases/ModifierGroup.md) | Modifier group schema. Group of related modifier options (e.g., Size, Add-ons, Toppings). |
| [ModifierOptionOverride](type-aliases/ModifierOptionOverride.md) | Modifier option override schema. Per-option override within a binding. |
| [ItemModifierBinding](type-aliases/ItemModifierBinding.md) | Item modifier binding schema. Attaches a modifier group to exactly one menu item (optionally one of its variants) or menu set. |
| [AppliedModifier](type-aliases/AppliedModifier.md) | Applied modifier schema. Modifier selected on an order item. |
| [ModifierOptionView](type-aliases/ModifierOptionView.md) | Modifier option view schema. Option as hydrated into a menu item catalog view. |
| [ModifierGroupView](type-aliases/ModifierGroupView.md) | Modifier group view schema. Group as hydrated into a menu item catalog view, with binding overrides merged. |
| [ModifierGroupChannelMapping](type-aliases/ModifierGroupChannelMapping.md) | Modifier group channel mapping schema. Maps a modifier group to its ID on an external platform integration. |
| [ModifierOptionChannelMapping](type-aliases/ModifierOptionChannelMapping.md) | Modifier option channel mapping schema. Maps a modifier option to its ID on an external platform integration. |
| [CreateModifierOption](type-aliases/CreateModifierOption.md) | Schema for creating a new modifier option. Omits auto-generated and read-only fields; accepts an optional create-time placement. |
| [CreateModifierGroupOption](type-aliases/CreateModifierGroupOption.md) | Schema for an option created together with its modifier group. The parent group ID is assigned by the server. |
| [CreateModifierGroup](type-aliases/CreateModifierGroup.md) | Schema for creating a new modifier group together with its options. Omits auto-generated and read-only fields; accepts an optional create-time placement. |
| [CreateItemModifierBinding](type-aliases/CreateItemModifierBinding.md) | Schema for creating a new item modifier binding. Omits auto-generated and read-only fields; accepts an optional create-time placement. |
| [UpdateModifierOption](type-aliases/UpdateModifierOption.md) | Schema for updating an existing modifier option. All fields optional except id; omitted fields are left unchanged. |
| [UpdateModifierGroup](type-aliases/UpdateModifierGroup.md) | Schema for updating an existing modifier group. All fields optional except id; omitted fields are left unchanged. When `options` is provided, it replaces the group's options. |
| [UpdateItemModifierBinding](type-aliases/UpdateItemModifierBinding.md) | Schema for updating an existing item modifier binding. All fields optional except id; omitted fields are left unchanged. |
| [OrderAddress](type-aliases/OrderAddress.md) | Order address schema. Extends base address with delivery-specific instructions and map placement. |
| [AppliedDiscount](type-aliases/AppliedDiscount.md) | Applied discount schema. Captures a discount applied to an order with calculated amounts. |
| [AppliedPricingRule](type-aliases/AppliedPricingRule.md) | Applied pricing rule schema. Captures a pricing rule applied to an order with calculated adjustments. |
| [AppliedTax](type-aliases/AppliedTax.md) | Applied tax schema. Captures a tax applied to an order with calculated amounts. |
| [OrderPricing](type-aliases/OrderPricing.md) | Order pricing schema. Comprehensive pricing breakdown including subtotals, discounts, taxes, and fees. |
| [OrderCustomer](type-aliases/OrderCustomer.md) | Order customer schema. Customer contact details captured on an order. |
| [MenuItemDaypart](type-aliases/MenuItemDaypart.md) | Menu item daypart schema. Defines time-based availability windows for menu items. |
| [PricingRuleChannelMapping](type-aliases/PricingRuleChannelMapping.md) | Pricing rule channel mapping schema. Maps pricing rules to external platform pricing rule IDs. |
| [PricingRuleCommonCondition](type-aliases/PricingRuleCommonCondition.md) | Pricing rule common condition schema. Defines when a pricing rule should be applied based on time, day, customer, and channel. |
| [PricingRuleAction](type-aliases/PricingRuleAction.md) | Pricing rule action schema. Defines the price adjustment to apply when rule conditions are met. |
| [CategoryAttributeBinding](type-aliases/CategoryAttributeBinding.md) | Category attribute binding schema. Links categories to attribute definitions with category-specific settings. |
| [ProductAttributeValue](type-aliases/ProductAttributeValue.md) | Product attribute value schema. Stores actual attribute values for products. |
| [ProductCategoryChannelMapping](type-aliases/ProductCategoryChannelMapping.md) | Product category channel mapping schema. Maps categories to external platform identifiers. |
| [ProductChannelMapping](type-aliases/ProductChannelMapping.md) | Product channel mapping schema. Maps products to external platform identifiers. |
| [ProductAxisBindingInput](type-aliases/ProductAxisBindingInput.md) | Product axis binding input schema. Binds a product being created to an organization-level variant axis. |
| [ProductCategory](type-aliases/ProductCategory.md) | Product category schema. |
| [CreateProductCategory](type-aliases/CreateProductCategory.md) | Schema for creating a new product category. Omits auto-generated fields and draft status. |
| [UpdateProductCategory](type-aliases/UpdateProductCategory.md) | Schema for updating an existing product category. All fields optional except id (required). |
| [BusinessProduct](type-aliases/BusinessProduct.md) | Business product schema. |
| [CreateBusinessProduct](type-aliases/CreateBusinessProduct.md) | Schema for creating a new business product together with its variants. Omits auto-generated fields, the resolved category, draft status, and analytics. |
| [UpdateBusinessProduct](type-aliases/UpdateBusinessProduct.md) | Schema for updating an existing business product. All fields optional except id (required). Variants and axis bindings are accepted only at creation, not through a product update. |
| [ProductVariantDisplay](type-aliases/ProductVariantDisplay.md) | Product variant display schema. Extends base variant with computed stock status for UI rendering. |
| [ProductDisplay](type-aliases/ProductDisplay.md) | Product display schema. Extends base product with variants array and computed price range. |
| [ProductOrderItemBase](type-aliases/ProductOrderItemBase.md) | Base product order item schema (without id and productOrderId). Includes the server-owned `requiresAmount` snapshot; clients supply items through [CreateProductOrderItemSchema](variables/CreateProductOrderItemSchema.md), which omits it. |
| [ProductOrderItem](type-aliases/ProductOrderItem.md) | Product order item schema with IDs (for existing items). |
| [ProductOrder](type-aliases/ProductOrder.md) | Product order schema - for retail/product sales. |
| [CreateProductOrder](type-aliases/CreateProductOrder.md) | Schema for creating a new product order. Omits server-generated, server-owned and lifecycle fields and uses client items without IDs. Shipped/delivered dates are set through the status update; cancellation goes through the cancel operation. `paymentLinkRequested` is accepted only here. |
| [UpdateProductOrder](type-aliases/UpdateProductOrder.md) | Schema for updating an existing product order. All fields are optional except id. `paymentLinkRequested` is not accepted. `items`, when sent, replaces the order's items: each entry is either an existing item (with `id` and `productOrderId`) or a new item; server-owned item fields are not accepted. |
| [UpdateProductOrderStatus](type-aliases/UpdateProductOrderStatus.md) | Quick status update schema for product orders. |
| [CreateProductOrderItem](type-aliases/CreateProductOrderItem.md) | Product order item schema as a client supplies it on create. Omits the server-owned `requiresAmount` snapshot. |
| [ProductOrderCommercialTerms](type-aliases/ProductOrderCommercialTerms.md) | Commercial terms resolved by the server when the order is placed; never supplied by clients. |
| [ProductPricingRuleCondition](type-aliases/ProductPricingRuleCondition.md) | Product pricing rule condition schema. Extends common pricing conditions with product set targeting. |
| [ProductPricingRule](type-aliases/ProductPricingRule.md) | Product pricing rule schema. Defines promotional pricing logic applied to product orders. |
| [CreateProductPricingRule](type-aliases/CreateProductPricingRule.md) | Schema for creating a new product pricing rule. Omits auto-generated fields and draft status. |
| [UpdateProductPricingRule](type-aliases/UpdateProductPricingRule.md) | Schema for updating an existing product pricing rule. All fields optional except id (required). |
| [ProductSetItem](type-aliases/ProductSetItem.md) | Product set item schema. Represents a product included in a set with quantity and requirement specifications. |
| [ProductSetChannelMapping](type-aliases/ProductSetChannelMapping.md) | Product set channel mapping schema. Maps product sets to external platform identifiers. |
| [ProductSetSelector](type-aliases/ProductSetSelector.md) | Product set selector schema. Defines criteria for dynamically selecting products to include in a set. |
| [ProductSet](type-aliases/ProductSet.md) | Product set schema. Represents a bundle or set of products with configurable pricing and targeting. |
| [CreateProductSet](type-aliases/CreateProductSet.md) | Schema for creating a new product set. Omits auto-generated fields and draft status. |
| [UpdateProductSet](type-aliases/UpdateProductSet.md) | Schema for updating an existing product set. All fields optional except id (required). |
| [VariantAxisValue](type-aliases/VariantAxisValue.md) | Variant axis value schema. Represents a single selectable value within a variant axis. |
| [VariantAxisChannelMapping](type-aliases/VariantAxisChannelMapping.md) | Variant axis channel mapping schema. Maps variant axes to external platform identifiers. |
| [VariantAxis](type-aliases/VariantAxis.md) | Variant axis schema. Defines a dimension along which products can vary (e.g., Size, Color, Material). |
| [CreateVariantAxis](type-aliases/CreateVariantAxis.md) | Schema for creating a new variant axis. Omits auto-generated fields and draft status. |
| [UpdateVariantAxis](type-aliases/UpdateVariantAxis.md) | Schema for updating an existing variant axis. All fields optional except id (required). |
| [ProductVariantChannelMapping](type-aliases/ProductVariantChannelMapping.md) | Product variant channel mapping schema. Maps variants to external platform identifiers for multi-channel synchronization. |
| [ProductVariantDimensions](type-aliases/ProductVariantDimensions.md) | Variant dimensions schema. Physical length, width, and height for a product variant. |
| [ProductVariant](type-aliases/ProductVariant.md) | Product variant schema. Represents an individual SKU-level variant with axis value selections. |
| [CreateProductVariant](type-aliases/CreateProductVariant.md) | Schema for creating a new product variant. Omits auto-generated fields, draft status, and analytics (read model only). |
| [UpdateProductVariant](type-aliases/UpdateProductVariant.md) | Schema for updating an existing product variant. All fields optional except id (required). |
| [PropertyCategory](type-aliases/PropertyCategory.md) | Property category schema. Organizes properties into logical groups (e.g., Luxury Homes, Commercial Offices). |
| [CreatePropertyCategory](type-aliases/CreatePropertyCategory.md) | Schema for creating a new property category. |
| [UpdatePropertyCategory](type-aliases/UpdatePropertyCategory.md) | Schema for updating an existing property category. |
| [PropertyAddress](type-aliases/PropertyAddress.md) | Property address schema. Standalone address entity for property locations with verification support. |
| [CreatePropertyAddress](type-aliases/CreatePropertyAddress.md) | Schema for creating a new property address. |
| [UpdatePropertyAddress](type-aliases/UpdatePropertyAddress.md) | Schema for updating an existing property address. |
| [PropertyFeatures](type-aliases/PropertyFeatures.md) | Property features schema. Shared features across all property types. |
| [ResidentialDetails](type-aliases/ResidentialDetails.md) | Residential details schema. Details for houses, apartments, condos, townhouses, villas. |
| [CommercialDetails](type-aliases/CommercialDetails.md) | Commercial details schema. Details for office, retail, warehouse, industrial properties. |
| [LandDetails](type-aliases/LandDetails.md) | Land details schema. Details for lots, farms, and acreage properties. |
| [Property](type-aliases/Property.md) | Property schema. Main property listing with pricing, details, and type-specific information. |
| [CreateProperty](type-aliases/CreateProperty.md) | Schema for creating a new property. |
| [UpdateProperty](type-aliases/UpdateProperty.md) | Schema for updating an existing property. |
| [PropertyInquiry](type-aliases/PropertyInquiry.md) | Property Inquiry schema. Tracks customer inquiries about properties with viewing and follow-up management. |
| [CreatePropertyInquiry](type-aliases/CreatePropertyInquiry.md) | Schema for creating a new property inquiry. |
| [UpdatePropertyInquiry](type-aliases/UpdatePropertyInquiry.md) | Schema for updating an existing property inquiry. All fields optional except id (required); omitted fields are left unchanged. |
| [UpdatePropertyInquiryStatus](type-aliases/UpdatePropertyInquiryStatus.md) | Schema for quick status update on property inquiry. |
| [RentalUnitCondition](type-aliases/RentalUnitCondition.md) | Rental unit condition schema. Captures a condition inspection snapshot at pickup or return. |
| [RentalAssignment](type-aliases/RentalAssignment.md) | Rental assignment schema. Records the physical rental unit assigned to a rental reservation. |
| [RoomAssignment](type-aliases/RoomAssignment.md) | Room assignment schema. Records the physical room instance assigned to a room reservation. |
| [TableAssignment](type-aliases/TableAssignment.md) | Table assignment schema. Records the physical table instance assigned to a table reservation. |
| [CreateFloorPlanTablePlacementInput](type-aliases/CreateFloorPlanTablePlacementInput.md) | - |
| [CreateFloorPlanSectionInput](type-aliases/CreateFloorPlanSectionInput.md) | - |
| [CreateFloorPlanDefinition](type-aliases/CreateFloorPlanDefinition.md) | - |
| [FloorPlanDefinition](type-aliases/FloorPlanDefinition.md) | - |
| [MaintenanceBlockChannelMapping](type-aliases/MaintenanceBlockChannelMapping.md) | Maintenance block channel mapping schema. Maps a maintenance block to its resource-block ID in a connected business integration. |
| [MaintenanceBlock](type-aliases/MaintenanceBlock.md) | Maintenance block schema. Represents a time period when a reservable resource instance is unavailable. |
| [CreateMaintenanceBlock](type-aliases/CreateMaintenanceBlock.md) | Schema for creating a new maintenance block. Omits auto-generated fields. |
| [UpdateMaintenanceBlock](type-aliases/UpdateMaintenanceBlock.md) | Schema for updating an existing maintenance block. All fields optional except id. |
| [RentalReservationPayment](type-aliases/RentalReservationPayment.md) | Rental reservation payment schema. Captures rental charge and security deposit state for a rental booking. |
| [RentalHourlyPricingSnapshot](type-aliases/RentalHourlyPricingSnapshot.md) | Hourly rental pricing snapshot schema. Captures an hourly-priced rental calculation at booking time. |
| [RentalFixedPricingSnapshot](type-aliases/RentalFixedPricingSnapshot.md) | Fixed-option rental pricing snapshot schema. Captures the fixed-price option selected at booking time. |
| [RentalPricingSnapshot](type-aliases/RentalPricingSnapshot.md) | Rental pricing snapshot schema. Discriminated union of the hourly and fixed-option booking-time pricing calculations. |
| [ChecklistCompletion](type-aliases/ChecklistCompletion.md) | Checklist completion schema. Tracks completion of checklist items defined on Resource.checklistTemplate. |
| [WaiverRef](type-aliases/WaiverRef.md) | Waiver reference schema. Captures waiver document status for rental reservations that require signed waivers. |
| [IDRef](type-aliases/IDRef.md) | Identity verification reference schema. Captures the external identity verification record for a rental reservation. |
| [RentalReservation](type-aliases/RentalReservation.md) | Rental reservation schema. Represents a time-bounded rental booking with pricing, payment, waiver, and inspection state. |
| [CreateRentalReservation](type-aliases/CreateRentalReservation.md) | Schema for creating a new rental reservation. Omits auto-generated and server-managed fields (creation origin, payment status, amount paid) and requires a pricing snapshot. |
| [UpdateRentalReservation](type-aliases/UpdateRentalReservation.md) | Schema for updating an existing rental reservation. All fields optional except id; omitted fields are left unchanged. A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted. |
| [RentalReAssignment](type-aliases/RentalReAssignment.md) | Schema for reassigning a rental reservation to a different rental instance. |
| [RoomReservationGroup](type-aliases/RoomReservationGroup.md) | - |
| [CreateRoomReservationGroup](type-aliases/CreateRoomReservationGroup.md) | - |
| [UpdateRoomReservationGroup](type-aliases/UpdateRoomReservationGroup.md) | - |
| [RoomReservationGroupMember](type-aliases/RoomReservationGroupMember.md) | - |
| [CreateRoomReservationGroupMember](type-aliases/CreateRoomReservationGroupMember.md) | - |
| [ReplaceRoomReservationGroupMembers](type-aliases/ReplaceRoomReservationGroupMembers.md) | - |
| [RoomReservationOccupant](type-aliases/RoomReservationOccupant.md) | - |
| [CreateRoomReservationOccupant](type-aliases/CreateRoomReservationOccupant.md) | - |
| [RoomReservationOccupantInput](type-aliases/RoomReservationOccupantInput.md) | - |
| [ReplaceRoomReservationOccupants](type-aliases/ReplaceRoomReservationOccupants.md) | - |
| [RoomRatePerNight](type-aliases/RoomRatePerNight.md) | Room rate per night schema. Captures the nightly rate snapshot for a room reservation. |
| [RoomStayPriceChoice](type-aliases/RoomStayPriceChoice.md) | Room stay price choice schema. What staff set on the price of a booked stay. Never stored: the stay is priced from it. |
| [RoomReservation](type-aliases/RoomReservation.md) | Room reservation schema. Represents a lodging reservation with check-in/check-out dates and nightly pricing. |
| [CreateRoomReservation](type-aliases/CreateRoomReservation.md) | Schema for creating a new room reservation. Omits auto-generated and server-managed fields (creation origin, payment status, amount paid). |
| [UpdateRoomReservation](type-aliases/UpdateRoomReservation.md) | Schema for updating an existing room reservation. All fields optional except id; omitted fields are left unchanged. A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted. nightlyRate and discountRuleId set the price of the booked stay and are not returned as fields; the reservation's ratePerNight and pricing carry the result. The API refuses them once the stay has a payment, where an external system manages room prices, and for a discount the stay does not qualify for. |
| [RoomReAssignment](type-aliases/RoomReAssignment.md) | Schema for reassigning a room reservation to a different room instance. |
| [TableStatus](type-aliases/TableStatus.md) | - |
| [SeatWalkIn](type-aliases/SeatWalkIn.md) | - |
| [SeatParty](type-aliases/SeatParty.md) | - |
| [SeatPartyRequest](type-aliases/SeatPartyRequest.md) | - |
| [SeatedTab](type-aliases/SeatedTab.md) | - |
| [SeatPartyResult](type-aliases/SeatPartyResult.md) | - |
| [JoinWaitlistRequest](type-aliases/JoinWaitlistRequest.md) | - |
| [TableOutOfServiceRequest](type-aliases/TableOutOfServiceRequest.md) | - |
| [RestoreTableResult](type-aliases/RestoreTableResult.md) | - |
| [FloorTableView](type-aliases/FloorTableView.md) | - |
| [FloorSectionView](type-aliases/FloorSectionView.md) | - |
| [FloorView](type-aliases/FloorView.md) | - |
| [Point2D](type-aliases/Point2D.md) | Two-dimensional point schema. Uses the same coordinate system as table placement x/y values. |
| [SectionGeometry](type-aliases/SectionGeometry.md) | Section geometry schema. Supports automatic, rectangular, and polygon-based section boundaries. |
| [TablePlacement](type-aliases/TablePlacement.md) | Table placement schema. Represents a physical table's position and seating constraints within a floor plan section. |
| [Section](type-aliases/Section.md) | Section schema. Represents a named seating area within a floor plan, including its tables and boundary geometry. |
| [CreateSection](type-aliases/CreateSection.md) | Schema for creating a new floor plan section. Omits auto-generated fields. |
| [UpdateSection](type-aliases/UpdateSection.md) | Schema for updating an existing floor plan section. All fields optional except id. |
| [RentalLateFeePolicy](type-aliases/RentalLateFeePolicy.md) | Rental late fee policy schema. One fixed fee assessed when a rental is returned after its scheduled end plus the grace period. A supplied policy replaces the whole policy; an absent or disabled policy assesses no fee. |
| [TableReservationSettings](type-aliases/TableReservationSettings.md) | Table reservation settings schema. Configures customer limits, catalog visibility, slot duration, turnover, party limits, booking window, table holds, and waitlist for table reservations. |
| [RoomReservationSettings](type-aliases/RoomReservationSettings.md) | Room reservation settings schema. Configures customer limits, catalog visibility, stay length, check-in/check-out defaults, booking window, seasons, and who manages prices for room reservations. |
| [RentalReservationSettings](type-aliases/RentalReservationSettings.md) | Rental reservation settings schema. Configures late fees, customer limits, catalog visibility, waiver requirements, identity verification, and deposits. Rental pricing is defined on each rental resource. |
| [UpdateTableReservationSettings](type-aliases/UpdateTableReservationSettings.md) | Partial table reservation settings update. Omitted fields are left unchanged; no defaults are applied. |
| [UpdateRoomReservationSettings](type-aliases/UpdateRoomReservationSettings.md) | Partial room reservation settings update. Omitted fields are left unchanged; no defaults are applied. |
| [UpdateRentalReservationSettings](type-aliases/UpdateRentalReservationSettings.md) | Partial rental reservation settings update. Omitted fields are left unchanged; no defaults are applied. |
| [ReservationSettings](type-aliases/ReservationSettings.md) | Reservation settings schema. Stores organization-wide or location-level reservation configuration for table, room, and rental bookings. |
| [CreateReservationSettings](type-aliases/CreateReservationSettings.md) | Schema for creating reservation settings. Omits auto-generated fields and the read-only catalog external master. |
| [UpdateReservationSettings](type-aliases/UpdateReservationSettings.md) | Schema for updating reservation settings. All fields optional except id. Supplied table, room, and rental sections are partial: omitted nested fields are left unchanged and no defaults are applied. |
| [ReservationLocalDate](type-aliases/ReservationLocalDate.md) | Reservation local date schema. Validates business-local dates in YYYY-MM-DD format. |
| [ReservationTimeOfDayValue](type-aliases/ReservationTimeOfDayValue.md) | Reservation time-of-day value schema. Validates human-readable 12-hour local times such as "9:30 AM". |
| [TableReservationSlotQueryRequest](type-aliases/TableReservationSlotQueryRequest.md) | Table reservation slot query request schema. Requests candidate table reservation slots for a business-local date. |
| [RoomReservationSlotQueryRequest](type-aliases/RoomReservationSlotQueryRequest.md) | Room reservation slot query request schema. Requests candidate room stay slots for a business-local check-in date. To price a change of a booked stay before saving it, name the stay in `excludeReservationId`; `nightlyRate` and `discountRuleId` are accepted only with it. |
| [RentalReservationSlotQueryRequest](type-aliases/RentalReservationSlotQueryRequest.md) | Rental reservation slot query request schema. Requests candidate rental slots for one rental resource. The return time is calculated from the resource's pricing: give `durationMinutes` for hourly pricing or `pricingOptionId` for fixed-option pricing — exactly one of the two. |
| [ReservationCandidateSlot](type-aliases/ReservationCandidateSlot.md) | Reservation candidate slot schema. Shared time-of-day window model for table availability candidates. |
| [RoomStayDiscountOption](type-aliases/RoomStayDiscountOption.md) | Room stay discount option schema. A discount rule a booked stay qualifies for. |
| [RoomCandidateSlot](type-aliases/RoomCandidateSlot.md) | Room candidate slot schema. Date-range model for room availability candidates measured in nights. |
| [RentalCandidateSlot](type-aliases/RentalCandidateSlot.md) | Rental candidate slot schema. Hybrid model supporting both intra-day time windows and multi-day date ranges. |
| [TableReservationSlotQueryResponse](type-aliases/TableReservationSlotQueryResponse.md) | Table reservation slot query response schema. Returns generated table slot candidates for the requested date. |
| [RoomReservationSlotQueryResponse](type-aliases/RoomReservationSlotQueryResponse.md) | Room reservation slot query response schema. Returns generated room slot candidates for the requested stay. |
| [RentalReservationSlotQueryResponse](type-aliases/RentalReservationSlotQueryResponse.md) | Rental reservation slot query response schema. Returns generated rental slot candidates for the requested period. |
| [ReservationSlotQueryResponse](type-aliases/ReservationSlotQueryResponse.md) | Reservation slot query response schema. Discriminated union of supported slot query response types. |
| [CanvasDimensions](type-aliases/CanvasDimensions.md) | Canvas dimensions schema. Defines the coordinate space used for floor plan rendering. |
| [FloorPlan](type-aliases/FloorPlan.md) | Floor plan schema. Represents a table layout canvas for a reservable business location. |
| [CreateFloorPlan](type-aliases/CreateFloorPlan.md) | Schema for creating a new floor plan. Omits auto-generated fields. |
| [UpdateFloorPlan](type-aliases/UpdateFloorPlan.md) | Schema for updating an existing floor plan. All fields optional except id. |
| [TableReservation](type-aliases/TableReservation.md) | Table reservation schema. Represents a reservation for a table-based venue such as a restaurant. |
| [CreateTableReservation](type-aliases/CreateTableReservation.md) | Schema for creating a new table reservation. Omits auto-generated and server-managed fields (creation origin, payment status, seated tab). |
| [UpdateTableReservation](type-aliases/UpdateTableReservation.md) | Schema for updating an existing table reservation. All fields optional except id; omitted fields are left unchanged. A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted. |
| [TableReAssignment](type-aliases/TableReAssignment.md) | Schema for reassigning a table reservation to a different table instance. |
| [ResourceCategoryChannelMapping](type-aliases/ResourceCategoryChannelMapping.md) | Resource category channel mapping schema. Maps a reservation resource category to its ID in a connected business integration. |
| [ResourceCategory](type-aliases/ResourceCategory.md) | Resource category schema. Groups reservation resources by type, location, channel mapping, and display order. |
| [CreateResourceCategory](type-aliases/CreateResourceCategory.md) | Schema for creating a new resource category. Omits auto-generated fields. |
| [UpdateResourceCategory](type-aliases/UpdateResourceCategory.md) | Schema for updating an existing resource category. All fields optional except id. |
| [ResourceInstanceAttribute](type-aliases/ResourceInstanceAttribute.md) | Resource instance attribute schema. Stores flexible key/value attributes on physical reservation inventory. |
| [ResourceInstanceChannelMapping](type-aliases/ResourceInstanceChannelMapping.md) | Resource instance channel mapping schema. Maps a physical resource instance to its ID in a connected business integration. |
| [ResourceInstance](type-aliases/ResourceInstance.md) | Resource instance schema. Represents a physical table, room, rental unit, or other reservable unit. |
| [CreateResourceInstance](type-aliases/CreateResourceInstance.md) | Schema for creating a new resource instance. Omits auto-generated fields. |
| [UpdateResourceInstance](type-aliases/UpdateResourceInstance.md) | Schema for updating an existing resource instance. All fields optional except id; omitted fields are left unchanged. |
| [ChecklistTemplateItem](type-aliases/ChecklistTemplateItem.md) | Checklist template item schema. Defines a pickup or return inspection item used by rental reservations. |
| [ResourceChannelMapping](type-aliases/ResourceChannelMapping.md) | Resource channel mapping schema. Maps a reservation resource to its ID in a connected business integration. |
| [Resource](type-aliases/Resource.md) | Resource schema. Defines a reservable resource category such as a table type, room type, or rental item type. |
| [CreateResource](type-aliases/CreateResource.md) | Schema for creating a new reservation resource. |
| [UpdateResource](type-aliases/UpdateResource.md) | Schema for updating an existing reservation resource. All fields optional except id. Physical instances are managed through the resource instance schemas, so instances are neither created nor relinked by a resource update. The supplied capacity, pricing, and deposit fields are checked against each other and the supplied resource type. |
| [ResourceCapacity](type-aliases/ResourceCapacity.md) | Resource capacity schema. Discriminated union of mode-specific reservation capacity models. |
| [ResourcePricingStrategy](type-aliases/ResourcePricingStrategy.md) | Resource pricing strategy schema. Discriminated union of supported reservation pricing models. |
| [RentalHourlyPricing](type-aliases/RentalHourlyPricing.md) | Hourly rental pricing schema. Prices a rental by the hour within a minimum, optional maximum, and booking increment. |
| [RentalFixedPriceOption](type-aliases/RentalFixedPriceOption.md) | Fixed-price rental option schema. One fixed-duration price a customer can choose, such as "Half Day". |
| [RentalFixedPricing](type-aliases/RentalFixedPricing.md) | Fixed rental pricing schema. Prices a rental with one or more fixed-duration options. |
| [RentalPricing](type-aliases/RentalPricing.md) | Rental pricing schema. Discriminated union of the pricing models available to rental resources. |
| [ResourceInstanceRef](type-aliases/ResourceInstanceRef.md) | - |
| [ResourceCatalogBootstrapReferenceKey](type-aliases/ResourceCatalogBootstrapReferenceKey.md) | - |
| [ResourceCatalogBootstrapCategory](type-aliases/ResourceCatalogBootstrapCategory.md) | - |
| [ResourceCatalogBootstrapProposal](type-aliases/ResourceCatalogBootstrapProposal.md) | - |
| [CreateResourceCatalogBootstrapPlan](type-aliases/CreateResourceCatalogBootstrapPlan.md) | - |
| [ResourceCatalogBootstrapResult](type-aliases/ResourceCatalogBootstrapResult.md) | - |
| [RoomInventoryCalendar](type-aliases/RoomInventoryCalendar.md) | - |
| [CreateRoomInventoryCalendar](type-aliases/CreateRoomInventoryCalendar.md) | - |
| [UpdateRoomInventoryCalendar](type-aliases/UpdateRoomInventoryCalendar.md) | - |
| [ReplaceRoomInventoryCalendar](type-aliases/ReplaceRoomInventoryCalendar.md) | - |
| [RoomNightRangeQuery](type-aliases/RoomNightRangeQuery.md) | Room night range query schema. A range of nights for one or all room types at a location. |
| [RoomNightlyPriceInput](type-aliases/RoomNightlyPriceInput.md) | Room nightly price input schema. The price and rules to save for one night. |
| [SaveRoomNightlyPrices](type-aliases/SaveRoomNightlyPrices.md) | Save room nightly prices schema. Replaces one room type's prices and rules for a range of nights. A night of the range left out of `nights` returns to the weekday price with no rules. |
| [RoomNightlyPrice](type-aliases/RoomNightlyPrice.md) | Room nightly price schema. The price and rules in effect for one night. |
| [RoomTypeNightlyPrices](type-aliases/RoomTypeNightlyPrices.md) | Room type nightly prices schema. |
| [RoomNightlyPriceCalendar](type-aliases/RoomNightlyPriceCalendar.md) | Room nightly price calendar schema. Nightly room prices and rules for a location. |
| [SellableRoomRate](type-aliases/SellableRoomRate.md) | Sellable room rate schema. An imported rate the merchant can choose to sell while an external system manages prices. |
| [RoomPriceManagementView](type-aliases/RoomPriceManagementView.md) | Room price management view schema. Who manages room prices at a location. Read-only; change it through the room reservation settings. |
| [RoomOccupancyRate](type-aliases/RoomOccupancyRate.md) | - |
| [RoomRateRestrictions](type-aliases/RoomRateRestrictions.md) | - |
| [RoomRateCalendar](type-aliases/RoomRateCalendar.md) | - |
| [CreateRoomRateCalendar](type-aliases/CreateRoomRateCalendar.md) | - |
| [UpdateRoomRateCalendar](type-aliases/UpdateRoomRateCalendar.md) | - |
| [RoomRateCalendarWindow](type-aliases/RoomRateCalendarWindow.md) | - |
| [ReplaceRoomRateCalendar](type-aliases/ReplaceRoomRateCalendar.md) | - |
| [RoomRatePlanResourceBinding](type-aliases/RoomRatePlanResourceBinding.md) | - |
| [CreateRoomRatePlanResourceBinding](type-aliases/CreateRoomRatePlanResourceBinding.md) | - |
| [RoomRatePlanResourceBindingInput](type-aliases/RoomRatePlanResourceBindingInput.md) | - |
| [RoomRatePlanChannelMapping](type-aliases/RoomRatePlanChannelMapping.md) | - |
| [RoomRatePlan](type-aliases/RoomRatePlan.md) | - |
| [CreateRoomRatePlan](type-aliases/CreateRoomRatePlan.md) | - |
| [UpdateRoomRatePlan](type-aliases/UpdateRoomRatePlan.md) | - |
| [RoomSeason](type-aliases/RoomSeason.md) | Room season schema. A named stretch of dates whose nightly room prices are a percent above or below the weekday price. |
| [DynamicFieldValue](type-aliases/DynamicFieldValue.md) | Schema for dynamic field value types. Accepts any value type to support the various DynamicFieldType values (text, number, boolean, date, select options, etc.) |
| [AppointmentAdditionalInfo](type-aliases/AppointmentAdditionalInfo.md) | Appointment Additional Info schema. Stores dynamic field values captured during appointment booking. |
| [CreateAppointmentAdditionalInfo](type-aliases/CreateAppointmentAdditionalInfo.md) | Schema for creating appointment additional info. Omits auto-generated fields. |
| [UpdateAppointmentAdditionalInfo](type-aliases/UpdateAppointmentAdditionalInfo.md) | Schema for updating appointment additional info. All fields optional except id (required). |
| [AppointmentFieldConfig](type-aliases/AppointmentFieldConfig.md) | Appointment Field Config schema. Organization-level field library for appointment booking forms. |
| [AppointmentFieldConfigChannelMapping](type-aliases/AppointmentFieldConfigChannelMapping.md) | Per-integration external appointment field config ID mapping. |
| [CreateAppointmentFieldConfig](type-aliases/CreateAppointmentFieldConfig.md) | Schema for creating an appointment field config. Omits auto-generated fields. |
| [UpdateAppointmentFieldConfig](type-aliases/UpdateAppointmentFieldConfig.md) | Schema for updating an appointment field config. All fields optional except id (required). |
| [ServiceDateRange](type-aliases/ServiceDateRange.md) | Service date range schema. Defines seasonal availability or blackout periods. |
| [ServiceAvailability](type-aliases/ServiceAvailability.md) | Service availability schema. Configures when a service is available for booking. |
| [ServiceAppointmentFieldConfig](type-aliases/ServiceAppointmentFieldConfig.md) | Service-level appointment field configuration (embedded). Inherits from organization-level config and allows service-specific customization. |
| [ServiceCategoryChannelMapping](type-aliases/ServiceCategoryChannelMapping.md) | Per-integration external service category ID mapping. |
| [ServiceChannelMapping](type-aliases/ServiceChannelMapping.md) | Per-integration external service ID mapping. |
| [ServiceCategory](type-aliases/ServiceCategory.md) | Service Category schema. Groups related services for organization and display. |
| [CreateServiceCategory](type-aliases/CreateServiceCategory.md) | Schema for creating a new service category. Omits auto-generated and server-managed fields. |
| [UpdateServiceCategory](type-aliases/UpdateServiceCategory.md) | Schema for updating an existing service category. All fields optional except id (required). |
| [BusinessService](type-aliases/BusinessService.md) | Business Service Configuration schema. Defines a service offering with pricing, scheduling, and booking rules. |
| [CreateBusinessService](type-aliases/CreateBusinessService.md) | Schema for creating a new business service. Omits auto-generated and server-managed fields. |
| [UpdateBusinessService](type-aliases/UpdateBusinessService.md) | Schema for updating an existing business service. All fields optional except id (required). |
| [ServiceDurationSegments](type-aliases/ServiceDurationSegments.md) | Service duration segments schema. Breaks down service time into distinct phases. |
| [AppointmentPricing](type-aliases/AppointmentPricing.md) | Appointment pricing schema. The order pricing breakdown plus whether the amount is still an estimate. |
| [ServiceAppointment](type-aliases/ServiceAppointment.md) | Service Appointment schema. Represents a scheduled appointment for a service. |
| [CreateServiceAppointment](type-aliases/CreateServiceAppointment.md) | Schema for creating a new service appointment. Omits auto-generated fields, the platform-managed creation origin, event venue, payment status and check-in, and cancelReason (set during cancellation). |
| [UpdateServiceAppointment](type-aliases/UpdateServiceAppointment.md) | Schema for updating an existing service appointment. All fields optional except id (required). Includes cancelReason for cancellation updates. paymentLinkRequested applies only when the appointment is created. |
| [ServiceAppointmentCheckIn](type-aliases/ServiceAppointmentCheckIn.md) | An appointment's check-in; null until the attendee has checked in. Set by the platform through check-in only; read-only. |
| [ServiceCheckInSettings](type-aliases/ServiceCheckInSettings.md) | When and how a class or service accepts check-in. Absent settings use the defaults. |
| [ServiceEventVenue](type-aliases/ServiceEventVenue.md) | Service event venue schema. |
| [ServiceEventPublication](type-aliases/ServiceEventPublication.md) | One existing dated occurrence selected for customer-facing event discovery. |
| [ServiceLocationConfig](type-aliases/ServiceLocationConfig.md) | Service Location Configuration schema. Location-specific availability and overrides for a business service. |
| [CreateServiceLocationConfig](type-aliases/CreateServiceLocationConfig.md) | Schema for creating a new service location configuration. Omits auto-generated and server-managed fields. |
| [UpdateServiceLocationConfig](type-aliases/UpdateServiceLocationConfig.md) | Schema for updating an existing service location configuration. All fields optional except id (required); omitted fields, including those with a default on create, are left unchanged. |
| [ServicePerson](type-aliases/ServicePerson.md) | Service Person schema. Represents a staff member or provider who can perform services. |
| [ServicePersonChannelMapping](type-aliases/ServicePersonChannelMapping.md) | Per-integration external service person ID mapping. |
| [CreateServicePerson](type-aliases/CreateServicePerson.md) | Schema for creating a new service person. Omits auto-generated fields. |
| [UpdateServicePerson](type-aliases/UpdateServicePerson.md) | Schema for updating an existing service person. All fields optional except id (required). |
| [ServicePricingRuleCondition](type-aliases/ServicePricingRuleCondition.md) | Service pricing rule condition schema. Extends common pricing conditions with service-specific targeting. |
| [ServicePricingRule](type-aliases/ServicePricingRule.md) | Service Pricing Rule schema. Defines a pricing rule for service-based pricing adjustments. |
| [CreateServicePricingRule](type-aliases/CreateServicePricingRule.md) | Schema for creating a new service pricing rule. Omits auto-generated and server-managed fields, includes optional placement for ordering. |
| [UpdateServicePricingRule](type-aliases/UpdateServicePricingRule.md) | Schema for updating an existing service pricing rule. All fields optional except id (required). |
| [ServiceProvider](type-aliases/ServiceProvider.md) | Service Provider join schema. Links services to providers with optional price/duration overrides. |
| [CreateServiceProvider](type-aliases/CreateServiceProvider.md) | Schema for creating a new service provider assignment. Omits auto-generated fields. |
| [UpdateServiceProvider](type-aliases/UpdateServiceProvider.md) | Schema for updating an existing service provider assignment. All fields optional except id (required). |
| [RecurringServiceScheduleEntry](type-aliases/RecurringServiceScheduleEntry.md) | Recurring timetable entry. |
| [SingleServiceEventScheduleEntry](type-aliases/SingleServiceEventScheduleEntry.md) | One-off dated event entry. |
| [ServiceScheduleException](type-aliases/ServiceScheduleException.md) | Date-specific cancellation or override of a recurring timetable entry. Omitting providerId or serviceProviderId inherits the entry's value. |
| [FlexibleAppointmentScheduling](type-aliases/FlexibleAppointmentScheduling.md) | Flexible appointment scheduling: slots come from provider and business availability. |
| [RecurringTimetableScheduling](type-aliases/RecurringTimetableScheduling.md) | Recurring timetable scheduling. Entry IDs are unique; each exception references an existing entry, and at most one exception exists per entry and local date. |
| [SingleEventScheduling](type-aliases/SingleEventScheduling.md) | Single-event scheduling. Event IDs are unique. |
| [ServiceSchedulingConfiguration](type-aliases/ServiceSchedulingConfiguration.md) | Service scheduling configuration, discriminated by `mode`. |
| [LocalDate](type-aliases/LocalDate.md) | Local date format schema (YYYY-MM-DD). |
| [Timezone](type-aliases/Timezone.md) | Timezone identifier schema. |
| [TimeOfDayValue](type-aliases/TimeOfDayValue.md) | Time of day value schema (h:mm AM/PM format). |
| [ServiceSlotQueryRequest](type-aliases/ServiceSlotQueryRequest.md) | Service slot query request schema. Used to request available appointment slots for a service. |
| [ServiceCandidateSlot](type-aliases/ServiceCandidateSlot.md) | Service candidate slot schema. Represents an available time slot for booking. |
| [ServiceSlotQueryResponse](type-aliases/ServiceSlotQueryResponse.md) | Service slot query response schema. Contains available slots for the requested date. |
| [ServiceProviderTimeOffRecurrence](type-aliases/ServiceProviderTimeOffRecurrence.md) | Recurrence rule for recurring time off. Defines which days of the week the time off applies. |
| [ServiceProviderTimeOff](type-aliases/ServiceProviderTimeOff.md) | Service Provider Time Off schema. Represents a time period when a provider is unavailable for appointments. |
| [CreateServiceProviderTimeOff](type-aliases/CreateServiceProviderTimeOff.md) | Schema for creating a new service provider time off record. Omits auto-generated fields. |
| [UpdateServiceProviderTimeOff](type-aliases/UpdateServiceProviderTimeOff.md) | Schema for updating an existing service provider time off record. All fields optional except id (required). |
| [TaxRuleChannelMapping](type-aliases/TaxRuleChannelMapping.md) | Tax rule channel mapping schema. Maps tax rules to external platform tax IDs. |
| [TaxRule](type-aliases/TaxRule.md) | - |
| [CreateTaxRule](type-aliases/CreateTaxRule.md) | Schema for creating a new tax rule. Omits auto-generated fields. Zod drops refinements on omit/partial, so the rate and effective-window rules are applied again here. |
| [UpdateTaxRule](type-aliases/UpdateTaxRule.md) | Schema for updating an existing tax rule. All fields optional except id. An update carries only the fields it changes, so the rate and effective-window rules are checked by the service against the stored rule with the change applied. |

## Variables

| Variable | Description |
| ------ | ------ |
| [ServiceBookingRulesSchema](variables/ServiceBookingRulesSchema.md) | Service booking rules schema. Configures online booking availability, customer restrictions, and cancellation policies. |
| [BusinessLocationChannelMappingSchema](variables/BusinessLocationChannelMappingSchema.md) | Per-integration external location ID mapping. |
| [BusinessLocationAppointmentSettingsSchema](variables/BusinessLocationAppointmentSettingsSchema.md) | Appointment settings for a location. |
| [BusinessLocationProductOrderSettingsSchema](variables/BusinessLocationProductOrderSettingsSchema.md) | Product order settings for a location. |
| [BusinessLocationInDiningOrderSettingsSchema](variables/BusinessLocationInDiningOrderSettingsSchema.md) | In-dining order settings for a location. Independent policy for customer-created dining orders; staff table tabs do not use this allowance. |
| [BusinessLocationMenuOrderSettingsSchema](variables/BusinessLocationMenuOrderSettingsSchema.md) | Menu order settings for a location. |
| [BusinessLocationPropertySettingsSchema](variables/BusinessLocationPropertySettingsSchema.md) | Property catalog settings for a location. |
| [BusinessLocationCheckInSettingsSchema](variables/BusinessLocationCheckInSettingsSchema.md) | Class check-in settings for a location. Self check-in from the customer portal is accepted only from a device within `selfCheckInRadiusMeters` of the location's `coordinates`; a location without coordinates never offers it. |
| [GeoCoordinatesSchema](variables/GeoCoordinatesSchema.md) | Zod schema for geographic coordinates. |
| [BusinessLocationSchema](variables/BusinessLocationSchema.md) | Zod schema for Business Location validation. |
| [CreateBusinessLocationSchema](variables/CreateBusinessLocationSchema.md) | Zod schema for creating a new business location. |
| [UpdateBusinessLocationSchema](variables/UpdateBusinessLocationSchema.md) | Zod schema for updating an existing business location. |
| [CustomerGroupChannelMappingSchema](variables/CustomerGroupChannelMappingSchema.md) | Per-integration external customer group ID mapping. |
| [CustomerGroupSchema](variables/CustomerGroupSchema.md) | Customer Group schema. Groups customers for pricing tiers, discounts, and payment terms. |
| [CreateCustomerGroupSchema](variables/CreateCustomerGroupSchema.md) | Schema for creating a new customer group. Omits auto-generated fields. |
| [UpdateCustomerGroupSchema](variables/UpdateCustomerGroupSchema.md) | Schema for updating an existing customer group. All fields optional except id (required). |
| [CustomerEmergencyContactSchema](variables/CustomerEmergencyContactSchema.md) | Emergency contact for a customer. |
| [CustomerChannelMappingSchema](variables/CustomerChannelMappingSchema.md) | Per-integration external customer ID mapping. |
| [CustomerSchema](variables/CustomerSchema.md) | Customer schema. Individual customer record with contact info and preferences. |
| [CreateCustomerSchema](variables/CreateCustomerSchema.md) | Schema for creating a new customer. Omits auto-generated fields and the server-managed verification, anonymization, and resolution state. |
| [UpdateCustomerSchema](variables/UpdateCustomerSchema.md) | Schema for updating an existing customer. All fields optional except id (required). |
| [ShippingAddressSchema](variables/ShippingAddressSchema.md) | Shipping Address schema. Customer shipping address record with delivery details. |
| [CreateShippingAddressSchema](variables/CreateShippingAddressSchema.md) | Schema for creating a new shipping address. Omits auto-generated fields. |
| [UpdateShippingAddressSchema](variables/UpdateShippingAddressSchema.md) | Schema for updating an existing shipping address. All fields optional except id (required). |
| [DiscountRuleChannelMappingSchema](variables/DiscountRuleChannelMappingSchema.md) | Discount rule channel mapping schema. Maps discount rules to external platform discount IDs. |
| [DiscountRuleSchema](variables/DiscountRuleSchema.md) | Discount rule schema. Defines discount configurations for orders including percentage and fixed amount discounts. |
| [CreateDiscountRuleSchema](variables/CreateDiscountRuleSchema.md) | Schema for creating a new discount rule. Omits auto-generated fields. |
| [UpdateDiscountRuleSchema](variables/UpdateDiscountRuleSchema.md) | Schema for updating an existing discount rule. All fields optional except id. Fields that carry a default on create (scope, type, currency, catalogScope, firstOrderOnly, isStackable, priority, isActive) accept a value but not null. Display placement is set on create only. |
| [MenuItemCatalogSchema](variables/MenuItemCatalogSchema.md) | Menu item catalog schema. Menu item with its variants, price range, and modifier groups. Carries every [BusinessMenuItemSchema](variables/BusinessMenuItemSchema.md) field, including `requiresAmount` and `taxRuleIds`. |
| [MenuCategoryChannelMappingSchema](variables/MenuCategoryChannelMappingSchema.md) | Menu category channel mapping schema. Maps a menu category to its ID on an external platform integration. |
| [MenuItemChannelMappingSchema](variables/MenuItemChannelMappingSchema.md) | Menu item channel mapping schema. Maps a menu item to its ID on an external platform integration. |
| [MenuCategorySchema](variables/MenuCategorySchema.md) | Menu category schema. Categories for organizing menu items (e.g., Appetizers, Main Course, Desserts). |
| [BusinessMenuItemSchema](variables/BusinessMenuItemSchema.md) | Business menu item schema. Individual menu items available for ordering. Prices are set on the item's variants. |
| [CreateMenuCategorySchema](variables/CreateMenuCategorySchema.md) | Schema for creating a new menu category. Omits auto-generated and read-only fields; accepts an optional create-time placement. |
| [UpdateMenuCategorySchema](variables/UpdateMenuCategorySchema.md) | Schema for updating an existing menu category. All fields optional except id; omitted fields are left unchanged. |
| [CreateBusinessMenuItemSchema](variables/CreateBusinessMenuItemSchema.md) | Schema for creating a new business menu item together with its variants. |
| [UpdateBusinessMenuItemSchema](variables/UpdateBusinessMenuItemSchema.md) | Schema for updating an existing business menu item. All fields optional except id; omitted fields are left unchanged. Variants are managed through the menu item variant endpoints. |
| [MenuItemVariantChannelMappingSchema](variables/MenuItemVariantChannelMappingSchema.md) | Menu item variant channel mapping schema. Maps a menu item variant to its ID on an external platform integration. |
| [MenuItemVariantSchema](variables/MenuItemVariantSchema.md) | Menu item variant schema. Different sizes/options for the same menu item. Every menu item has at least one variant, and the variant's price is the price a customer pays for that option. |
| [CreateMenuItemVariantSchema](variables/CreateMenuItemVariantSchema.md) | Schema for creating a new menu item variant. Omits auto-generated and read-only fields. |
| [UpdateMenuItemVariantSchema](variables/UpdateMenuItemVariantSchema.md) | Schema for updating an existing menu item variant. All fields are optional except id; omitted fields are left unchanged. |
| [MenuPricingRuleConditionSchema](variables/MenuPricingRuleConditionSchema.md) | Menu pricing rule condition schema. Shared schedule, segment, and channel conditions plus the menu set whose members are eligible. |
| [MenuPricingRuleSchema](variables/MenuPricingRuleSchema.md) | Menu pricing rule schema. Applies a discount rule to a menu set's members when its conditions match. |
| [CreateMenuPricingRuleSchema](variables/CreateMenuPricingRuleSchema.md) | Schema for creating a new menu pricing rule. Omits auto-generated and read-only fields; accepts an optional create-time placement. |
| [UpdateMenuPricingRuleSchema](variables/UpdateMenuPricingRuleSchema.md) | Schema for updating an existing menu pricing rule. All fields optional except id; omitted fields are left unchanged. |
| [MenuSetChannelMappingSchema](variables/MenuSetChannelMappingSchema.md) | Menu set channel mapping schema. Maps a menu set to its ID on an external platform integration. |
| [MenuSetItemSchema](variables/MenuSetItemSchema.md) | Menu set item schema. Individual item within a menu set. |
| [MenuSetSelectorSchema](variables/MenuSetSelectorSchema.md) | Menu set selector schema. Defines dynamic rules for set membership. |
| [MenuSetSchema](variables/MenuSetSchema.md) | Menu set schema. Bundled menu items (combos, deals, meal sets). |
| [CreateMenuSetSchema](variables/CreateMenuSetSchema.md) | Schema for creating a new menu set. Omits auto-generated and read-only fields. |
| [UpdateMenuSetSchema](variables/UpdateMenuSetSchema.md) | Schema for updating an existing menu set. All fields optional except id; omitted fields are left unchanged. |
| [MenuDeliveryAddressSchema](variables/MenuDeliveryAddressSchema.md) | Menu delivery address schema. A menu order's delivery address. Every field beyond the street is optional; a courier is only quoted for an address with its street, city, state, postal code and country. |
| [KitchenTimingSchema](variables/KitchenTimingSchema.md) | Kitchen timing schema. Timing computed by the server for kitchen work at the time of a read; never persisted. |
| [MenuOrderItemBaseSchema](variables/MenuOrderItemBaseSchema.md) | Base menu order item schema. |
| [MenuOrderItemSchema](variables/MenuOrderItemSchema.md) | Menu order item schema. Item with IDs (for existing items). |
| [UpdateMenuOrderLineSchema](variables/UpdateMenuOrderLineSchema.md) | Menu order update line schema. A line of an order update's full line list: with the `id` of one of the order's lines it changes that line; without one it is a new line. Line defaults are not applied here, so an omitted field is never sent as its default; the server applies defaults to new lines. |
| [MenuOrderSchema](variables/MenuOrderSchema.md) | Menu order schema. |
| [CreateMenuOrderSchema](variables/CreateMenuOrderSchema.md) | Schema for creating a new menu order. Omits auto-generated and server-set fields and uses base items without IDs or server-set line fields. |
| [UpdateMenuOrderSchema](variables/UpdateMenuOrderSchema.md) | Schema for updating an existing menu order. All fields are optional except id; omitted fields are left unchanged. `paymentLinkRequested` applies only when an order is created and is not accepted here. When `items` is given it is the order's full line list: a line with an `id` changes that line, a line without one is added, and lines not listed are removed. |
| [UpdateMenuOrderStatusSchema](variables/UpdateMenuOrderStatusSchema.md) | Quick status update schema for menu orders. Streamlined update for status transitions. |
| [ModifierGroupChannelMappingSchema](variables/ModifierGroupChannelMappingSchema.md) | Modifier group channel mapping schema. Maps a modifier group to its ID on an external platform integration. |
| [ModifierOptionChannelMappingSchema](variables/ModifierOptionChannelMappingSchema.md) | Modifier option channel mapping schema. Maps a modifier option to its ID on an external platform integration. |
| [ModifierOptionSchema](variables/ModifierOptionSchema.md) | Modifier option schema. Individual option within a modifier group. |
| [ModifierGroupSchema](variables/ModifierGroupSchema.md) | Modifier group schema. Group of related modifier options (e.g., Size, Add-ons, Toppings). |
| [ModifierOptionOverrideSchema](variables/ModifierOptionOverrideSchema.md) | Modifier option override schema. Per-option override within a binding. |
| [ItemModifierBindingSchema](variables/ItemModifierBindingSchema.md) | Item modifier binding schema. Attaches a modifier group to exactly one menu item (optionally one of its variants) or menu set. |
| [AppliedModifierSchema](variables/AppliedModifierSchema.md) | Applied modifier schema. Modifier selected on an order item. |
| [ModifierOptionViewSchema](variables/ModifierOptionViewSchema.md) | Modifier option view schema. Option as hydrated into a menu item catalog view. |
| [ModifierGroupViewSchema](variables/ModifierGroupViewSchema.md) | Modifier group view schema. Group as hydrated into a menu item catalog view, with binding overrides merged. |
| [CreateModifierOptionSchema](variables/CreateModifierOptionSchema.md) | Schema for creating a new modifier option. Omits auto-generated and read-only fields; accepts an optional create-time placement. |
| [CreateModifierGroupOptionSchema](variables/CreateModifierGroupOptionSchema.md) | Schema for an option created together with its modifier group. The parent group ID is assigned by the server. |
| [CreateModifierGroupSchema](variables/CreateModifierGroupSchema.md) | Schema for creating a new modifier group together with its options. Omits auto-generated and read-only fields; accepts an optional create-time placement. |
| [CreateItemModifierBindingSchema](variables/CreateItemModifierBindingSchema.md) | Schema for creating a new item modifier binding. Omits auto-generated and read-only fields; accepts an optional create-time placement. |
| [UpdateModifierOptionSchema](variables/UpdateModifierOptionSchema.md) | Schema for updating an existing modifier option. All fields optional except id; omitted fields are left unchanged. |
| [UpdateModifierGroupSchema](variables/UpdateModifierGroupSchema.md) | Schema for updating an existing modifier group. All fields optional except id; omitted fields are left unchanged. When `options` is provided, it replaces the group's options. |
| [UpdateItemModifierBindingSchema](variables/UpdateItemModifierBindingSchema.md) | Schema for updating an existing item modifier binding. All fields optional except id; omitted fields are left unchanged. |
| [OrderAddress](variables/OrderAddress.md) | Order address schema. Extends base address with delivery-specific instructions and map placement. |
| [OrderCustomerSchema](variables/OrderCustomerSchema.md) | Order customer schema. Customer contact details captured on an order. |
| [AppliedDiscountSchema](variables/AppliedDiscountSchema.md) | Applied discount schema. Captures a discount applied to an order with calculated amounts. |
| [AppliedPricingRuleSchema](variables/AppliedPricingRuleSchema.md) | Applied pricing rule schema. Captures a pricing rule applied to an order with calculated adjustments. |
| [AppliedTaxSchema](variables/AppliedTaxSchema.md) | Applied tax schema. Captures a tax applied to an order with calculated amounts. |
| [OrderPricingSchema](variables/OrderPricingSchema.md) | Order pricing schema. Comprehensive pricing breakdown including subtotals, discounts, taxes, and fees. |
| [MenuItemDaypartSchema](variables/MenuItemDaypartSchema.md) | Menu item daypart schema. Defines time-based availability windows for menu items. |
| [PricingRuleChannelMappingSchema](variables/PricingRuleChannelMappingSchema.md) | Pricing rule channel mapping schema. Maps pricing rules to external platform pricing rule IDs. |
| [PricingRuleCommonConditionSchema](variables/PricingRuleCommonConditionSchema.md) | Pricing rule common condition schema. Defines when a pricing rule should be applied based on time, day, customer, and channel. |
| [PricingRuleActionSchema](variables/PricingRuleActionSchema.md) | Pricing rule action schema. Defines the price adjustment to apply when rule conditions are met. |
| [CategoryAttributeBindingSchema](variables/CategoryAttributeBindingSchema.md) | Category attribute binding schema. Links categories to attribute definitions with category-specific settings. |
| [ProductAttributeValueSchema](variables/ProductAttributeValueSchema.md) | Product attribute value schema. Stores actual attribute values for products. |
| [ProductCategoryChannelMappingSchema](variables/ProductCategoryChannelMappingSchema.md) | Product category channel mapping schema. Maps categories to external platform identifiers. |
| [ProductChannelMappingSchema](variables/ProductChannelMappingSchema.md) | Product channel mapping schema. Maps products to external platform identifiers. |
| [ProductCategorySchema](variables/ProductCategorySchema.md) | Product category schema. |
| [BusinessProductSchema](variables/BusinessProductSchema.md) | Business product schema. |
| [ProductAxisBindingInputSchema](variables/ProductAxisBindingInputSchema.md) | Product axis binding input schema. Binds a product being created to an organization-level variant axis. |
| [CreateProductCategorySchema](variables/CreateProductCategorySchema.md) | Schema for creating a new product category. Omits auto-generated fields and draft status. |
| [UpdateProductCategorySchema](variables/UpdateProductCategorySchema.md) | Schema for updating an existing product category. All fields optional except id (required). |
| [CreateBusinessProductSchema](variables/CreateBusinessProductSchema.md) | Schema for creating a new business product together with its variants. Omits auto-generated fields, the resolved category, draft status, and analytics. |
| [UpdateBusinessProductSchema](variables/UpdateBusinessProductSchema.md) | Schema for updating an existing business product. All fields optional except id (required). Variants and axis bindings are accepted only at creation, not through a product update. |
| [ProductVariantDisplaySchema](variables/ProductVariantDisplaySchema.md) | Product variant display schema. Extends base variant with computed stock status for UI rendering. |
| [ProductDisplaySchema](variables/ProductDisplaySchema.md) | Product display schema. Extends base product with variants array and computed price range. |
| [ProductOrderItemBaseSchema](variables/ProductOrderItemBaseSchema.md) | Base product order item schema (without id and productOrderId). Includes the server-owned `requiresAmount` snapshot; clients supply items through [CreateProductOrderItemSchema](variables/CreateProductOrderItemSchema.md), which omits it. |
| [ProductOrderItemSchema](variables/ProductOrderItemSchema.md) | Product order item schema with IDs (for existing items). |
| [CreateProductOrderItemSchema](variables/CreateProductOrderItemSchema.md) | Product order item schema as a client supplies it on create. Omits the server-owned `requiresAmount` snapshot. |
| [ProductOrderCommercialTermsSchema](variables/ProductOrderCommercialTermsSchema.md) | Commercial terms resolved by the server when the order is placed; never supplied by clients. |
| [ProductOrderSchema](variables/ProductOrderSchema.md) | Product order schema - for retail/product sales. |
| [CreateProductOrderSchema](variables/CreateProductOrderSchema.md) | Schema for creating a new product order. Omits server-generated, server-owned and lifecycle fields and uses client items without IDs. Shipped/delivered dates are set through the status update; cancellation goes through the cancel operation. `paymentLinkRequested` is accepted only here. |
| [UpdateProductOrderSchema](variables/UpdateProductOrderSchema.md) | Schema for updating an existing product order. All fields are optional except id. `paymentLinkRequested` is not accepted. `items`, when sent, replaces the order's items: each entry is either an existing item (with `id` and `productOrderId`) or a new item; server-owned item fields are not accepted. |
| [UpdateProductOrderStatusSchema](variables/UpdateProductOrderStatusSchema.md) | Quick status update schema for product orders. |
| [ProductPricingRuleConditionSchema](variables/ProductPricingRuleConditionSchema.md) | Product pricing rule condition schema. Extends common pricing conditions with product set targeting. |
| [ProductPricingRuleSchema](variables/ProductPricingRuleSchema.md) | Product pricing rule schema. Defines promotional pricing logic applied to product orders. |
| [CreateProductPricingRuleSchema](variables/CreateProductPricingRuleSchema.md) | Schema for creating a new product pricing rule. Omits auto-generated fields and draft status. |
| [UpdateProductPricingRuleSchema](variables/UpdateProductPricingRuleSchema.md) | Schema for updating an existing product pricing rule. All fields optional except id (required). |
| [ProductSetChannelMappingSchema](variables/ProductSetChannelMappingSchema.md) | Product set channel mapping schema. Maps product sets to external platform identifiers. |
| [ProductSetItemSchema](variables/ProductSetItemSchema.md) | Product set item schema. Represents a product included in a set with quantity and requirement specifications. |
| [ProductSetSelectorSchema](variables/ProductSetSelectorSchema.md) | Product set selector schema. Defines criteria for dynamically selecting products to include in a set. |
| [ProductSetSchema](variables/ProductSetSchema.md) | Product set schema. Represents a bundle or set of products with configurable pricing and targeting. |
| [CreateProductSetSchema](variables/CreateProductSetSchema.md) | Schema for creating a new product set. Omits auto-generated fields and draft status. |
| [UpdateProductSetSchema](variables/UpdateProductSetSchema.md) | Schema for updating an existing product set. All fields optional except id (required). |
| [VariantAxisValueSchema](variables/VariantAxisValueSchema.md) | Variant axis value schema. Represents a single selectable value within a variant axis. |
| [VariantAxisChannelMappingSchema](variables/VariantAxisChannelMappingSchema.md) | Variant axis channel mapping schema. Maps variant axes to external platform identifiers. |
| [VariantAxisSchema](variables/VariantAxisSchema.md) | Variant axis schema. Defines a dimension along which products can vary (e.g., Size, Color, Material). |
| [CreateVariantAxisSchema](variables/CreateVariantAxisSchema.md) | Schema for creating a new variant axis. Omits auto-generated fields and draft status. |
| [UpdateVariantAxisSchema](variables/UpdateVariantAxisSchema.md) | Schema for updating an existing variant axis. All fields optional except id (required). |
| [ProductVariantChannelMappingSchema](variables/ProductVariantChannelMappingSchema.md) | Product variant channel mapping schema. Maps variants to external platform identifiers for multi-channel synchronization. |
| [ProductVariantDimensionsSchema](variables/ProductVariantDimensionsSchema.md) | Variant dimensions schema. Physical length, width, and height for a product variant. |
| [ProductVariantSchema](variables/ProductVariantSchema.md) | Product variant schema. Represents an individual SKU-level variant with axis value selections. |
| [CreateProductVariantSchema](variables/CreateProductVariantSchema.md) | Schema for creating a new product variant. Omits auto-generated fields, draft status, and analytics (read model only). |
| [UpdateProductVariantSchema](variables/UpdateProductVariantSchema.md) | Schema for updating an existing product variant. All fields optional except id (required). |
| [PropertyCategorySchema](variables/PropertyCategorySchema.md) | Property category schema. Organizes properties into logical groups (e.g., Luxury Homes, Commercial Offices). |
| [PropertyAddressSchema](variables/PropertyAddressSchema.md) | Property address schema. Standalone address entity for property locations with verification support. |
| [PropertyFeaturesSchema](variables/PropertyFeaturesSchema.md) | Property features schema. Shared features across all property types. |
| [ResidentialDetailsSchema](variables/ResidentialDetailsSchema.md) | Residential details schema. Details for houses, apartments, condos, townhouses, villas. |
| [CommercialDetailsSchema](variables/CommercialDetailsSchema.md) | Commercial details schema. Details for office, retail, warehouse, industrial properties. |
| [LandDetailsSchema](variables/LandDetailsSchema.md) | Land details schema. Details for lots, farms, and acreage properties. |
| [PropertySchema](variables/PropertySchema.md) | Property schema. Main property listing with pricing, details, and type-specific information. |
| [CreatePropertyCategorySchema](variables/CreatePropertyCategorySchema.md) | Schema for creating a new property category. |
| [UpdatePropertyCategorySchema](variables/UpdatePropertyCategorySchema.md) | Schema for updating an existing property category. |
| [CreatePropertyAddressSchema](variables/CreatePropertyAddressSchema.md) | Schema for creating a new property address. |
| [UpdatePropertyAddressSchema](variables/UpdatePropertyAddressSchema.md) | Schema for updating an existing property address. |
| [CreatePropertySchema](variables/CreatePropertySchema.md) | Schema for creating a new property. |
| [UpdatePropertySchema](variables/UpdatePropertySchema.md) | Schema for updating an existing property. |
| [PropertyInquirySchema](variables/PropertyInquirySchema.md) | Property Inquiry schema. Tracks customer inquiries about properties with viewing and follow-up management. |
| [CreatePropertyInquirySchema](variables/CreatePropertyInquirySchema.md) | Schema for creating a new property inquiry. |
| [UpdatePropertyInquirySchema](variables/UpdatePropertyInquirySchema.md) | Schema for updating an existing property inquiry. All fields optional except id (required); omitted fields are left unchanged. |
| [UpdatePropertyInquiryStatusSchema](variables/UpdatePropertyInquiryStatusSchema.md) | Schema for quick status update on property inquiry. |
| [RentalUnitConditionSchema](variables/RentalUnitConditionSchema.md) | Rental unit condition schema. Captures a condition inspection snapshot at pickup or return. |
| [RentalAssignmentSchema](variables/RentalAssignmentSchema.md) | Rental assignment schema. Records the physical rental unit assigned to a rental reservation. |
| [RoomAssignmentSchema](variables/RoomAssignmentSchema.md) | Room assignment schema. Records the physical room instance assigned to a room reservation. |
| [TableAssignmentSchema](variables/TableAssignmentSchema.md) | Table assignment schema. Records the physical table instance assigned to a table reservation. |
| [CreateFloorPlanTablePlacementInputSchema](variables/CreateFloorPlanTablePlacementInputSchema.md) | - |
| [CreateFloorPlanSectionInputSchema](variables/CreateFloorPlanSectionInputSchema.md) | - |
| [CreateFloorPlanDefinitionSchema](variables/CreateFloorPlanDefinitionSchema.md) | - |
| [FloorPlanDefinitionSchema](variables/FloorPlanDefinitionSchema.md) | - |
| [MaintenanceBlockChannelMappingSchema](variables/MaintenanceBlockChannelMappingSchema.md) | Maintenance block channel mapping schema. Maps a maintenance block to its resource-block ID in a connected business integration. |
| [MaintenanceBlockSchema](variables/MaintenanceBlockSchema.md) | Maintenance block schema. Represents a time period when a reservable resource instance is unavailable. |
| [CreateMaintenanceBlockSchema](variables/CreateMaintenanceBlockSchema.md) | Schema for creating a new maintenance block. Omits auto-generated fields. |
| [UpdateMaintenanceBlockSchema](variables/UpdateMaintenanceBlockSchema.md) | Schema for updating an existing maintenance block. All fields optional except id. |
| [RentalHourlyPricingSnapshotSchema](variables/RentalHourlyPricingSnapshotSchema.md) | Hourly rental pricing snapshot schema. Captures an hourly-priced rental calculation at booking time. |
| [RentalFixedPricingSnapshotSchema](variables/RentalFixedPricingSnapshotSchema.md) | Fixed-option rental pricing snapshot schema. Captures the fixed-price option selected at booking time. |
| [RentalPricingSnapshotSchema](variables/RentalPricingSnapshotSchema.md) | Rental pricing snapshot schema. Discriminated union of the hourly and fixed-option booking-time pricing calculations. |
| [RentalReservationPaymentSchema](variables/RentalReservationPaymentSchema.md) | Rental reservation payment schema. Captures rental charge and security deposit state for a rental booking. |
| [ChecklistCompletionSchema](variables/ChecklistCompletionSchema.md) | Checklist completion schema. Tracks completion of checklist items defined on Resource.checklistTemplate. |
| [WaiverRefSchema](variables/WaiverRefSchema.md) | Waiver reference schema. Captures waiver document status for rental reservations that require signed waivers. |
| [IDRefSchema](variables/IDRefSchema.md) | Identity verification reference schema. Captures the external identity verification record for a rental reservation. |
| [RentalReservationSchema](variables/RentalReservationSchema.md) | Rental reservation schema. Represents a time-bounded rental booking with pricing, payment, waiver, and inspection state. |
| [CreateRentalReservationSchema](variables/CreateRentalReservationSchema.md) | Schema for creating a new rental reservation. Omits auto-generated and server-managed fields (creation origin, payment status, amount paid) and requires a pricing snapshot. |
| [UpdateRentalReservationSchema](variables/UpdateRentalReservationSchema.md) | Schema for updating an existing rental reservation. All fields optional except id; omitted fields are left unchanged. A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted. |
| [RentalReAssignmentSchema](variables/RentalReAssignmentSchema.md) | Schema for reassigning a rental reservation to a different rental instance. |
| [RoomReservationGroupSchema](variables/RoomReservationGroupSchema.md) | - |
| [CreateRoomReservationGroupSchema](variables/CreateRoomReservationGroupSchema.md) | - |
| [UpdateRoomReservationGroupSchema](variables/UpdateRoomReservationGroupSchema.md) | - |
| [RoomReservationGroupMemberSchema](variables/RoomReservationGroupMemberSchema.md) | - |
| [CreateRoomReservationGroupMemberSchema](variables/CreateRoomReservationGroupMemberSchema.md) | - |
| [ReplaceRoomReservationGroupMembersSchema](variables/ReplaceRoomReservationGroupMembersSchema.md) | - |
| [RoomReservationOccupantSchema](variables/RoomReservationOccupantSchema.md) | - |
| [CreateRoomReservationOccupantSchema](variables/CreateRoomReservationOccupantSchema.md) | - |
| [RoomReservationOccupantInputSchema](variables/RoomReservationOccupantInputSchema.md) | - |
| [ReplaceRoomReservationOccupantsSchema](variables/ReplaceRoomReservationOccupantsSchema.md) | - |
| [RoomRatePerNightSchema](variables/RoomRatePerNightSchema.md) | Room rate per night schema. Captures the nightly rate snapshot for a room reservation. |
| [RoomStayPriceChoiceSchema](variables/RoomStayPriceChoiceSchema.md) | Room stay price choice schema. What staff set on the price of a booked stay. Never stored: the stay is priced from it. |
| [RoomReservationSchema](variables/RoomReservationSchema.md) | Room reservation schema. Represents a lodging reservation with check-in/check-out dates and nightly pricing. |
| [CreateRoomReservationSchema](variables/CreateRoomReservationSchema.md) | Schema for creating a new room reservation. Omits auto-generated and server-managed fields (creation origin, payment status, amount paid). |
| [UpdateRoomReservationSchema](variables/UpdateRoomReservationSchema.md) | Schema for updating an existing room reservation. All fields optional except id; omitted fields are left unchanged. A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted. nightlyRate and discountRuleId set the price of the booked stay and are not returned as fields; the reservation's ratePerNight and pricing carry the result. The API refuses them once the stay has a payment, where an external system manages room prices, and for a discount the stay does not qualify for. |
| [RoomReAssignmentSchema](variables/RoomReAssignmentSchema.md) | Schema for reassigning a room reservation to a different room instance. |
| [TableStatusSchema](variables/TableStatusSchema.md) | - |
| [SeatWalkInSchema](variables/SeatWalkInSchema.md) | - |
| [SeatPartySchema](variables/SeatPartySchema.md) | - |
| [SeatPartyRequestSchema](variables/SeatPartyRequestSchema.md) | - |
| [SeatedTabSchema](variables/SeatedTabSchema.md) | - |
| [SeatPartyResultSchema](variables/SeatPartyResultSchema.md) | - |
| [JoinWaitlistRequestSchema](variables/JoinWaitlistRequestSchema.md) | - |
| [TableOutOfServiceRequestSchema](variables/TableOutOfServiceRequestSchema.md) | - |
| [RestoreTableResultSchema](variables/RestoreTableResultSchema.md) | - |
| [FloorTableViewSchema](variables/FloorTableViewSchema.md) | - |
| [FloorSectionViewSchema](variables/FloorSectionViewSchema.md) | - |
| [FloorViewSchema](variables/FloorViewSchema.md) | - |
| [point2DSchema](variables/point2DSchema.md) | Two-dimensional point schema. Uses the same coordinate system as table placement x/y values. |
| [SectionGeometrySchema](variables/SectionGeometrySchema.md) | Section geometry schema. Supports automatic, rectangular, and polygon-based section boundaries. |
| [TablePlacementSchema](variables/TablePlacementSchema.md) | Table placement schema. Represents a physical table's position and seating constraints within a floor plan section. |
| [SectionSchema](variables/SectionSchema.md) | Section schema. Represents a named seating area within a floor plan, including its tables and boundary geometry. |
| [CreateSectionSchema](variables/CreateSectionSchema.md) | Schema for creating a new floor plan section. Omits auto-generated fields. |
| [UpdateSectionSchema](variables/UpdateSectionSchema.md) | Schema for updating an existing floor plan section. All fields optional except id. |
| [RentalLateFeePolicySchema](variables/RentalLateFeePolicySchema.md) | Rental late fee policy schema. One fixed fee assessed when a rental is returned after its scheduled end plus the grace period. A supplied policy replaces the whole policy; an absent or disabled policy assesses no fee. |
| [TableReservationSettingsSchema](variables/TableReservationSettingsSchema.md) | Table reservation settings schema. Configures customer limits, catalog visibility, slot duration, turnover, party limits, booking window, table holds, and waitlist for table reservations. |
| [RoomReservationSettingsSchema](variables/RoomReservationSettingsSchema.md) | Room reservation settings schema. Configures customer limits, catalog visibility, stay length, check-in/check-out defaults, booking window, seasons, and who manages prices for room reservations. |
| [RentalReservationSettingsSchema](variables/RentalReservationSettingsSchema.md) | Rental reservation settings schema. Configures late fees, customer limits, catalog visibility, waiver requirements, identity verification, and deposits. Rental pricing is defined on each rental resource. |
| [UpdateTableReservationSettingsSchema](variables/UpdateTableReservationSettingsSchema.md) | Partial table reservation settings update. Omitted fields are left unchanged; no defaults are applied. |
| [UpdateRoomReservationSettingsSchema](variables/UpdateRoomReservationSettingsSchema.md) | Partial room reservation settings update. Omitted fields are left unchanged; no defaults are applied. |
| [UpdateRentalReservationSettingsSchema](variables/UpdateRentalReservationSettingsSchema.md) | Partial rental reservation settings update. Omitted fields are left unchanged; no defaults are applied. |
| [ReservationSettingsSchema](variables/ReservationSettingsSchema.md) | Reservation settings schema. Stores organization-wide or location-level reservation configuration for table, room, and rental bookings. |
| [CreateReservationSettingsSchema](variables/CreateReservationSettingsSchema.md) | Schema for creating reservation settings. Omits auto-generated fields and the read-only catalog external master. |
| [UpdateReservationSettingsSchema](variables/UpdateReservationSettingsSchema.md) | Schema for updating reservation settings. All fields optional except id. Supplied table, room, and rental sections are partial: omitted nested fields are left unchanged and no defaults are applied. |
| [ReservationLocalDateSchema](variables/ReservationLocalDateSchema.md) | Reservation local date schema. Validates business-local dates in YYYY-MM-DD format. |
| [ReservationTimeOfDayValueSchema](variables/ReservationTimeOfDayValueSchema.md) | Reservation time-of-day value schema. Validates human-readable 12-hour local times such as "9:30 AM". |
| [TableReservationSlotQueryRequestSchema](variables/TableReservationSlotQueryRequestSchema.md) | Table reservation slot query request schema. Requests candidate table reservation slots for a business-local date. |
| [RoomReservationSlotQueryRequestSchema](variables/RoomReservationSlotQueryRequestSchema.md) | Room reservation slot query request schema. Requests candidate room stay slots for a business-local check-in date. To price a change of a booked stay before saving it, name the stay in `excludeReservationId`; `nightlyRate` and `discountRuleId` are accepted only with it. |
| [RentalReservationSlotQueryRequestSchema](variables/RentalReservationSlotQueryRequestSchema.md) | Rental reservation slot query request schema. Requests candidate rental slots for one rental resource. The return time is calculated from the resource's pricing: give `durationMinutes` for hourly pricing or `pricingOptionId` for fixed-option pricing — exactly one of the two. |
| [ReservationCandidateSlotSchema](variables/ReservationCandidateSlotSchema.md) | Reservation candidate slot schema. Shared time-of-day window model for table availability candidates. |
| [RoomCandidateSlotSchema](variables/RoomCandidateSlotSchema.md) | Room candidate slot schema. Date-range model for room availability candidates measured in nights. |
| [RentalCandidateSlotSchema](variables/RentalCandidateSlotSchema.md) | Rental candidate slot schema. Hybrid model supporting both intra-day time windows and multi-day date ranges. |
| [TableReservationSlotQueryResponseSchema](variables/TableReservationSlotQueryResponseSchema.md) | Table reservation slot query response schema. Returns generated table slot candidates for the requested date. |
| [RoomStayDiscountOptionSchema](variables/RoomStayDiscountOptionSchema.md) | Room stay discount option schema. A discount rule a booked stay qualifies for. |
| [RoomReservationSlotQueryResponseSchema](variables/RoomReservationSlotQueryResponseSchema.md) | Room reservation slot query response schema. Returns generated room slot candidates for the requested stay. |
| [RentalReservationSlotQueryResponseSchema](variables/RentalReservationSlotQueryResponseSchema.md) | Rental reservation slot query response schema. Returns generated rental slot candidates for the requested period. |
| [ReservationSlotQueryResponseSchema](variables/ReservationSlotQueryResponseSchema.md) | Reservation slot query response schema. Discriminated union of supported slot query response types. |
| [CanvasDimensionsSchema](variables/CanvasDimensionsSchema.md) | Canvas dimensions schema. Defines the coordinate space used for floor plan rendering. |
| [FloorPlanSchema](variables/FloorPlanSchema.md) | Floor plan schema. Represents a table layout canvas for a reservable business location. |
| [CreateFloorPlanSchema](variables/CreateFloorPlanSchema.md) | Schema for creating a new floor plan. Omits auto-generated fields. |
| [UpdateFloorPlanSchema](variables/UpdateFloorPlanSchema.md) | Schema for updating an existing floor plan. All fields optional except id. |
| [TableReservationSchema](variables/TableReservationSchema.md) | Table reservation schema. Represents a reservation for a table-based venue such as a restaurant. |
| [CreateTableReservationSchema](variables/CreateTableReservationSchema.md) | Schema for creating a new table reservation. Omits auto-generated and server-managed fields (creation origin, payment status, seated tab). |
| [UpdateTableReservationSchema](variables/UpdateTableReservationSchema.md) | Schema for updating an existing table reservation. All fields optional except id; omitted fields are left unchanged. A payment link is requested only when the reservation is created, so paymentLinkRequested is not accepted. |
| [TableReAssignmentSchema](variables/TableReAssignmentSchema.md) | Schema for reassigning a table reservation to a different table instance. |
| [ResourceCategoryChannelMappingSchema](variables/ResourceCategoryChannelMappingSchema.md) | Resource category channel mapping schema. Maps a reservation resource category to its ID in a connected business integration. |
| [ResourceCategorySchema](variables/ResourceCategorySchema.md) | Resource category schema. Groups reservation resources by type, location, channel mapping, and display order. |
| [CreateResourceCategorySchema](variables/CreateResourceCategorySchema.md) | Schema for creating a new resource category. Omits auto-generated fields. |
| [UpdateResourceCategorySchema](variables/UpdateResourceCategorySchema.md) | Schema for updating an existing resource category. All fields optional except id. |
| [ResourceInstanceAttributeSchema](variables/ResourceInstanceAttributeSchema.md) | Resource instance attribute schema. Stores flexible key/value attributes on physical reservation inventory. |
| [ResourceInstanceChannelMappingSchema](variables/ResourceInstanceChannelMappingSchema.md) | Resource instance channel mapping schema. Maps a physical resource instance to its ID in a connected business integration. |
| [ResourceInstanceSchema](variables/ResourceInstanceSchema.md) | Resource instance schema. Represents a physical table, room, rental unit, or other reservable unit. |
| [CreateResourceInstanceSchema](variables/CreateResourceInstanceSchema.md) | Schema for creating a new resource instance. Omits auto-generated fields. |
| [UpdateResourceInstanceSchema](variables/UpdateResourceInstanceSchema.md) | Schema for updating an existing resource instance. All fields optional except id; omitted fields are left unchanged. |
| [ResourceChannelMappingSchema](variables/ResourceChannelMappingSchema.md) | Resource channel mapping schema. Maps a reservation resource to its ID in a connected business integration. |
| [ResourceCapacityRangeSchema](variables/ResourceCapacityRangeSchema.md) | Capacity range schema. Used by table resources that support a party size range. |
| [ResourceCapacityOccupancySchema](variables/ResourceCapacityOccupancySchema.md) | Occupancy capacity schema. Used by room resources with standard and maximum occupancy. |
| [ResourceCapacitySingleSchema](variables/ResourceCapacitySingleSchema.md) | Single capacity schema. Used by rental resources that represent one reservable unit at a time. |
| [ResourceCapacitySchema](variables/ResourceCapacitySchema.md) | Resource capacity schema. Discriminated union of mode-specific reservation capacity models. |
| [ResourcePricingNoneSchema](variables/ResourcePricingNoneSchema.md) | No-pricing strategy schema. Used for resources that do not quote pricing during reservation, such as tables. |
| [ResourcePricingDayOfWeekSchema](variables/ResourcePricingDayOfWeekSchema.md) | Day-of-week pricing strategy schema. Used by room resources with weekday-specific nightly rates. |
| [RentalHourlyPricingSchema](variables/RentalHourlyPricingSchema.md) | Hourly rental pricing schema. Prices a rental by the hour within a minimum, optional maximum, and booking increment. |
| [RentalFixedPriceOptionSchema](variables/RentalFixedPriceOptionSchema.md) | Fixed-price rental option schema. One fixed-duration price a customer can choose, such as "Half Day". |
| [RentalFixedPricingSchema](variables/RentalFixedPricingSchema.md) | Fixed rental pricing schema. Prices a rental with one or more fixed-duration options. |
| [RentalPricingSchema](variables/RentalPricingSchema.md) | Rental pricing schema. Discriminated union of the pricing models available to rental resources. |
| [ResourcePricingStrategySchema](variables/ResourcePricingStrategySchema.md) | Resource pricing strategy schema. Discriminated union of supported reservation pricing models. |
| [ResourceAttributeSchema](variables/ResourceAttributeSchema.md) | Resource attribute schema. Stores flexible key/value attributes for resource catalog filtering and integrations. |
| [ChecklistTemplateItemSchema](variables/ChecklistTemplateItemSchema.md) | Checklist template item schema. Defines a pickup or return inspection item used by rental reservations. |
| [ResourceSchema](variables/ResourceSchema.md) | Resource schema. Defines a reservable resource category such as a table type, room type, or rental item type. |
| [CreateResourceSchema](variables/CreateResourceSchema.md) | Schema for creating a new reservation resource. |
| [UpdateResourceSchema](variables/UpdateResourceSchema.md) | Schema for updating an existing reservation resource. All fields optional except id. Physical instances are managed through the resource instance schemas, so instances are neither created nor relinked by a resource update. The supplied capacity, pricing, and deposit fields are checked against each other and the supplied resource type. |
| [ResourceCatalogBootstrapReferenceKeySchema](variables/ResourceCatalogBootstrapReferenceKeySchema.md) | - |
| [ResourceCatalogBootstrapCategorySchema](variables/ResourceCatalogBootstrapCategorySchema.md) | - |
| [ResourceCatalogBootstrapProposalSchema](variables/ResourceCatalogBootstrapProposalSchema.md) | - |
| [CreateResourceCatalogBootstrapPlanSchema](variables/CreateResourceCatalogBootstrapPlanSchema.md) | - |
| [ResourceCatalogBootstrapResultSchema](variables/ResourceCatalogBootstrapResultSchema.md) | - |
| [RoomInventoryCalendarSchema](variables/RoomInventoryCalendarSchema.md) | - |
| [CreateRoomInventoryCalendarSchema](variables/CreateRoomInventoryCalendarSchema.md) | - |
| [UpdateRoomInventoryCalendarSchema](variables/UpdateRoomInventoryCalendarSchema.md) | - |
| [ReplaceRoomInventoryCalendarSchema](variables/ReplaceRoomInventoryCalendarSchema.md) | - |
| [MAX\_ROOM\_NIGHT\_RANGE](variables/MAX_ROOM_NIGHT_RANGE.md) | Most nights one nightly price request covers: 12 months, leap year included. |
| [RoomNightRangeQuerySchema](variables/RoomNightRangeQuerySchema.md) | Room night range query schema. A range of nights for one or all room types at a location. |
| [RoomNightlyPriceInputSchema](variables/RoomNightlyPriceInputSchema.md) | Room nightly price input schema. The price and rules to save for one night. |
| [SaveRoomNightlyPricesSchema](variables/SaveRoomNightlyPricesSchema.md) | Save room nightly prices schema. Replaces one room type's prices and rules for a range of nights. A night of the range left out of `nights` returns to the weekday price with no rules. |
| [RoomNightlyPriceSchema](variables/RoomNightlyPriceSchema.md) | Room nightly price schema. The price and rules in effect for one night. |
| [RoomTypeNightlyPricesSchema](variables/RoomTypeNightlyPricesSchema.md) | Room type nightly prices schema. |
| [RoomNightlyPriceCalendarSchema](variables/RoomNightlyPriceCalendarSchema.md) | Room nightly price calendar schema. Nightly room prices and rules for a location. |
| [SellableRoomRateSchema](variables/SellableRoomRateSchema.md) | Sellable room rate schema. An imported rate the merchant can choose to sell while an external system manages prices. |
| [RoomPriceManagementViewSchema](variables/RoomPriceManagementViewSchema.md) | Room price management view schema. Who manages room prices at a location. Read-only; change it through the room reservation settings. |
| [RoomRateStayDateSchema](variables/RoomRateStayDateSchema.md) | - |
| [RoomOccupancyRateSchema](variables/RoomOccupancyRateSchema.md) | - |
| [RoomRateRestrictionsSchema](variables/RoomRateRestrictionsSchema.md) | - |
| [RoomRateCalendarSchema](variables/RoomRateCalendarSchema.md) | - |
| [CreateRoomRateCalendarSchema](variables/CreateRoomRateCalendarSchema.md) | - |
| [UpdateRoomRateCalendarSchema](variables/UpdateRoomRateCalendarSchema.md) | - |
| [RoomRateCalendarWindowSchema](variables/RoomRateCalendarWindowSchema.md) | - |
| [ReplaceRoomRateCalendarSchema](variables/ReplaceRoomRateCalendarSchema.md) | - |
| [RoomRatePlanResourceBindingSchema](variables/RoomRatePlanResourceBindingSchema.md) | - |
| [CreateRoomRatePlanResourceBindingSchema](variables/CreateRoomRatePlanResourceBindingSchema.md) | - |
| [RoomRatePlanResourceBindingInputSchema](variables/RoomRatePlanResourceBindingInputSchema.md) | - |
| [ReplaceRoomRatePlanResourcesSchema](variables/ReplaceRoomRatePlanResourcesSchema.md) | - |
| [RoomRateCurrencySchema](variables/RoomRateCurrencySchema.md) | - |
| [RoomRatePlanChannelMappingSchema](variables/RoomRatePlanChannelMappingSchema.md) | - |
| [RoomRatePlanSchema](variables/RoomRatePlanSchema.md) | - |
| [CreateRoomRatePlanSchema](variables/CreateRoomRatePlanSchema.md) | - |
| [UpdateRoomRatePlanSchema](variables/UpdateRoomRatePlanSchema.md) | - |
| [RoomSeasonSchema](variables/RoomSeasonSchema.md) | Room season schema. A named stretch of dates whose nightly room prices are a percent above or below the weekday price. |
| [DynamicFieldValueSchema](variables/DynamicFieldValueSchema.md) | Schema for dynamic field value types. Accepts any value type to support the various DynamicFieldType values (text, number, boolean, date, select options, etc.) |
| [AppointmentAdditionalInfoSchema](variables/AppointmentAdditionalInfoSchema.md) | Appointment Additional Info schema. Stores dynamic field values captured during appointment booking. |
| [CreateAppointmentAdditionalInfoSchema](variables/CreateAppointmentAdditionalInfoSchema.md) | Schema for creating appointment additional info. Omits auto-generated fields. |
| [UpdateAppointmentAdditionalInfoSchema](variables/UpdateAppointmentAdditionalInfoSchema.md) | Schema for updating appointment additional info. All fields optional except id (required). |
| [AppointmentFieldConfigChannelMappingSchema](variables/AppointmentFieldConfigChannelMappingSchema.md) | Per-integration external appointment field config ID mapping. |
| [AppointmentFieldConfigSchema](variables/AppointmentFieldConfigSchema.md) | Appointment Field Config schema. Organization-level field library for appointment booking forms. |
| [CreateAppointmentFieldConfigSchema](variables/CreateAppointmentFieldConfigSchema.md) | Schema for creating an appointment field config. Omits auto-generated fields. |
| [UpdateAppointmentFieldConfigSchema](variables/UpdateAppointmentFieldConfigSchema.md) | Schema for updating an appointment field config. All fields optional except id (required). |
| [ServiceCategoryChannelMappingSchema](variables/ServiceCategoryChannelMappingSchema.md) | Per-integration external service category ID mapping. |
| [ServiceChannelMappingSchema](variables/ServiceChannelMappingSchema.md) | Per-integration external service ID mapping. |
| [ServiceDurationSegmentsSchema](variables/ServiceDurationSegmentsSchema.md) | Service duration segments schema. Breaks down service time into distinct phases. |
| [ServiceDateRangeSchema](variables/ServiceDateRangeSchema.md) | Service date range schema. Defines seasonal availability or blackout periods. |
| [ServiceAvailabilitySchema](variables/ServiceAvailabilitySchema.md) | Service availability schema. Configures when a service is available for booking. |
| [ServiceAppointmentFieldConfigSchema](variables/ServiceAppointmentFieldConfigSchema.md) | Service-level appointment field configuration (embedded). Inherits from organization-level config and allows service-specific customization. |
| [ServiceCategorySchema](variables/ServiceCategorySchema.md) | Service Category schema. Groups related services for organization and display. |
| [CreateServiceCategorySchema](variables/CreateServiceCategorySchema.md) | Schema for creating a new service category. Omits auto-generated and server-managed fields. |
| [UpdateServiceCategorySchema](variables/UpdateServiceCategorySchema.md) | Schema for updating an existing service category. All fields optional except id (required). |
| [BusinessServiceConfigSchema](variables/BusinessServiceConfigSchema.md) | Business Service Configuration schema. Defines a service offering with pricing, scheduling, and booking rules. |
| [CreateBusinessServiceSchema](variables/CreateBusinessServiceSchema.md) | Schema for creating a new business service. Omits auto-generated and server-managed fields. |
| [UpdateBusinessServiceSchema](variables/UpdateBusinessServiceSchema.md) | Schema for updating an existing business service. All fields optional except id (required). |
| [AppointmentPricingSchema](variables/AppointmentPricingSchema.md) | Appointment pricing schema. The order pricing breakdown plus whether the amount is still an estimate. |
| [ServiceAppointmentSchema](variables/ServiceAppointmentSchema.md) | Service Appointment schema. Represents a scheduled appointment for a service. |
| [CreateServiceAppointmentSchema](variables/CreateServiceAppointmentSchema.md) | Schema for creating a new service appointment. Omits auto-generated fields, the platform-managed creation origin, event venue, payment status and check-in, and cancelReason (set during cancellation). |
| [UpdateServiceAppointmentSchema](variables/UpdateServiceAppointmentSchema.md) | Schema for updating an existing service appointment. All fields optional except id (required). Includes cancelReason for cancellation updates. paymentLinkRequested applies only when the appointment is created. |
| [ServiceAppointmentCheckInSchema](variables/ServiceAppointmentCheckInSchema.md) | An appointment's check-in; null until the attendee has checked in. Set by the platform through check-in only; read-only. |
| [ServiceCheckInSettingsSchema](variables/ServiceCheckInSettingsSchema.md) | When and how a class or service accepts check-in. Absent settings use the defaults. |
| [ServiceEventVenueSchema](variables/ServiceEventVenueSchema.md) | Service event venue schema. |
| [ServiceEventPublicationSchema](variables/ServiceEventPublicationSchema.md) | One existing dated occurrence selected for customer-facing event discovery. |
| [ServiceLocationConfigSchema](variables/ServiceLocationConfigSchema.md) | Service Location Configuration schema. Location-specific availability and overrides for a business service. |
| [CreateServiceLocationConfigSchema](variables/CreateServiceLocationConfigSchema.md) | Schema for creating a new service location configuration. Omits auto-generated and server-managed fields. |
| [UpdateServiceLocationConfigSchema](variables/UpdateServiceLocationConfigSchema.md) | Schema for updating an existing service location configuration. All fields optional except id (required); omitted fields, including those with a default on create, are left unchanged. |
| [ServicePersonChannelMappingSchema](variables/ServicePersonChannelMappingSchema.md) | Per-integration external service person ID mapping. |
| [ServicePersonSchema](variables/ServicePersonSchema.md) | Service Person schema. Represents a staff member or provider who can perform services. |
| [CreateServicePersonSchema](variables/CreateServicePersonSchema.md) | Schema for creating a new service person. Omits auto-generated fields. |
| [UpdateServicePersonSchema](variables/UpdateServicePersonSchema.md) | Schema for updating an existing service person. All fields optional except id (required). |
| [ServicePricingRuleConditionSchema](variables/ServicePricingRuleConditionSchema.md) | Service pricing rule condition schema. Extends common pricing conditions with service-specific targeting. |
| [ServicePricingRuleSchema](variables/ServicePricingRuleSchema.md) | Service Pricing Rule schema. Defines a pricing rule for service-based pricing adjustments. |
| [CreateServicePricingRuleSchema](variables/CreateServicePricingRuleSchema.md) | Schema for creating a new service pricing rule. Omits auto-generated and server-managed fields, includes optional placement for ordering. |
| [UpdateServicePricingRuleSchema](variables/UpdateServicePricingRuleSchema.md) | Schema for updating an existing service pricing rule. All fields optional except id (required). |
| [ServiceProviderSchema](variables/ServiceProviderSchema.md) | Service Provider join schema. Links services to providers with optional price/duration overrides. |
| [CreateServiceProviderSchema](variables/CreateServiceProviderSchema.md) | Schema for creating a new service provider assignment. Omits auto-generated fields. |
| [UpdateServiceProviderSchema](variables/UpdateServiceProviderSchema.md) | Schema for updating an existing service provider assignment. All fields optional except id (required). |
| [RecurringServiceScheduleEntrySchema](variables/RecurringServiceScheduleEntrySchema.md) | Recurring timetable entry. |
| [SingleServiceEventScheduleEntrySchema](variables/SingleServiceEventScheduleEntrySchema.md) | One-off dated event entry. |
| [ServiceScheduleExceptionSchema](variables/ServiceScheduleExceptionSchema.md) | Date-specific cancellation or override of a recurring timetable entry. Omitting providerId or serviceProviderId inherits the entry's value. |
| [FlexibleAppointmentSchedulingSchema](variables/FlexibleAppointmentSchedulingSchema.md) | Flexible appointment scheduling: slots come from provider and business availability. |
| [RecurringTimetableSchedulingSchema](variables/RecurringTimetableSchedulingSchema.md) | Recurring timetable scheduling. Entry IDs are unique; each exception references an existing entry, and at most one exception exists per entry and local date. |
| [SingleEventSchedulingSchema](variables/SingleEventSchedulingSchema.md) | Single-event scheduling. Event IDs are unique. |
| [ServiceSchedulingConfigurationSchema](variables/ServiceSchedulingConfigurationSchema.md) | Service scheduling configuration, discriminated by `mode`. |
| [LocalDateSchema](variables/LocalDateSchema.md) | Local date format schema (YYYY-MM-DD). |
| [TimezoneSchema](variables/TimezoneSchema.md) | Timezone identifier schema. |
| [TimeOfDayValueSchema](variables/TimeOfDayValueSchema.md) | Time of day value schema (h:mm AM/PM format). |
| [ServiceSlotQueryRequestSchema](variables/ServiceSlotQueryRequestSchema.md) | Service slot query request schema. Used to request available appointment slots for a service. |
| [ServiceCandidateSlotSchema](variables/ServiceCandidateSlotSchema.md) | Service candidate slot schema. Represents an available time slot for booking. |
| [ServiceSlotQueryResponseSchema](variables/ServiceSlotQueryResponseSchema.md) | Service slot query response schema. Contains available slots for the requested date. |
| [ServiceProviderTimeOffRecurrenceSchema](variables/ServiceProviderTimeOffRecurrenceSchema.md) | Recurrence rule for recurring time off. Defines which days of the week the time off applies. |
| [ServiceProviderTimeOffSchema](variables/ServiceProviderTimeOffSchema.md) | Service Provider Time Off schema. Represents a time period when a provider is unavailable for appointments. |
| [CreateServiceProviderTimeOffSchema](variables/CreateServiceProviderTimeOffSchema.md) | Schema for creating a new service provider time off record. Omits auto-generated fields. |
| [UpdateServiceProviderTimeOffSchema](variables/UpdateServiceProviderTimeOffSchema.md) | Schema for updating an existing service provider time off record. All fields optional except id (required). |
| [TaxRuleChannelMappingSchema](variables/TaxRuleChannelMappingSchema.md) | Tax rule channel mapping schema. Maps tax rules to external platform tax IDs. |
| [TaxRuleSchema](variables/TaxRuleSchema.md) | - |
| [CreateTaxRuleSchema](variables/CreateTaxRuleSchema.md) | Schema for creating a new tax rule. Omits auto-generated fields. Zod drops refinements on omit/partial, so the rate and effective-window rules are applied again here. |
| [UpdateTaxRuleSchema](variables/UpdateTaxRuleSchema.md) | Schema for updating an existing tax rule. All fields optional except id. An update carries only the fields it changes, so the rate and effective-window rules are checked by the service against the stored rule with the change applied. |

## References

### PricingChannel

Re-exports [PricingChannel](../type-definitions/enumerations/PricingChannel.md)

***

### PricingRuleAdjustmentType

Re-exports [PricingRuleAdjustmentType](../type-definitions/enumerations/PricingRuleAdjustmentType.md)

***

### PricingRuleApplyLevel

Re-exports [PricingRuleApplyLevel](../type-definitions/enumerations/PricingRuleApplyLevel.md)
