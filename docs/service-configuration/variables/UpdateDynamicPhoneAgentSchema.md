[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicPhoneAgentSchema

# Variable: UpdateDynamicPhoneAgentSchema

```ts
const UpdateDynamicPhoneAgentSchema: ZodObject<UpdateDynamicPhoneAgent>;
```

Defined in: [src/core/service-configuration/dynamic\_setup/phone-agent-setup.ts:65](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/dynamic_setup/phone-agent-setup.ts#L65)

Schema for updating an existing phone agent configuration.

All fields are optional except id and keep no defaults. The phone configuration cannot be
changed after creation. STT/TTS configurations use the update variants, whose languageId and
isCustomVoice keep no defaults.
