[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / PhoneConfigurationSchema

# Variable: PhoneConfigurationSchema

```ts
const PhoneConfigurationSchema: ZodObject<PhoneConfiguration>;
```

Defined in: [src/core/service-configuration/phone-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/phone-config.schema.ts#L87)

Zod schema for Phone Configuration validation.

Manages a phone number resource from a telephony provider, tracking its configuration, status,
and associations with deployment channels. A single phone number can support both voice calls
and SMS through separate channel associations.

## Remarks

**Architecture Context:**
- **Referenced By**: PhoneChannelConfig (via phoneConfigurationId)
- **Purpose**: Manages telephony resources and provider integration
- **Dual Channel Support**: One phone number can have both voice and SMS channels
- **Providers**: SignalWire, Twilio, and other SIP/VoIP providers

**Phone Number Status (`status`):**
- **ACTIVE**: Used by both a call and an SMS channel
- **CALL_ACTIVE**: Used by a call channel
- **SMS_ACTIVE**: Used by an SMS channel
- **INACTIVE**: Not attached to any channel

## Example

```typescript
const phoneConfig: PhoneConfiguration = {
  id: '123*',
  phoneNumber: '+12125551234',
  providerPhoneNumberId: 'PN123abc*',
  phoneRequestId: 'REQ456*',
  friendlyName: 'Customer Support Line',
  regionId: 'us-ny',
  monthlyPrice: 1.00,
  regionOrCountryName: 'New York, United States',
  countryCode: 'US',
  providerType: ProviderType.SIGNALWIRE,
  status: PhoneStatus.ACTIVE,
  isImported: false,
  isPorted: false,
  isUSSMSPermitted: true,
  createdAt: Date.now(),
  updatedAt: Date.now()
};
```
