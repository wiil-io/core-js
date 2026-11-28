[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.88**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicPhoneAgentSchema

# Variable: UpdateDynamicPhoneAgentSchema

```ts
const UpdateDynamicPhoneAgentSchema: ZodObject<UpdateDynamicPhoneAgent>;
```

Defined in: [src/core/service-configuration/dynamic\_setup/phone-agent-setup.ts:65](https://github.com/wiil-io/core-js/blob/59b796683089fd2297ca80ec02f08eed18f98966/src/core/service-configuration/dynamic_setup/phone-agent-setup.ts#L65)

Schema for updating an existing phone agent configuration.

All fields are optional except id and keep no defaults. The phone configuration cannot be
changed after creation. STT/TTS configurations use the update variants, whose languageId and
isCustomVoice keep no defaults.
