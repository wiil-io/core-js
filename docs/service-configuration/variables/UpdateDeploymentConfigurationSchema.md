[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.89**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [service-configuration](../README.md) / UpdateDeploymentConfigurationSchema

# Variable: UpdateDeploymentConfigurationSchema

```ts
const UpdateDeploymentConfigurationSchema: ZodObject<UpdateDeploymentConfiguration>;
```

Defined in: [src/core/service-configuration/deployment-config.schema.ts:207](https://github.com/wiil-io/core-js/blob/11e705c56823c01e2b24f658642f915d06a27a6c/src/core/service-configuration/deployment-config.schema.ts#L207)

Zod schema for updating an existing deployment configuration.

All fields from CreateDeploymentConfigurationSchema are optional (partial) and keep no defaults,
with the id field required to identify the configuration to update.

## Example

```typescript
const update: UpdateDeploymentConfiguration = {
  id: '123*',
  isActive: true,
  widgetFaqs: ['faq_hours']
};
```
