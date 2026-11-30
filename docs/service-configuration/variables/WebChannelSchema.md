[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / WebChannelSchema

# Variable: WebChannelSchema

```ts
const WebChannelSchema: ZodObject<WebChannelType>;
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:210](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/interaction-channels.schema.ts#L210)

Zod schema for a web (chat widget) deployment channel.

## Example

```typescript
const webChannel: WebChannelType = {
  id: '456*',
  channelIdentifier: 'https://example.com',
  deploymentType: DeploymentType.WEB,
  recordingEnabled: true,
  isSystemChannel: false,
  configuration: {
    communicationType: OttCommunicationType.UNIFIED,
    customCssUrl: null,
    widgetConfiguration: { position: 'right', theme: 'light', customTheme: {} }
  }
};
```
