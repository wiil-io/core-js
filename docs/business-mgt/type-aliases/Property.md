[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / Property

# Type Alias: Property

```ts
type Property = {
  id: string;
  createdAt?: number;
  updatedAt?: number;
  categoryId: string;
  category?: {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     name: string;
     description?: string;
     propertyType: PropertyType;
     displayOrder?: number;
     isDefault: boolean;
     draft?:   | {
        state: CatalogItemDraftState;
      }
        | null;
  };
  title: string;
  description?: string | null;
  propertyType: PropertyType;
  propertySubType: PropertySubType;
  addressId: string;
  address?:   | {
     id: string;
     createdAt?: number;
     updatedAt?: number;
     street: string;
     unit?: string | null;
     city: string;
     state: string;
     postalCode?: string | null;
     country: string;
     coordinates?:   | {
        latitude: number;
        longitude: number;
      }
        | null;
     neighborhood?: string | null;
     district?: string | null;
     isVerified: boolean;
     verifiedAt?: number | null;
     primaryUserAccountId?: string | null;
     draft?:   | {
        state: CatalogItemDraftState;
      }
        | null;
   }
     | null;
  listingType: ListingType;
  listingStatus: ListingStatus;
  salePrice?: number | null;
  salePriceCurrency: string;
  rentalPrice?: number | null;
  rentalPeriod?:   | DAILY
     | WEEKLY
     | MONTHLY
     | YEARLY
     | null;
  rentalPriceCurrency: string;
  priceNegotiable: boolean;
  features?: {
     parkingSpaces?: number | null;
     amenities: string[];
     utilities: string[];
  };
  condition?:   | NEW
     | EXCELLENT
     | GOOD
     | FAIR
     | NEEDS_WORK
     | null;
  furnished: boolean;
  images: string[];
  virtualTourUrl?: string | null;
  videoUrl?: string | null;
  availableFrom?: number | null;
  availableTo?: number | null;
  isActive: boolean;
  isFeatured: boolean;
  isVerified: boolean;
  externalId?: string | null;
  mlsNumber?: string | null;
  residentialDetails?:   | {
     bedrooms: number;
     bathrooms: number;
     halfBaths?: number | null;
     squareFootage: number;
     lotSize?: number | null;
     lotSizeUnit: "sqft" | "acres" | "sqm" | "hectares";
     yearBuilt?: number | null;
     floors?: number | null;
     basementType?: "none" | "partial" | "unfinished" | "finished" | null;
     atticFinished?: boolean | null;
     heatingType?: string | null;
     coolingType?: string | null;
     roofType?: string | null;
     exteriorMaterial?: string | null;
     garageSpaces?: number | null;
     hasPool: boolean;
     hasFireplace: boolean;
   }
     | null;
  commercialDetails?:   | {
     squareFootage: number;
     usableSquareFootage?: number | null;
     floors?: number | null;
     ceilingHeight?: number | null;
     loadingDocks?: number | null;
     driveInDoors?: number | null;
     freightElevator: boolean;
     passengerElevator: boolean;
     zoningType: string;
     yearBuilt?: number | null;
     previousUse?: string | null;
     buildOutStatus?: "partial" | "shell" | "turnkey" | null;
     hvacType?: string | null;
     powerCapacity?: string | null;
     sprinklerSystem: boolean;
   }
     | null;
  landDetails?:   | {
     lotSize: number;
     lotSizeUnit: "sqft" | "acres" | "sqm" | "hectares";
     zoning: string;
     topography?: "flat" | "sloped" | "hilly" | "mixed" | null;
     roadFrontage?: number | null;
     roadAccess?: "none" | "paved" | "gravel" | "dirt" | null;
     utilitiesAvailable: string[];
     waterSource?: "none" | "unknown" | "municipal" | "well" | null;
     sewerType?: "none" | "unknown" | "municipal" | "septic" | null;
     soilType?: string | null;
     floodZone: boolean;
     floodZoneDesignation?: string | null;
     easements?: string | null;
     surveyAvailable: boolean;
     mineralRights?: "partial" | "unknown" | "included" | "excluded" | null;
     timberValue?: number | null;
   }
     | null;
  draft?:   | {
     state: CatalogItemDraftState;
   }
     | null;
};
```

Defined in: [src/core/business-mgt/property-management/property-config.schema.ts:416](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L416)

Property schema.
Main property listing with pricing, details, and type-specific information.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L8) |
| <a id="createdat"></a> `createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L9) |
| <a id="updatedat"></a> `updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L10) |
| <a id="categoryid"></a> `categoryId` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:276](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L276) |
| <a id="category"></a> `category?` | \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `name`: `string`; `description?`: `string`; `propertyType`: [`PropertyType`](../../type-definitions/enumerations/PropertyType.md); `displayOrder?`: `number`; `isDefault`: `boolean`; `draft?`: \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null`; \} | [src/core/business-mgt/property-management/property-config.schema.ts:277](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L277) |
| `category.id` | `string` | [src/core/base.schema.ts:8](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L8) |
| `category.createdAt?` | `number` | [src/core/base.schema.ts:9](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L9) |
| `category.updatedAt?` | `number` | [src/core/base.schema.ts:10](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/base.schema.ts#L10) |
| `category.name` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:40](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L40) |
| `category.description?` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:41](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L41) |
| `category.propertyType` | [`PropertyType`](../../type-definitions/enumerations/PropertyType.md) | [src/core/business-mgt/property-management/property-config.schema.ts:42](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L42) |
| `category.displayOrder?` | `number` | [src/core/business-mgt/property-management/property-config.schema.ts:43](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L43) |
| `category.isDefault` | `boolean` | [src/core/business-mgt/property-management/property-config.schema.ts:44](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L44) |
| `category.draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:45](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L45) |
| <a id="title"></a> `title` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:280](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L280) |
| <a id="description"></a> `description?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:281](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L281) |
| <a id="propertytype"></a> `propertyType` | [`PropertyType`](../../type-definitions/enumerations/PropertyType.md) | [src/core/business-mgt/property-management/property-config.schema.ts:282](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L282) |
| <a id="propertysubtype"></a> `propertySubType` | [`PropertySubType`](../../type-definitions/enumerations/PropertySubType.md) | [src/core/business-mgt/property-management/property-config.schema.ts:283](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L283) |
| <a id="addressid"></a> `addressId` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:286](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L286) |
| <a id="address"></a> `address?` | \| \{ `id`: `string`; `createdAt?`: `number`; `updatedAt?`: `number`; `street`: `string`; `unit?`: `string` \| `null`; `city`: `string`; `state`: `string`; `postalCode?`: `string` \| `null`; `country`: `string`; `coordinates?`: \| \{ `latitude`: `number`; `longitude`: `number`; \} \| `null`; `neighborhood?`: `string` \| `null`; `district?`: `string` \| `null`; `isVerified`: `boolean`; `verifiedAt?`: `number` \| `null`; `primaryUserAccountId?`: `string` \| `null`; `draft?`: \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null`; \} \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:287](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L287) |
| <a id="listingtype"></a> `listingType` | [`ListingType`](../../type-definitions/enumerations/ListingType.md) | [src/core/business-mgt/property-management/property-config.schema.ts:290](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L290) |
| <a id="listingstatus"></a> `listingStatus` | [`ListingStatus`](../../type-definitions/enumerations/ListingStatus.md) | [src/core/business-mgt/property-management/property-config.schema.ts:291](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L291) |
| <a id="saleprice"></a> `salePrice?` | `number` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:294](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L294) |
| <a id="salepricecurrency"></a> `salePriceCurrency` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:295](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L295) |
| <a id="rentalprice"></a> `rentalPrice?` | `number` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:298](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L298) |
| <a id="rentalperiod"></a> `rentalPeriod?` | \| [`DAILY`](../../type-definitions/enumerations/RentalPeriod.md#daily) \| [`WEEKLY`](../../type-definitions/enumerations/RentalPeriod.md#weekly) \| [`MONTHLY`](../../type-definitions/enumerations/RentalPeriod.md#monthly) \| [`YEARLY`](../../type-definitions/enumerations/RentalPeriod.md#yearly) \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:299](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L299) |
| <a id="rentalpricecurrency"></a> `rentalPriceCurrency` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:300](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L300) |
| <a id="pricenegotiable"></a> `priceNegotiable` | `boolean` | [src/core/business-mgt/property-management/property-config.schema.ts:303](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L303) |
| <a id="features"></a> `features?` | \{ `parkingSpaces?`: `number` \| `null`; `amenities`: `string`[]; `utilities`: `string`[]; \} | [src/core/business-mgt/property-management/property-config.schema.ts:306](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L306) |
| `features.parkingSpaces?` | `number` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:104](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L104) |
| `features.amenities` | `string`[] | [src/core/business-mgt/property-management/property-config.schema.ts:105](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L105) |
| `features.utilities` | `string`[] | [src/core/business-mgt/property-management/property-config.schema.ts:106](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L106) |
| <a id="condition"></a> `condition?` | \| [`NEW`](../../type-definitions/enumerations/PropertyCondition.md#new) \| [`EXCELLENT`](../../type-definitions/enumerations/PropertyCondition.md#excellent) \| [`GOOD`](../../type-definitions/enumerations/PropertyCondition.md#good) \| [`FAIR`](../../type-definitions/enumerations/PropertyCondition.md#fair) \| [`NEEDS_WORK`](../../type-definitions/enumerations/PropertyCondition.md#needs_work) \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:309](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L309) |
| <a id="furnished"></a> `furnished` | `boolean` | [src/core/business-mgt/property-management/property-config.schema.ts:310](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L310) |
| <a id="images"></a> `images` | `string`[] | [src/core/business-mgt/property-management/property-config.schema.ts:313](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L313) |
| <a id="virtualtoururl"></a> `virtualTourUrl?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:314](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L314) |
| <a id="videourl"></a> `videoUrl?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:315](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L315) |
| <a id="availablefrom"></a> `availableFrom?` | `number` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:318](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L318) |
| <a id="availableto"></a> `availableTo?` | `number` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:319](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L319) |
| <a id="isactive"></a> `isActive` | `boolean` | [src/core/business-mgt/property-management/property-config.schema.ts:322](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L322) |
| <a id="isfeatured"></a> `isFeatured` | `boolean` | [src/core/business-mgt/property-management/property-config.schema.ts:323](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L323) |
| <a id="isverified"></a> `isVerified` | `boolean` | [src/core/business-mgt/property-management/property-config.schema.ts:324](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L324) |
| <a id="externalid"></a> `externalId?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:327](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L327) |
| <a id="mlsnumber"></a> `mlsNumber?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:328](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L328) |
| <a id="residentialdetails"></a> `residentialDetails?` | \| \{ `bedrooms`: `number`; `bathrooms`: `number`; `halfBaths?`: `number` \| `null`; `squareFootage`: `number`; `lotSize?`: `number` \| `null`; `lotSizeUnit`: `"sqft"` \| `"acres"` \| `"sqm"` \| `"hectares"`; `yearBuilt?`: `number` \| `null`; `floors?`: `number` \| `null`; `basementType?`: `"none"` \| `"partial"` \| `"unfinished"` \| `"finished"` \| `null`; `atticFinished?`: `boolean` \| `null`; `heatingType?`: `string` \| `null`; `coolingType?`: `string` \| `null`; `roofType?`: `string` \| `null`; `exteriorMaterial?`: `string` \| `null`; `garageSpaces?`: `number` \| `null`; `hasPool`: `boolean`; `hasFireplace`: `boolean`; \} \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:331](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L331) |
| <a id="commercialdetails"></a> `commercialDetails?` | \| \{ `squareFootage`: `number`; `usableSquareFootage?`: `number` \| `null`; `floors?`: `number` \| `null`; `ceilingHeight?`: `number` \| `null`; `loadingDocks?`: `number` \| `null`; `driveInDoors?`: `number` \| `null`; `freightElevator`: `boolean`; `passengerElevator`: `boolean`; `zoningType`: `string`; `yearBuilt?`: `number` \| `null`; `previousUse?`: `string` \| `null`; `buildOutStatus?`: `"partial"` \| `"shell"` \| `"turnkey"` \| `null`; `hvacType?`: `string` \| `null`; `powerCapacity?`: `string` \| `null`; `sprinklerSystem`: `boolean`; \} \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:332](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L332) |
| <a id="landdetails"></a> `landDetails?` | \| \{ `lotSize`: `number`; `lotSizeUnit`: `"sqft"` \| `"acres"` \| `"sqm"` \| `"hectares"`; `zoning`: `string`; `topography?`: `"flat"` \| `"sloped"` \| `"hilly"` \| `"mixed"` \| `null`; `roadFrontage?`: `number` \| `null`; `roadAccess?`: `"none"` \| `"paved"` \| `"gravel"` \| `"dirt"` \| `null`; `utilitiesAvailable`: `string`[]; `waterSource?`: `"none"` \| `"unknown"` \| `"municipal"` \| `"well"` \| `null`; `sewerType?`: `"none"` \| `"unknown"` \| `"municipal"` \| `"septic"` \| `null`; `soilType?`: `string` \| `null`; `floodZone`: `boolean`; `floodZoneDesignation?`: `string` \| `null`; `easements?`: `string` \| `null`; `surveyAvailable`: `boolean`; `mineralRights?`: `"partial"` \| `"unknown"` \| `"included"` \| `"excluded"` \| `null`; `timberValue?`: `number` \| `null`; \} \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:333](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L333) |
| <a id="draft"></a> `draft?` | \| \{ `state`: [`CatalogItemDraftState`](../../type-definitions/enumerations/CatalogItemDraftState.md); \} \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:336](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/business-mgt/property-management/property-config.schema.ts#L336) |
