[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / DeploymentChannelRequestSchema

# Variable: DeploymentChannelRequestSchema

```ts
const DeploymentChannelRequestSchema: ZodObject<DeploymentChannelRequest>;
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:316](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/interaction-channels.schema.ts#L316)

Zod schema for deployment channel creation request.

Validates `channelIdentifier` and `configuration` against the requirements of the
`deploymentType`:
- `calls` / `sms`: E.164 phone number; PhoneChannelConfig
- `web`: website URL; WebChannelConfig
- `mobile-app`: app identifier; MobileAppChannelConfig
- `social-messaging`: provider channel identifier; SocialMessagingChannelConfig
- `email`: email address; EmailChannelConfig

## Example

```typescript
const request: CreateDeploymentChannel = {
  deploymentType: DeploymentType.WEB,
  channelName: 'Website Chat',
  recordingEnabled: true,
  channelIdentifier: 'https://example.com',
  configuration: {
    communicationType: 'unified',
    widgetConfiguration: { position: 'right', theme: 'light' }
  }
};
```
