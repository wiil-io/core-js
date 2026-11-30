[**Wiil Platform JavaScript Data Model Definitions - API Reference v0.0.92**](../../README.md)

***

[Wiil Platform JavaScript Data Model Definitions - API Reference](../../README.md) / [business-mgt](../README.md) / CommercialDetails

# Type Alias: CommercialDetails

```ts
type CommercialDetails = {
  squareFootage: number;
  usableSquareFootage?: number | null;
  floors?: number | null;
  ceilingHeight?: number | null;
  loadingDocks?: number | null;
  driveInDoors?: number | null;
  freightElevator: boolean;
  passengerElevator: boolean;
  zoningType: string;
  yearBuilt?: number | null;
  previousUse?: string | null;
  buildOutStatus?: "partial" | "shell" | "turnkey" | null;
  hvacType?: string | null;
  powerCapacity?: string | null;
  sprinklerSystem: boolean;
};
```

Defined in: [src/core/business-mgt/property-management/property-config.schema.ts:413](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L413)

Commercial details schema.
Details for office, retail, warehouse, industrial properties.

## Type Declaration

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="squarefootage"></a> `squareFootage` | `number` | [src/core/business-mgt/property-management/property-config.schema.ts:174](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L174) |
| <a id="usablesquarefootage"></a> `usableSquareFootage?` | `number` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:175](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L175) |
| <a id="floors"></a> `floors?` | `number` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:176](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L176) |
| <a id="ceilingheight"></a> `ceilingHeight?` | `number` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:177](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L177) |
| <a id="loadingdocks"></a> `loadingDocks?` | `number` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:178](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L178) |
| <a id="driveindoors"></a> `driveInDoors?` | `number` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:179](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L179) |
| <a id="freightelevator"></a> `freightElevator` | `boolean` | [src/core/business-mgt/property-management/property-config.schema.ts:180](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L180) |
| <a id="passengerelevator"></a> `passengerElevator` | `boolean` | [src/core/business-mgt/property-management/property-config.schema.ts:181](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L181) |
| <a id="zoningtype"></a> `zoningType` | `string` | [src/core/business-mgt/property-management/property-config.schema.ts:182](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L182) |
| <a id="yearbuilt"></a> `yearBuilt?` | `number` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:183](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L183) |
| <a id="previoususe"></a> `previousUse?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:184](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L184) |
| <a id="buildoutstatus"></a> `buildOutStatus?` | `"partial"` \| `"shell"` \| `"turnkey"` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:185](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L185) |
| <a id="hvactype"></a> `hvacType?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:186](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L186) |
| <a id="powercapacity"></a> `powerCapacity?` | `string` \| `null` | [src/core/business-mgt/property-management/property-config.schema.ts:187](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L187) |
| <a id="sprinklersystem"></a> `sprinklerSystem` | `boolean` | [src/core/business-mgt/property-management/property-config.schema.ts:188](https://github.com/wiil-io/core-js/blob/70e6c3d250abb648d893493a9e8111b4d5231e23/src/core/business-mgt/property-management/property-config.schema.ts#L188) |
