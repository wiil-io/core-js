[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.85**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [conversation](../README.md) / ServiceConversationConfigType

# ~~Type Alias: ServiceConversationConfigType~~

```ts
type ServiceConversationConfigType = {
  channel_id: string;
  project_id: string;
  deployment_config_id: string;
  channel_identifier: string;
  instruction_config_id?: string | null;
  partner_user_id?: string;
  conversation_type: ServiceConversationType;
  model_id?: string;
  user_id?: number;
  created_at: number;
  messages?:   | (
     | {
     conversation_config_id: string;
     message: string;
     timestamp: number;
     llm_conversation_id?: string | null;
     message_type: USER;
     user_message_id?: string | null;
     last_assistant_message_id?: string;
   }
     | {
     conversation_config_id: string;
     message: string;
     timestamp: number;
     llm_conversation_id?: string | null;
     message_type: AGENT;
     assistant_message_id: string;
     last_user_message_id?: string;
   }
     | {
     conversation_config_id: string;
     message: string;
     timestamp: number;
     llm_conversation_id?: string | null;
     subject: string;
     isEmail: true;
     message_type: USER;
     provider_message_id?: string | null;
   }
     | {
     conversation_config_id: string;
     message: string;
     timestamp: number;
     llm_conversation_id?: string | null;
     subject: string;
     isEmail: true;
     message_type: AGENT;
   }
     | {
     conversation_config_id: string;
     message: string;
     timestamp: number;
     llm_conversation_id?: string | null;
     message_type: HUMAN_AGENT;
     agent_message_id: string;
     agent_session_id: string;
     last_user_message_id?: string;
   }
     | {
     conversation_config_id: string;
     message: string;
     timestamp: number;
     llm_conversation_id?: string | null;
     subject: string;
     isEmail: true;
     message_type: HUMAN_AGENT;
     agent_session_id: string;
   }
     | {
     conversation_config_id: string;
     message: string;
     timestamp: number;
     llm_conversation_id?: string | null;
     message_type: SYSTEM;
     system_message_id: string;
     event_type: SystemMessageEventType;
     metadata?: Record<string, unknown>;
   })[]
     | null;
  is_campaign: boolean;
  customer_id?: string | null;
  location_id?: string | null;
  status?:   | PENDING
     | STARTED
     | ACTIVE
     | PAUSED
     | ENDED
     | SUMMARIZED
     | UPDATED_SUMMARIZED
     | null;
  durationInSeconds: number;
  stt_model_id?: string | null;
  tts_model_id?: string | null;
  conversationSummary?:   | {
     summary: string;
     key_points: string[];
     action_items: string[];
     sentiment: ConversationSummarySentiment;
   }
     | null;
  created_day?: string;
  state_history?:   | {
     status: ConversationStatus;
     timestamp: number;
     reason?: string | null;
     metadata?: Record<string, any> | null;
   }[]
     | null;
  updated_at?: number | null;
  deleted_at?: number | null;
  is_test_conversation: boolean;
  conversation_context?:   | {
     message?: string;
     productId?: string;
     menuItemId?: string;
     serviceId?: string;
     propertyId?: string;
     resourceId?: string;
     requiredServiceId?: string;
     locationId?: string;
   }
     | null;
  id: string;
  record_id?: string | null;
  provider_message_id?: string | null;
  direction?:   | INBOUND
     | OUTBOUND
     | null;
  resource_url?: string | null;
  call_transfer?:   | {
     transfer_type?: "blind" | "warm" | null;
     transfer_target: string;
     transfer_initiated_at?: number;
     transfer_completed_at?: number;
     transfer_status: "pending" | "completed" | "failed" | "returned";
     transfer_reason?: string;
   }
     | null;
};
```

Defined in: [src/core/conversation/conversation-config.schema.ts:297](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L297)

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="channel_id"></a> `channel_id` | `string` | [src/core/conversation/conversation-config.schema.ts:171](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L171) |
| <a id="project_id"></a> `project_id` | `string` | [src/core/conversation/conversation-config.schema.ts:172](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L172) |
| <a id="deployment_config_id"></a> `deployment_config_id` | `string` | [src/core/conversation/conversation-config.schema.ts:173](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L173) |
| <a id="channel_identifier"></a> `channel_identifier` | `string` | [src/core/conversation/conversation-config.schema.ts:174](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L174) |
| <a id="instruction_config_id"></a> `instruction_config_id?` | `string` \| `null` | [src/core/conversation/conversation-config.schema.ts:175](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L175) |
| <a id="partner_user_id"></a> `partner_user_id?` | `string` | [src/core/conversation/conversation-config.schema.ts:176](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L176) |
| <a id="conversation_type"></a> `conversation_type` | [`ServiceConversationType`](../../type-definitions/enumerations/ServiceConversationType.md) | [src/core/conversation/conversation-config.schema.ts:177](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L177) |
| <a id="model_id"></a> `model_id?` | `string` | [src/core/conversation/conversation-config.schema.ts:178](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L178) |
| <a id="user_id"></a> `user_id?` | `number` | [src/core/conversation/conversation-config.schema.ts:179](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L179) |
| <a id="created_at"></a> `created_at` | `number` | [src/core/conversation/conversation-config.schema.ts:180](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L180) |
| <a id="messages"></a> `messages?` | \| ( \| \{ `conversation_config_id`: `string`; `message`: `string`; `timestamp`: `number`; `llm_conversation_id?`: `string` \| `null`; `message_type`: [`USER`](../enumerations/MessageType.md#user); `user_message_id?`: `string` \| `null`; `last_assistant_message_id?`: `string`; \} \| \{ `conversation_config_id`: `string`; `message`: `string`; `timestamp`: `number`; `llm_conversation_id?`: `string` \| `null`; `message_type`: [`AGENT`](../enumerations/MessageType.md#agent); `assistant_message_id`: `string`; `last_user_message_id?`: `string`; \} \| \{ `conversation_config_id`: `string`; `message`: `string`; `timestamp`: `number`; `llm_conversation_id?`: `string` \| `null`; `subject`: `string`; `isEmail`: `true`; `message_type`: [`USER`](../enumerations/MessageType.md#user); `provider_message_id?`: `string` \| `null`; \} \| \{ `conversation_config_id`: `string`; `message`: `string`; `timestamp`: `number`; `llm_conversation_id?`: `string` \| `null`; `subject`: `string`; `isEmail`: `true`; `message_type`: [`AGENT`](../enumerations/MessageType.md#agent); \} \| \{ `conversation_config_id`: `string`; `message`: `string`; `timestamp`: `number`; `llm_conversation_id?`: `string` \| `null`; `message_type`: [`HUMAN_AGENT`](../enumerations/MessageType.md#human_agent); `agent_message_id`: `string`; `agent_session_id`: `string`; `last_user_message_id?`: `string`; \} \| \{ `conversation_config_id`: `string`; `message`: `string`; `timestamp`: `number`; `llm_conversation_id?`: `string` \| `null`; `subject`: `string`; `isEmail`: `true`; `message_type`: [`HUMAN_AGENT`](../enumerations/MessageType.md#human_agent); `agent_session_id`: `string`; \} \| \{ `conversation_config_id`: `string`; `message`: `string`; `timestamp`: `number`; `llm_conversation_id?`: `string` \| `null`; `message_type`: [`SYSTEM`](../enumerations/MessageType.md#system); `system_message_id`: `string`; `event_type`: [`SystemMessageEventType`](../enumerations/SystemMessageEventType.md); `metadata?`: `Record`\<`string`, `unknown`\>; \})[] \| `null` | [src/core/conversation/conversation-config.schema.ts:181](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L181) |
| <a id="is_campaign"></a> `is_campaign` | `boolean` | [src/core/conversation/conversation-config.schema.ts:182](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L182) |
| <a id="customer_id"></a> `customer_id?` | `string` \| `null` | [src/core/conversation/conversation-config.schema.ts:183](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L183) |
| <a id="location_id"></a> `location_id?` | `string` \| `null` | [src/core/conversation/conversation-config.schema.ts:184](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L184) |
| <a id="status"></a> `status?` | \| [`PENDING`](../../type-definitions/enumerations/ConversationStatus.md#pending) \| [`STARTED`](../../type-definitions/enumerations/ConversationStatus.md#started) \| [`ACTIVE`](../../type-definitions/enumerations/ConversationStatus.md#active) \| [`PAUSED`](../../type-definitions/enumerations/ConversationStatus.md#paused) \| [`ENDED`](../../type-definitions/enumerations/ConversationStatus.md#ended) \| [`SUMMARIZED`](../../type-definitions/enumerations/ConversationStatus.md#summarized) \| [`UPDATED_SUMMARIZED`](../../type-definitions/enumerations/ConversationStatus.md#updated_summarized) \| `null` | [src/core/conversation/conversation-config.schema.ts:185](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L185) |
| <a id="durationinseconds"></a> `durationInSeconds` | `number` | [src/core/conversation/conversation-config.schema.ts:186](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L186) |
| <a id="stt_model_id"></a> `stt_model_id?` | `string` \| `null` | [src/core/conversation/conversation-config.schema.ts:187](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L187) |
| <a id="tts_model_id"></a> `tts_model_id?` | `string` \| `null` | [src/core/conversation/conversation-config.schema.ts:188](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L188) |
| <a id="conversationsummary"></a> `conversationSummary?` | \| \{ `summary`: `string`; `key_points`: `string`[]; `action_items`: `string`[]; `sentiment`: [`ConversationSummarySentiment`](../../type-definitions/enumerations/ConversationSummarySentiment.md); \} \| `null` | [src/core/conversation/conversation-config.schema.ts:189](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L189) |
| <a id="created_day"></a> `created_day?` | `string` | [src/core/conversation/conversation-config.schema.ts:190](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L190) |
| <a id="state_history"></a> `state_history?` | \| \{ `status`: [`ConversationStatus`](../../type-definitions/enumerations/ConversationStatus.md); `timestamp`: `number`; `reason?`: `string` \| `null`; `metadata?`: `Record`\<`string`, `any`\> \| `null`; \}[] \| `null` | [src/core/conversation/conversation-config.schema.ts:191](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L191) |
| <a id="updated_at"></a> `updated_at?` | `number` \| `null` | [src/core/conversation/conversation-config.schema.ts:192](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L192) |
| <a id="deleted_at"></a> `deleted_at?` | `number` \| `null` | [src/core/conversation/conversation-config.schema.ts:193](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L193) |
| <a id="is_test_conversation"></a> `is_test_conversation` | `boolean` | [src/core/conversation/conversation-config.schema.ts:194](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L194) |
| <a id="conversation_context"></a> `conversation_context?` | \| \{ `message?`: `string`; `productId?`: `string`; `menuItemId?`: `string`; `serviceId?`: `string`; `propertyId?`: `string`; `resourceId?`: `string`; `requiredServiceId?`: `string`; `locationId?`: `string`; \} \| `null` | [src/core/conversation/conversation-config.schema.ts:195](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L195) |
| <a id="id"></a> `id` | `string` | [src/core/conversation/conversation-config.schema.ts:226](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L226) |
| <a id="record_id"></a> `record_id?` | `string` \| `null` | [src/core/conversation/conversation-config.schema.ts:227](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L227) |
| <a id="provider_message_id"></a> `provider_message_id?` | `string` \| `null` | [src/core/conversation/conversation-config.schema.ts:228](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L228) |
| <a id="direction"></a> `direction?` | \| [`INBOUND`](../../type-definitions/enumerations/ConversationDirection.md#inbound) \| [`OUTBOUND`](../../type-definitions/enumerations/ConversationDirection.md#outbound) \| `null` | [src/core/conversation/conversation-config.schema.ts:229](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L229) |
| <a id="resource_url"></a> `resource_url?` | `string` \| `null` | [src/core/conversation/conversation-config.schema.ts:230](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L230) |
| <a id="call_transfer"></a> `call_transfer?` | \| \{ `transfer_type?`: `"blind"` \| `"warm"` \| `null`; `transfer_target`: `string`; `transfer_initiated_at?`: `number`; `transfer_completed_at?`: `number`; `transfer_status`: `"pending"` \| `"completed"` \| `"failed"` \| `"returned"`; `transfer_reason?`: `string`; \} \| `null` | [src/core/conversation/conversation-config.schema.ts:231](https://github.com/wiil-io/core-js/blob/6053e7078f3edecbec5d4e21789b08d67daeab24/src/core/conversation/conversation-config.schema.ts#L231) |

## Deprecated

No longer supported; scheduled for removal in a future major version.
