[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../README.md) / type-definitions

# type-definitions

## Fileoverview

Central export point for all type definitions.

## Enumerations

| Enumeration | Description |
| ------ | ------ |
| [ServiceStatus](enumerations/ServiceStatus.md) | Service status enumeration for organizations and projects. |
| [ServiceSuspensionType](enumerations/ServiceSuspensionType.md) | Service suspension type enumeration. |
| [BusinessSupportServices](enumerations/BusinessSupportServices.md) | Business support services enumeration. |
| [BusinessIntegrationProvider](enumerations/BusinessIntegrationProvider.md) | External business platform a record is integrated with. |
| [CatalogItemDraftState](enumerations/CatalogItemDraftState.md) | Pending change a working draft holds on a catalog item. |
| [CalendarProvider](enumerations/CalendarProvider.md) | - |
| [ResourceType](enumerations/ResourceType.md) | Reservation resource type. Identifies the kind of resource used by reservation and resource-management schemas. |
| [ResourceReservationDurationUnit](enumerations/ResourceReservationDurationUnit.md) | - |
| [ReservationSettingType](enumerations/ReservationSettingType.md) | - |
| [ReservationStatus](enumerations/ReservationStatus.md) | Reservation lifecycle status. Shared status enum for table and room reservation workflows. |
| [AppointmentStatus](enumerations/AppointmentStatus.md) | - |
| [ServiceProviderTimeOffType](enumerations/ServiceProviderTimeOffType.md) | - |
| [ServiceProviderTimeOffStatus](enumerations/ServiceProviderTimeOffStatus.md) | - |
| [OrderStatus](enumerations/OrderStatus.md) | - |
| [PaymentStatus](enumerations/PaymentStatus.md) | - |
| [MenuOrderType](enumerations/MenuOrderType.md) | - |
| [CatalogTransactionCreationOrigin](enumerations/CatalogTransactionCreationOrigin.md) | Where an order, appointment or reservation was created. Server-owned and read-only. |
| [InventoryUnit](enumerations/InventoryUnit.md) | - |
| [StockStatus](enumerations/StockStatus.md) | - |
| [PreferredContactMethod](enumerations/PreferredContactMethod.md) | - |
| [BestTimeToCall](enumerations/BestTimeToCall.md) | - |
| [PropertyType](enumerations/PropertyType.md) | - |
| [PropertySubType](enumerations/PropertySubType.md) | - |
| [ListingType](enumerations/ListingType.md) | - |
| [ListingStatus](enumerations/ListingStatus.md) | - |
| [PropertyCondition](enumerations/PropertyCondition.md) | - |
| [RentalPeriod](enumerations/RentalPeriod.md) | - |
| [DepositStatus](enumerations/DepositStatus.md) | - |
| [PropertyInquiryType](enumerations/PropertyInquiryType.md) | - |
| [PropertyInquiryStatus](enumerations/PropertyInquiryStatus.md) | - |
| [TaxScope](enumerations/TaxScope.md) | - |
| [TaxRateType](enumerations/TaxRateType.md) | - |
| [TaxCatalogScope](enumerations/TaxCatalogScope.md) | - |
| [DiscountScope](enumerations/DiscountScope.md) | - |
| [DiscountType](enumerations/DiscountType.md) | - |
| [DiscountCatalogScope](enumerations/DiscountCatalogScope.md) | - |
| [PricingRuleApplyLevel](enumerations/PricingRuleApplyLevel.md) | - |
| [PricingRuleAdjustmentType](enumerations/PricingRuleAdjustmentType.md) | - |
| [PricingChannel](enumerations/PricingChannel.md) | - |
| [VariantAxisType](enumerations/VariantAxisType.md) | - |
| [CallRequestStatus](enumerations/CallRequestStatus.md) | Call request status for outbound call lifecycle tracking. |
| [ScheduleType](enumerations/ScheduleType.md) | Schedule type for outbound call timing configuration. |
| [EmailStatus](enumerations/EmailStatus.md) | Email delivery status for tracking email lifecycle. |
| [SmsStatus](enumerations/SmsStatus.md) | SMS delivery status for tracking message lifecycle. |
| [OutboundTemplateChannel](enumerations/OutboundTemplateChannel.md) | Outbound template channel types. |
| [DynamicFieldType](enumerations/DynamicFieldType.md) | Dynamic Field Types |
| [KnowledgeBaseProcessingStatus](enumerations/KnowledgeBaseProcessingStatus.md) | - |
| [KnowledgeTypes](enumerations/KnowledgeTypes.md) | - |
| [StorageTier](enumerations/StorageTier.md) | - |
| [DeploymentType](enumerations/DeploymentType.md) | - |
| [DeploymentStatus](enumerations/DeploymentStatus.md) | - |
| [ProviderType](enumerations/ProviderType.md) | - |
| [PhonePurchaseStatus](enumerations/PhonePurchaseStatus.md) | - |
| [PhoneStatus](enumerations/PhoneStatus.md) | - |
| [PhoneNumberType](enumerations/PhoneNumberType.md) | - |
| [MobilePlatform](enumerations/MobilePlatform.md) | - |
| [OttCommunicationType](enumerations/OttCommunicationType.md) | - |
| [DeploymentProvisioningType](enumerations/DeploymentProvisioningType.md) | - |
| [AssistantType](enumerations/AssistantType.md) | - |
| [LLMType](enumerations/LLMType.md) | - |
| [SupportedProprietor](enumerations/SupportedProprietor.md) | - |
| [AgentRoleTemplateIdentifier](enumerations/AgentRoleTemplateIdentifier.md) | - |

