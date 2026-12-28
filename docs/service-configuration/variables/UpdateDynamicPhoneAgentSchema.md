[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.93**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDynamicPhoneAgentSchema

# Variable: UpdateDynamicPhoneAgentSchema

```ts
const UpdateDynamicPhoneAgentSchema: ZodObject<UpdateDynamicPhoneAgent>;
```

Defined in: [src/core/service-configuration/dynamic\_setup/phone-agent-setup.ts:65](https://github.com/wiil-io/core-js/blob/dab0e24c4eb1459237186ad1c99f5849c56cc548/src/core/service-configuration/dynamic_setup/phone-agent-setup.ts#L65)

Schema for updating an existing phone agent configuration.

All fields are optional except id and keep no defaults. The phone configuration cannot be
changed after creation. STT/TTS configurations use the update variants, whose languageId and
isCustomVoice keep no defaults.
