[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / EmailRecordType

# Enumeration: EmailRecordType

Defined in: [src/core/conversation/outbound-email.schema.ts:26](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-email.schema.ts#L26)

Business purpose of an email.

Email requests created through the API are always `merchant_request`; the other values
identify emails the platform sends or receives on the organization's behalf.

## Enumeration Members

| Enumeration Member | Value | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="merchant_notification"></a> `MERCHANT_NOTIFICATION` | `"merchant_notification"` | Notification sent to the merchant by the platform | [src/core/conversation/outbound-email.schema.ts:28](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-email.schema.ts#L28) |
| <a id="customer_notification"></a> `CUSTOMER_NOTIFICATION` | `"customer_notification"` | Notification sent to one of the merchant's customers by the platform | [src/core/conversation/outbound-email.schema.ts:30](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-email.schema.ts#L30) |
| <a id="merchant_request"></a> `MERCHANT_REQUEST` | `"merchant_request"` | Email requested by the merchant (API or console) | [src/core/conversation/outbound-email.schema.ts:32](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-email.schema.ts#L32) |
| <a id="inbound"></a> `INBOUND` | `"inbound"` | Email received by the organization | [src/core/conversation/outbound-email.schema.ts:34](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/conversation/outbound-email.schema.ts#L34) |
