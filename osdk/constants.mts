export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2816" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-281-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.liftingequipmentmanufacture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2816" as const;
export const ONTOLOGY_DISPLAY_NAME = "Lifting & Handling Equipment Manufacture Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2816: unit intake, ASME B30/LOLER 1998 proof-load acceptance testing, and load-test-certificate issuance for a community lifting-equipment plant." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/lifting-equipment-manufacture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "UnitIntakeRecord": "entityId",
  "DesignRuleSet": "entityId",
  "ProofLoadTest": "entityId",
  "LoadTestCertificate": "entityId",
  "RobotDispatchOrder": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-unit-intake": {
    "objectType": "UnitIntakeRecord",
    "primaryKey": "entityId"
  },
  "conduct-proof-load-test": {
    "objectType": "ProofLoadTest",
    "primaryKey": "entityId"
  },
  "issue-load-test-certificate": {
    "objectType": "LoadTestCertificate",
    "primaryKey": "entityId"
  },
  "dispatch-robot-for-unit": {
    "objectType": "RobotDispatchOrder",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