## Type Aliases

| Type Alias | Description |
| ------ | ------ |
| [BusinessIntegrationChannelMappingBase](type-aliases/BusinessIntegrationChannelMappingBase.md) | Business integration identity shared by every external entity mapping. |
| [ExternalRef](type-aliases/ExternalRef.md) | External reference schema for records synchronized with or imported from an external system. |
| [CatalogItemDraftStatus](type-aliases/CatalogItemDraftStatus.md) | Public view of a catalog item's pending draft change: its state only. |
| [TimeSlot](type-aliases/TimeSlot.md) | Time slot schema for scheduling. Defines a start and end time in HH:MM format. |
| [BreakTime](type-aliases/BreakTime.md) | Break time schema (alias for TimeSlotSchema). |
| [SimpleDaySchedule](type-aliases/SimpleDaySchedule.md) | Simple day schedule schema. Defines basic availability for a single day. |
| [DaySchedule](type-aliases/DaySchedule.md) | Day schedule schema with break times. Extends simple day schedule with break periods. |
| [SimpleWeeklySchedule](type-aliases/SimpleWeeklySchedule.md) | Simple weekly schedule schema. Record of day index (0-6) to simple day schedule. |
| [WeeklySchedule](type-aliases/WeeklySchedule.md) | Weekly schedule schema with breaks. Record of day index (0-6) to full day schedule with breaks. |
| [DisplayOrderPositionMode](type-aliases/DisplayOrderPositionMode.md) | Display order position mode enum. |
| [DisplayOrderPositionIntent](type-aliases/DisplayOrderPositionIntent.md) | Display order position intent schema. |
| [CreateDisplayOrderPlacement](type-aliases/CreateDisplayOrderPlacement.md) | Create display order placement schema for create-time positioning. |
| [AgentCapabilities](type-aliases/AgentCapabilities.md) | - |

## Variables

| Variable | Description |
| ------ | ------ |
| [BusinessIntegrationChannelMappingBaseSchema](variables/BusinessIntegrationChannelMappingBaseSchema.md) | Business integration identity shared by every external entity mapping. |
| [ExternalRefSchema](variables/ExternalRefSchema.md) | External reference schema for records synchronized with or imported from an external system. |
| [CatalogItemDraftStatusSchema](variables/CatalogItemDraftStatusSchema.md) | Public view of a catalog item's pending draft change: its state only. |
| [CatalogTransactionCreationOriginSchema](variables/CatalogTransactionCreationOriginSchema.md) | - |
| [TimeSlotSchema](variables/TimeSlotSchema.md) | Time slot schema for scheduling. Defines a start and end time in HH:MM format. |
| [BreakTimeSchema](variables/BreakTimeSchema.md) | Break time schema (alias for TimeSlotSchema). |
| [SimpleDayScheduleSchema](variables/SimpleDayScheduleSchema.md) | Simple day schedule schema. Defines basic availability for a single day. |
| [DayScheduleSchema](variables/DayScheduleSchema.md) | Day schedule schema with break times. Extends simple day schedule with break periods. |
| [SimpleWeeklyScheduleSchema](variables/SimpleWeeklyScheduleSchema.md) | Simple weekly schedule schema. Record of day index (0-6) to simple day schedule. |
| [WeeklyScheduleSchema](variables/WeeklyScheduleSchema.md) | Weekly schedule schema with breaks. Record of day index (0-6) to full day schedule with breaks. |
| [DisplayOrderPositionModeSchema](variables/DisplayOrderPositionModeSchema.md) | Display order position mode enum. |
| [DisplayOrderPositionIntentSchema](variables/DisplayOrderPositionIntentSchema.md) | Display order position intent schema. |
| [CreateDisplayOrderPlacementSchema](variables/CreateDisplayOrderPlacementSchema.md) | Create display order placement schema for create-time positioning. |
| [DynamicFieldTypes](variables/DynamicFieldTypes.md) | Array of all dynamic field types for Zod enum usage |
| [AgentCapabilities](variables/AgentCapabilities.md) | - |
