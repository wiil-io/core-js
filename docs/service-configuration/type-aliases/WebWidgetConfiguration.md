[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.91**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / WebWidgetConfiguration

# Type Alias: WebWidgetConfiguration

```ts
type WebWidgetConfiguration = {
  position: "left" | "right";
  theme?: "custom" | "light" | "dark" | null;
  customTheme: Record<string, string>;
};
```

Defined in: [src/core/service-configuration/interaction-channels.schema.ts:257](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/interaction-channels.schema.ts#L257)

Type definition for web widget configuration.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="position"></a> `position` | `"left"` \| `"right"` | [src/core/service-configuration/interaction-channels.schema.ts:75](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/interaction-channels.schema.ts#L75) |
| <a id="theme"></a> `theme?` | `"custom"` \| `"light"` \| `"dark"` \| `null` | [src/core/service-configuration/interaction-channels.schema.ts:76](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/interaction-channels.schema.ts#L76) |
| <a id="customtheme"></a> `customTheme` | `Record`\<`string`, `string`\> | [src/core/service-configuration/interaction-channels.schema.ts:77](https://github.com/wiil-io/core-js/blob/befbd9ea637b94940464b57512bc7820e5b0b96d/src/core/service-configuration/interaction-channels.schema.ts#L77) |
