# Telephony Configuration

This document covers Phone Configuration, Phone Number Purchase, and telephony management schemas for managing phone resources.

## Table of Contents

1. [Overview](#overview)
2. [PhoneConfiguration](#phoneconfiguration)
3. [PhoneNumberPurchase](#phonenumberpurchase)
4. [BasePhoneNumberInfo](#basephonenumberinfo)
5. [PhoneNumberPricing](#phonenumberpricing)
6. [Enums](#enums)
7. [Relationships](#relationships)
8. [Best Practices](#best-practices)

---

## Overview

The Telephony Configuration system manages phone number resources from various providers:

- **Phone Configuration** - Manages phone number resources and provider integration
- **Phone Number Purchase** - Handles the phone acquisition lifecycle
- **Phone Number Info** - Describes available phone numbers from providers
- **Phone Number Pricing** - Pricing information for phone numbers

Supported providers: SignalWire, Twilio, Telnyx, MessageBird, Amazon SNS, and custom providers. All enum values in this document are shown as they appear on the wire.

---

## PhoneConfiguration

Manages a phone number resource from a telephony provider.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| phoneNumber | string | Yes | - | Phone number, short code, or alphanumeric sender ID |
| providerPhoneNumberId | string | Yes | - | Provider's unique ID for this number |
| phoneRequestId | string | Yes | - | Original request/setup reference |
| friendlyName | string \| null | Yes | - | Human-readable display name |
| regionId | string \| null | No | - | Provider-specific region identifier |
| monthlyPrice | number \| null | No | - | Monthly recurring cost |
| regionOrCountryName | string \| null | No | - | Human-readable region/country |
| countryCode | string | No | - | ISO country code |
| providerType | ProviderType | Yes | `signal-wire` | Telephony provider |
| providerAccountId | string | No | - | Account identifier with the telephony provider |
| isImported | boolean | Yes | `false` | Whether imported from an external system |
| status | PhoneStatus | Yes | `INACTIVE` | Channel usage status |
| isPorted | boolean | Yes | `false` | Whether ported from another provider |
| markedForRelease | boolean \| null | No | `false` | Whether marked for disconnection |
| metadata | object | No | - | Provider-specific metadata |
| voiceChannelId | string \| null | No | - | Associated voice channel ID |
| smsChannelId | string \| null | No | - | Associated SMS channel ID |
| voiceChannel | DeploymentChannelInfo \| null | No | - | Populated voice channel with its deployment |
| smsChannel | DeploymentChannelInfo \| null | No | - | Populated SMS channel with its deployment |
| isUSSMSPermitted | boolean | Yes | `false` | US SMS compliance flag (A2P 10DLC) |
| smsSendingEnabled | boolean | Yes | `false` | Whether sending SMS is enabled |
| whatsappEnabled | boolean | Yes | `false` | Whether WhatsApp messaging is enabled |
| useExternalConfiguration | boolean | Yes | `false` | Whether the number uses an external telephony provider configuration |
| createdAt | number | No | auto-generated | Creation timestamp (ms) |
| updatedAt | number | No | - | Last modification timestamp (ms) |

### Example

```json
{
  "id": "phone_config_abc123",
  "phoneNumber": "+12125551234",
  "providerPhoneNumberId": "PN123abc456def",
  "phoneRequestId": "REQ_purchase_789",
  "friendlyName": "Customer Support Main Line",
  "regionId": "us-ny",
  "monthlyPrice": 1.00,
  "regionOrCountryName": "New York, United States",
  "countryCode": "US",
  "providerType": "signal-wire",
  "providerAccountId": "AC_9f8e7d",
  "isImported": false,
  "status": "ACTIVE",
  "isPorted": false,
  "markedForRelease": false,
  "isUSSMSPermitted": true,
  "smsSendingEnabled": true,
  "whatsappEnabled": false,
  "useExternalConfiguration": false,
  "voiceChannelId": "channel_voice_001",
  "smsChannelId": "channel_sms_001",
  "metadata": {
    "a2p_campaign_id": "CAMP123"
  },
  "createdAt": 1699900000000,
  "updatedAt": 1699900000000
}
```

### DeploymentChannelInfo (`voiceChannel` / `smsChannel`)

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | - | Channel ID |
| deploymentType | DeploymentType | Yes | - | Channel type |
| channelName | string | No | - | Channel name |
| recordingEnabled | boolean | Yes | `true` | Whether interactions are recorded |
| channelIdentifier | string | Yes | - | Channel identifier |
| configuration | object | Yes | - | Configuration of the channel type (see [Deployment Channels](./deployment-config.md#channel-types)) |
| deployment | object \| null | Yes | - | Deployment using this channel (`id`, `projectId`, `deploymentChannelId`, `deploymentName`, `agentConfigurationId`, `instructionConfigurationId`, `provisioningConfigChainId`, `provisioningType`, `deploymentStatus`, `isActive`, `createdAt`), or null |

```json
{
  "voiceChannel": {
    "id": "channel_tf_voice",
    "deploymentType": "calls",
    "recordingEnabled": true,
    "channelIdentifier": "+18005559999",
    "configuration": {
      "phoneConfigurationId": "phone_config_dual",
      "hasForwardingEnabled": false
    },
    "deployment": {
      "id": "deploy_tf_voice",
      "projectId": "proj_support",
      "deploymentChannelId": "channel_tf_voice",
      "deploymentName": "Toll-Free Voice Support",
      "agentConfigurationId": "agent_sarah",
      "instructionConfigurationId": "instr_support",
      "provisioningType": "direct",
      "deploymentStatus": "active",
      "isActive": true,
      "createdAt": 1699900000000
    }
  }
}
```

### UpdatePhoneConfiguration

Only the display name can be changed through the public API.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Phone configuration to update |
| friendlyName | string \| null | Yes | New display name (`null` clears it) |

```json
{
  "id": "phone_config_abc123",
  "friendlyName": "Sales Main Number"
}
```

---

## PhoneNumberPurchase

Represents a phone number purchase transaction and lifecycle.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| id | string | Yes | auto-generated | Unique identifier |
| friendlyName | string | Yes | - | Human-readable name for the number |
| phoneNumber | string | Yes | - | Phone number being purchased |
| requestTime | number | No | - | When the purchase was requested (ms) |
| providerType | ProviderType | Yes | - | Provider the number is purchased from |
| countryCode | string | Yes | - | ISO country code |
| amount | number | Yes | - | Purchase price (must be positive) |
| monthlyPrice | number | No | - | Monthly price (must be positive), if different from `amount` |
| currency | string | Yes | `USD` | ISO 4217 currency code |
| chargedCredits | number \| null | No | - | Credits charged (non-negative), if applicable |
| phoneNumberInfo | object | No | - | Complete phone number information from the provider (capabilities, location, etc.); its shape depends on the provider |
| status | PhonePurchaseStatus | Yes | `pending` | Purchase status |
| numberType | PhoneNumberType | Yes | `local` | Type of phone number |
| providerPhoneNumberId | string \| null | No | - | Provider's ID for the number, once known |
| transactionId | string \| null | No | - | Provider transaction ID |
| statusDetails | string \| null | No | - | Additional status information |
| completedAt | number \| null | No | - | Completion timestamp (ms) |
| metadata | object \| null | No | - | Additional purchase metadata |
| createdAt | number | No | auto-generated | Creation timestamp (ms) |
| updatedAt | number | No | - | Last modification timestamp (ms) |

### Example

```json
{
  "id": "purchase_abc123xyz",
  "friendlyName": "Sales Hotline",
  "phoneNumber": "+12125557890",
  "requestTime": 1699900000000,
  "providerType": "signal-wire",
  "countryCode": "US",
  "amount": 1.5,
  "monthlyPrice": 1.5,
  "currency": "USD",
  "chargedCredits": 1500,
  "phoneNumberInfo": {
    "friendlyName": "(212) 555-7890",
    "phoneNumber": "+12125557890",
    "countryCode": "US",
    "capabilities": { "voice": true, "SMS": true, "MMS": false },
    "beta": false,
    "numberType": "local",
    "providerType": "signal-wire"
  },
  "status": "completed",
  "numberType": "local",
  "providerPhoneNumberId": "PN789xyz",
  "transactionId": "txn_456",
  "statusDetails": "Number provisioned successfully",
  "completedAt": 1699900100000,
  "createdAt": 1699900000000,
  "updatedAt": 1699900100000
}
```

### BusinessPhoneNumberPurchaseRequest

The organization's country determines the provider and country code; only the number and an optional display name are supplied.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| phoneNumber | string | Yes | Phone number in international format |
| friendlyName | string | No | Display name for the number |

```json
{
  "phoneNumber": "+14155551234",
  "friendlyName": "New Support Line"
}
```

---

## BasePhoneNumberInfo

Describes a phone number available for purchase.

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| friendlyName | string | Yes | Formatted version of the number |
| phoneNumber | string | Yes | Phone number in E.164 format |
| lata | string \| null | No | Local Access and Transport Area code |
| rateCenter | string | No | Rate center for billing |
| region | string | No | State or province code |
| postalCode | string | No | Associated postal/ZIP code |
| countryCode | string | Yes | ISO country code |
| capabilities | object | Yes | Supported capabilities (`voice`, `SMS`, `MMS` booleans) |
| beta | boolean | Yes | Whether this is a newly released number type |
| numberType | PhoneNumberType | Yes | Type of phone number |
| providerType | ProviderType | Yes | Provider offering the number |
| requiresAdditionalRequirements | boolean | No | Read-only. Whether the provider requires regulatory information (an address, identity or documents) before it sells this number; such a number cannot be bought directly |

### Example

```json
{
  "friendlyName": "(212) 555-1234",
  "phoneNumber": "+12125551234",
  "lata": "132",
  "rateCenter": "NWYRCYZN01",
  "region": "NY",
  "postalCode": "10001",
  "countryCode": "US",
  "capabilities": {
    "voice": true,
    "SMS": true,
    "MMS": false
  },
  "beta": false,
  "numberType": "local",
  "providerType": "signal-wire",
  "requiresAdditionalRequirements": false
}
```

---

## PhoneNumberPricing

Pricing information for phone numbers.

### Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| number_type | PhoneNumberType | Yes | - | Type of phone number |
| country | string | Yes | - | Country name |
| countryCode | string | Yes | - | ISO country code |
| phoneNumberPrices | array | Yes | - | Pricing tiers (`base_price`, `current_price` strings) |
| price | number | Yes | - | Standard price |
| priceUnit | string | Yes | - | Unit of pricing |
| monthlyPrice | number | No | - | Monthly price, if applicable |
| providerType | ProviderType | No | - | Provider offering these prices, when known |
| currency | string | Yes | `USD` | ISO 4217 currency code |

### Example

```json
{
  "number_type": "local",
  "country": "United States",
  "countryCode": "US",
  "phoneNumberPrices": [
    {
      "base_price": "1.00",
      "current_price": "0.85"
    }
  ],
  "price": 0.85,
  "priceUnit": "per month",
  "monthlyPrice": 0.85,
  "providerType": "signal-wire",
  "currency": "USD"
}
```

---

## Enums

### PhoneStatus

| Value | Description |
|-------|-------------|
| `ACTIVE` | Used by both a call channel and an SMS channel |
| `CALL_ACTIVE` | Used by a call channel |
| `SMS_ACTIVE` | Used by an SMS channel |
| `INACTIVE` | Not attached to any channel |

### PhonePurchaseStatus

| Value | Description |
|-------|-------------|
| `pending` | Purchase request submitted |
| `completed` | Purchase successful, number active |
| `failed` | Purchase failed |
| `cancelled` | Purchase cancelled |

### ProviderType

| Value | Description |
|-------|-------------|
| `twilio` | Twilio |
| `signal-wire` | SignalWire |
| `telnyx` | Telnyx |
| `messagebird` | MessageBird |
| `sns` | Amazon SNS |
| `custom` | Custom / external provider |

### PhoneNumberType

| Value | Description |
|-------|-------------|
| `local` | Geographic local number |
| `toll-free` | Toll-free number |
| `short-code` | SMS short code |
| `alphanumeric` | Alphanumeric sender ID |

---

## Relationships

```
┌─────────────────────────────────────────────────────────────────────┐
│                   TELEPHONY RELATIONSHIPS                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ┌──────────────────────────────────────────────────────────┐      │
│   │                  PHONE CONFIGURATION                      │      │
│   │   phoneNumber: +12125551234                              │      │
│   │   providerType: signal-wire                              │      │
│   │   status: ACTIVE                                         │      │
│   └──────────────────────────┬───────────────────────────────┘      │
│              ┌───────────────┴───────────────┐                      │
│              ▼                               ▼                      │
│   ┌──────────────────┐            ┌──────────────────┐             │
│   │  Voice Channel   │            │   SMS Channel    │             │
│   │  (calls)         │            │   (sms)          │             │
│   └────────┬─────────┘            └────────┬─────────┘             │
│            │ 1:1                           │ 1:1                    │
│            ▼                               ▼                        │
│   ┌──────────────────┐            ┌──────────────────┐             │
│   │   Deployment     │            │   Deployment     │             │
│   │  Configuration   │            │  Configuration   │             │
│   └──────────────────┘            └──────────────────┘             │
│                                                                      │
│   PURCHASE FLOW:                                                    │
│   BasePhoneNumberInfo ──► PhoneNumberPurchase ──► PhoneConfiguration │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Relationships

| From | To | Relationship | Description |
|------|----|--------------|-------------|
| PhoneConfiguration | DeploymentChannel (`calls`) | 1:1 | One phone can have one voice channel |
| PhoneConfiguration | DeploymentChannel (`sms`) | 1:1 | The same phone can also have one SMS channel |
| PhoneNumberPurchase | PhoneConfiguration | 1:1 | A completed purchase creates a phone configuration |
| DeploymentChannel | PhoneConfiguration | N:1 | Channels reference phone configs |

---

## Best Practices

1. **Use friendly names** - Set a descriptive `friendlyName` for easy identification.
2. **Track both channels** - A single phone number can serve both voice and SMS.
3. **Verify capabilities** - Check `voice`/`SMS`/`MMS` capabilities before purchasing, and skip numbers whose `requiresAdditionalRequirements` is `true`; they cannot be bought directly.
4. **Check purchase status** - A purchase is complete only when `status` is `completed`.
5. **Mind US SMS compliance** - `isUSSMSPermitted` reflects A2P 10DLC registration.
