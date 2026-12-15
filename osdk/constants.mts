export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1621" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-162-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.veneerpanelplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1621" as const;
export const ONTOLOGY_DISPLAY_NAME = "Veneer Panel Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for wood-panel plant operations coordination covering production-batch logging, equipment maintenance scheduling, safety-concern flagging, and outbound shipment coordination for veneer and wo" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/veneer-panel-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "EquipmentAsset": "assetId",
  "MaintenanceSchedule": "scheduleId",
  "SafetyConcern": "concernId",
  "ShipmentOrder": "orderId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "coordinate-shipment": {
    "objectType": "ShipmentOrder",
    "primaryKey": "orderId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "confirm-maintenance-schedule": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
