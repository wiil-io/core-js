[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / WebChannelSchema

# Variable: WebChannelSchema

```ts
const WebChannelSchema: ZodObject<WebChannelType>;
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:210](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/service-configuration/interaction-channels.schema.ts#L210)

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
