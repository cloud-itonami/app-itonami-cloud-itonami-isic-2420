import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objSmeltingBatch = defineObject({
  apiName: "SmeltingBatch",
  displayName: "Smelting Batch",
  pluralDisplayName: "Smelting Batchs",
  description: "A production batch of ore, concentrate, or scrap entering the smelting furnace for primary metal recovery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    feedMaterial: str(),
    targetMetal: str(),
    feedWeightKg: dbl(),
    purityGrade: str(),
    impurityRatePct: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSmeltingFurnace = defineObject({
  apiName: "SmeltingFurnace",
  displayName: "Smelting Furnace",
  pluralDisplayName: "Smelting Furnaces",
  description: "A smelting furnace unit (blast, flash-smelting, or reverberatory) used in the primary metal production stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    furnaceCode: str(),
    furnaceType: str(),
    capacityTonnes: dbl(),
    lastMaintenanceAt: ts(),
    operational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefiningStage = defineObject({
  apiName: "RefiningStage",
  displayName: "Refining Stage",
  pluralDisplayName: "Refining Stages",
  description: "A refining stage (electrolytic or pyrometallurgical) that upgrades smelted metal to refined product.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stageCode: str(),
    refiningMethod: str(),
    outputPurityPct: dbl(),
    cycleTimeHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern related to plant operations, including worker safety, materials safety, or environmental health.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagCode: str(),
    severity: str(),
    description: str(),
    raisedAt: ts(),
    resolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefinedMetalShipment = defineObject({
  apiName: "RefinedMetalShipment",
  displayName: "Refined Metal Shipment",
  pluralDisplayName: "Refined Metal Shipments",
  description: "An outbound shipment of refined metal from the smelting-refining plant to a downstream buyer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentCode: str(),
    metalType: str(),
    weightKg: dbl(),
    destination: str(),
    shippedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenanceRecord = defineObject({
  apiName: "EquipmentMaintenanceRecord",
  displayName: "Equipment Maintenance Record",
  pluralDisplayName: "Equipment Maintenance Records",
  description: "A scheduled or completed maintenance event for smelting or refining equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    maintenanceCode: str(),
    maintenanceType: str(),
    scheduledAt: ts(),
    completedAt: ts(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProcessedByFurnace = defineLink({
  apiName: "batchProcessedByFurnace",
  one: {
    object: objSmeltingBatch,
    metadata: {
      apiName: "furnace",
      displayName: "furnace",
      pluralDisplayName: "furnace",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSmeltingFurnace,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFurnaceOutputToRefining = defineLink({
  apiName: "furnaceOutputToRefining",
  one: {
    object: objSmeltingFurnace,
    metadata: {
      apiName: "refiningStages",
      displayName: "refiningStages",
      pluralDisplayName: "refiningStages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefiningStage,
    metadata: {
      apiName: "furnace",
      displayName: "furnace",
      pluralDisplayName: "furnace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRefinedOutputShipped = defineLink({
  apiName: "refinedOutputShipped",
  one: {
    object: objRefiningStage,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefinedMetalShipment,
    metadata: {
      apiName: "refiningStage",
      displayName: "refiningStage",
      pluralDisplayName: "refiningStage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFurnaceMaintenanceRecord = defineLink({
  apiName: "furnaceMaintenanceRecord",
  one: {
    object: objSmeltingFurnace,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentMaintenanceRecord,
    metadata: {
      apiName: "furnace",
      displayName: "furnace",
      pluralDisplayName: "furnace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchSafetyFlag = defineLink({
  apiName: "batchSafetyFlag",
  one: {
    object: objSmeltingBatch,
    metadata: {
      apiName: "safetyFlags",
      displayName: "safetyFlags",
      pluralDisplayName: "safetyFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogSmeltingBatch = defineCreateObjectAction({
  objectType: objSmeltingBatch,
  apiName: "log-smelting-batch",
  displayName: "Log Smelting Batch",
  description: "Create a new smelting batch record with feed material details, weight, and initial purity assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    feedMaterial: reqStr(),
    targetMetal: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a new safety concern flag against a batch or furnace operation with severity classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagCode: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenanceRecord,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Create a scheduled maintenance record for a smelting furnace or refining stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    maintenanceCode: reqStr(),
    maintenanceType: reqStr(),
    scheduledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRefinedShipment = defineCreateObjectAction({
  objectType: objRefinedMetalShipment,
  apiName: "dispatch-refined-shipment",
  displayName: "Dispatch Refined Metal Shipment",
  description: "Record an outbound shipment of refined metal from a refining stage to its destination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentCode: reqStr(),
    metalType: reqStr(),
    weightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Mark an existing safety concern flag as resolved after corrective action has been taken.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagCode: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
