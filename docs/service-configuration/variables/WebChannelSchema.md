[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / WebChannelSchema

# Variable: WebChannelSchema

```ts
const WebChannelSchema: ZodObject<WebChannelType>;
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:210](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/interaction-channels.schema.ts#L210)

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
