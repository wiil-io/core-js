[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateInstructionConfiguration

# Type Alias: UpdateInstructionConfiguration

```ts
type UpdateInstructionConfiguration = {
  instructionName?: string;
  role?: string;
  introductionMessage?: string;
  instructions?: string;
  guardrails?: string;
  requiredSkills?: string[];
  validationRules?: Record<string, any>;
  serviceId?: string;
  tools?: string[];
  metadata?: Record<string, any>;
  id: string;
  supportedServices?:   | BusinessSupportServices[]
     | null;
  knowledgeSourceIds?: string[] | null;
};
```

Defined in: [src/core/service-configuration/instruction-config.schema.ts:181](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L181)

Type definition for updating an existing instruction configuration.

Represents a partial update payload with required id field.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="instructionname"></a> `instructionName?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:80](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L80) |
| <a id="role"></a> `role?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:81](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L81) |
| <a id="introductionmessage"></a> `introductionMessage?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:82](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L82) |
| <a id="instructions"></a> `instructions?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:83](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L83) |
| <a id="guardrails"></a> `guardrails?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:84](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L84) |
| <a id="requiredskills"></a> `requiredSkills?` | `string`[] | [src/core/service-configuration/instruction-config.schema.ts:85](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L85) |
| <a id="validationrules"></a> `validationRules?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/instruction-config.schema.ts:86](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L86) |
| <a id="serviceid"></a> `serviceId?` | `string` | [src/core/service-configuration/instruction-config.schema.ts:87](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L87) |
| <a id="tools"></a> `tools?` | `string`[] | [src/core/service-configuration/instruction-config.schema.ts:89](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L89) |
| <a id="metadata"></a> `metadata?` | `Record`\<`string`, `any`\> | [src/core/service-configuration/instruction-config.schema.ts:92](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L92) |
| <a id="id"></a> `id` | `string` | [src/core/service-configuration/instruction-config.schema.ts:171](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L171) |
| <a id="supportedservices"></a> `supportedServices?` | \| [`BusinessSupportServices`](../../type-definitions/enumerations/BusinessSupportServices.md)[] \| `null` | [src/core/service-configuration/instruction-config.schema.ts:172](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L172) |
| <a id="knowledgesourceids"></a> `knowledgeSourceIds?` | `string`[] \| `null` | [src/core/service-configuration/instruction-config.schema.ts:173](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/instruction-config.schema.ts#L173) |
