[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / PropertyInquiryFilters

# Interface: PropertyInquiryFilters

Defined in: [src/core/business-mgt/property-management/property-inquiry.schema.ts:156](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L156)

Property inquiry filter options.
 PropertyInquiryFilters

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="search"></a> `search?` | `string` | Text search across message/notes | [src/core/business-mgt/property-management/property-inquiry.schema.ts:158](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L158) |
| <a id="propertyid"></a> `propertyId?` | `string` | Filter by property ID | [src/core/business-mgt/property-management/property-inquiry.schema.ts:160](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L160) |
| <a id="customerid"></a> `customerId?` | `string` | Filter by customer ID | [src/core/business-mgt/property-management/property-inquiry.schema.ts:162](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L162) |
| <a id="status"></a> `status?` | [`PropertyInquiryStatus`](../../type-definitions/enumerations/PropertyInquiryStatus.md)[] | Filter by status(es) | [src/core/business-mgt/property-management/property-inquiry.schema.ts:164](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L164) |
| <a id="inquirytype"></a> `inquiryType?` | [`PropertyInquiryType`](../../type-definitions/enumerations/PropertyInquiryType.md) | Filter by inquiry type | [src/core/business-mgt/property-management/property-inquiry.schema.ts:166](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L166) |
| <a id="assignedagentid"></a> `assignedAgentId?` | `string` | Filter by assigned agent | [src/core/business-mgt/property-management/property-inquiry.schema.ts:168](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L168) |
| <a id="source"></a> `source?` | `string` | Filter by source | [src/core/business-mgt/property-management/property-inquiry.schema.ts:170](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L170) |
| <a id="convertedtotransaction"></a> `convertedToTransaction?` | `boolean` | Filter by conversion status | [src/core/business-mgt/property-management/property-inquiry.schema.ts:172](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L172) |
| <a id="interestedinbuying"></a> `interestedInBuying?` | `boolean` | Filter by buying interest | [src/core/business-mgt/property-management/property-inquiry.schema.ts:174](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L174) |
| <a id="interestedinrenting"></a> `interestedInRenting?` | `boolean` | Filter by renting interest | [src/core/business-mgt/property-management/property-inquiry.schema.ts:176](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L176) |
| <a id="viewingcompleted"></a> `viewingCompleted?` | `boolean` | Filter by viewing completed status | [src/core/business-mgt/property-management/property-inquiry.schema.ts:178](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L178) |
| <a id="daterange"></a> `dateRange?` | \{ `start?`: `number`; `end?`: `number`; \} | Filter by createdAt range (Unix milliseconds) | [src/core/business-mgt/property-management/property-inquiry.schema.ts:180](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L180) |
| `dateRange.start?` | `number` | - | [src/core/business-mgt/property-management/property-inquiry.schema.ts:180](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L180) |
| `dateRange.end?` | `number` | - | [src/core/business-mgt/property-management/property-inquiry.schema.ts:180](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L180) |
| <a id="followupdaterange"></a> `followUpDateRange?` | \{ `start?`: `number`; `end?`: `number`; \} | Filter by follow-up date range (Unix seconds) | [src/core/business-mgt/property-management/property-inquiry.schema.ts:182](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L182) |
| `followUpDateRange.start?` | `number` | - | [src/core/business-mgt/property-management/property-inquiry.schema.ts:182](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L182) |
| `followUpDateRange.end?` | `number` | - | [src/core/business-mgt/property-management/property-inquiry.schema.ts:182](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-inquiry.schema.ts#L182) |
