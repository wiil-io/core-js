[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.90**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / CreateInstructionConfiguration

# Type Alias: CreateInstructionConfiguration

```ts
type CreateInstructionConfiguration = {
  instructionName: string;
  role: string;
  introductionMessage?: string;
  instructions: string;
  guardrails: string;
  requiredSkills?: string[];
  validationRules?: Record<string, any>;
  serviceId?: string;
  supportedServices?: BusinessSupportServices[];
  tools?: string[];
  isTemplate?: boolean;
  isPrimary?: boolean;
  metadata?: Record<string, any>;
  knowledgeSourceIds?: string[];
};
```

Defined in: [src/core/service-configuration/instruction-config.schema.ts:143](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L143)

Type definition for creating a new instruction configuration.

Represents the payload required to create a new instruction configuration,
excluding system-generated fields.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="instructionname"></a> `instructionName` | `string` | [src/core/service-configuration/instruction-config.schema.ts:80](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L80) |
| <a id="role"></a> `role` | `string` | [src/core/service-configuration/instruction-config.schema.ts:81](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L81) |
| <a id="introductionmessage"></a> `introductionMessage?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:82](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L82) |
| <a id="instructions"></a> `instructions` | `string` | [src/core/service-configuration/instruction-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L83) |
| <a id="guardrails"></a> `guardrails` | `string` | [src/core/service-configuration/instruction-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L84) |
| <a id="requiredskills"></a> `requiredSkills?` | `string`[] | [src/core/service-configuration/instruction-config.schema.ts:85](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L85) |
| <a id="validationrules"></a> `validationRules?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/instruction-config.schema.ts:86](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L86) |
| <a id="serviceid"></a> `serviceId?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L87) |
| <a id="supportedservices"></a> `supportedServices?` | [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[] | [src/core/service-configuration/instruction-config.schema.ts:88](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L88) |
| <a id="tools"></a> `tools?` | `string`[] | [src/core/service-configuration/instruction-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L89) |
| <a id="istemplate"></a> `isTemplate?` | `boolean` | [src/core/service-configuration/instruction-config.schema.ts:90](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L90) |
| <a id="isprimary"></a> `isPrimary?` | `boolean` | [src/core/service-configuration/instruction-config.schema.ts:91](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L91) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/instruction-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L92) |
| <a id="knowledgesourceids"></a> `knowledgeSourceIds?` | `string`[] | [src/core/service-configuration/instruction-config.schema.ts:93](https://github.com/wiil-io/core-js/blob/86d6dd04da6521f037d1720465d7b3c1dd4c04c3/src/core/service-configuration/instruction-config.schema.ts#L93) |
