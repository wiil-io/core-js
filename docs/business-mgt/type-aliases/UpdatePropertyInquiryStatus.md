[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / UpdatePropertyInquiryStatus

# Type Alias: UpdatePropertyInquiryStatus

```ts
type UpdatePropertyInquiryStatus = {
  id: string;
  status: PropertyInquiryStatus;
  scheduledViewingDate?: number | null;
  viewingCompleted?: boolean;
  viewingNotes?: string | null;
  followUpDate?: number | null;
  followUpNotes?: string | null;
};
```

Defined in: [src/core/business-mgt/property-management/property-inquiry.schema.ts:146](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/property-management/property-inquiry.schema.ts#L146)

Schema for quick status update on property inquiry.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:130](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/property-management/property-inquiry.schema.ts#L130) |
| <a id="status"></a> `status` | [`PropertyInquiryStatus`](../../type-definitions/enumerations/PropertyInquiryStatus.md) | [src/core/business-mgt/property-management/property-inquiry.schema.ts:131](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/property-management/property-inquiry.schema.ts#L131) |
| <a id="scheduledviewingdate"></a> `scheduledViewingDate?` | `number` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:132](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/property-management/property-inquiry.schema.ts#L132) |
| <a id="viewingcompleted"></a> `viewingCompleted?` | `boolean` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:133](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/property-management/property-inquiry.schema.ts#L133) |
| <a id="viewingnotes"></a> `viewingNotes?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:134](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/property-management/property-inquiry.schema.ts#L134) |
| <a id="followupdate"></a> `followUpDate?` | `number` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:135](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/property-management/property-inquiry.schema.ts#L135) |
| <a id="followupnotes"></a> `followUpNotes?` | `string` \| `null` | [src/core/business-mgt/property-management/property-inquiry.schema.ts:136](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/business-mgt/property-management/property-inquiry.schema.ts#L136) |
