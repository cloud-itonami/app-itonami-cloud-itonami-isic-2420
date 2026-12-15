export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2420" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-242-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.preciousnonferroussmeltingrefining" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2420" as const;
export const ONTOLOGY_DISPLAY_NAME = "Precious & Non-Ferrous Metals Smelting-Refining Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2420 — primary smelting and refining of basic precious and other non-ferrous metals, covering production batches, furnace equipment, safety flags, and refined-metal shipments." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/precious-nonferrous-smelting-refining-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SmeltingBatch": "entityId",
  "SmeltingFurnace": "entityId",
  "RefiningStage": "entityId",
  "SafetyConcernFlag": "entityId",
  "RefinedMetalShipment": "entityId",
  "EquipmentMaintenanceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-smelting-batch": {
    "objectType": "SmeltingBatch",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceRecord",
    "primaryKey": "entityId"
  },
  "dispatch-refined-shipment": {
    "objectType": "RefinedMetalShipment",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
