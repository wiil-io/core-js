[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / DeploymentChannelRequestSchema

# Variable: DeploymentChannelRequestSchema

```ts
const DeploymentChannelRequestSchema: ZodObject<DeploymentChannelRequest>;
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:316](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L316)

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
