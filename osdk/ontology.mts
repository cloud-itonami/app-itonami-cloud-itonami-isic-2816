import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2816 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objUnitIntakeRecord = defineObject({
  apiName: "UnitIntakeRecord",
  displayName: "Unit Intake Record",
  pluralDisplayName: "Unit Intake Records",
  description: "A manufactured lifting or handling unit (crane, hoist, forklift) registered at the plant for downstream conformity and load-test processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitSerialNumber: str(),
    equipmentType: str(),
    ratedCapacityKg: dbl(),
    intakeTimestamp: ts(),
    isConformityVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignRuleSet = defineObject({
  apiName: "DesignRuleSet",
  displayName: "Design Rule Set",
  pluralDisplayName: "Design Rule Sets",
  description: "A jurisdiction-specific set of design rules and conformity criteria applied to verify a unit's compliance before load testing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    ruleVersion: str(),
    effectiveDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProofLoadTest = defineObject({
  apiName: "ProofLoadTest",
  displayName: "Proof Load Test",
  pluralDisplayName: "Proof Load Tests",
  description: "A proof-load acceptance test event performed on a unit per ASME B30/LOLER 1998 requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testLoadKg: dbl(),
    testDurationSeconds: int(),
    testTimestamp: ts(),
    passResult: bool(),
    deflectionMm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoadTestCertificate = defineObject({
  apiName: "LoadTestCertificate",
  displayName: "Load Test Certificate",
  pluralDisplayName: "Load Test Certificates",
  description: "An issued certificate confirming a unit has passed proof-load testing and is certified for operational use.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuedTimestamp: ts(),
    expiryTimestamp: ts(),
    issuingAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotDispatchOrder = defineObject({
  apiName: "RobotDispatchOrder",
  displayName: "Robot Dispatch Order",
  pluralDisplayName: "Robot Dispatch Orders",
  description: "An order to dispatch a robotic unit-handling system to move or position a manufactured unit within the plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotId: str(),
    destinationZone: str(),
    dispatchTimestamp: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance policy enforced by the Lifting Equipment Governor to control state transitions and compliance gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    enforcementLevel: str(),
    lastModifiedTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitIntakeHasProofLoadTest = defineLink({
  apiName: "unitIntakeHasProofLoadTest",
  one: {
    object: objUnitIntakeRecord,
    metadata: {
      apiName: "proofLoadTests",
      displayName: "proofLoadTests",
      pluralDisplayName: "proofLoadTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProofLoadTest,
    metadata: {
      apiName: "unitIntakeRecord",
      displayName: "unitIntakeRecord",
      pluralDisplayName: "unitIntakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProofLoadTestYieldsCertificate = defineLink({
  apiName: "proofLoadTestYieldsCertificate",
  one: {
    object: objProofLoadTest,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoadTestCertificate,
    metadata: {
      apiName: "proofLoadTest",
      displayName: "proofLoadTest",
      pluralDisplayName: "proofLoadTest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitIntakeConformsToDesignRuleSet = defineLink({
  apiName: "unitIntakeConformsToDesignRuleSet",
  one: {
    object: objUnitIntakeRecord,
    metadata: {
      apiName: "applicableRuleSets",
      displayName: "applicableRuleSets",
      pluralDisplayName: "applicableRuleSets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignRuleSet,
    metadata: {
      apiName: "unitIntakeRecord",
      displayName: "unitIntakeRecord",
      pluralDisplayName: "unitIntakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotDispatchOrderTargetsUnit = defineLink({
  apiName: "robotDispatchOrderTargetsUnit",
  one: {
    object: objRobotDispatchOrder,
    metadata: {
      apiName: "dispatchOrders",
      displayName: "dispatchOrders",
      pluralDisplayName: "dispatchOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUnitIntakeRecord,
    metadata: {
      apiName: "robotDispatchOrder",
      displayName: "robotDispatchOrder",
      pluralDisplayName: "robotDispatchOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGovernsProofLoadTest = defineLink({
  apiName: "governorPolicyGovernsProofLoadTest",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedTests",
      displayName: "governedTests",
      pluralDisplayName: "governedTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProofLoadTest,
    metadata: {
      apiName: "governorPolicy",
      displayName: "governorPolicy",
      pluralDisplayName: "governorPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterUnitIntake = defineCreateObjectAction({
  objectType: objUnitIntakeRecord,
  apiName: "register-unit-intake",
  displayName: "Register Unit Intake",
  description: "Create a new unit intake record when a manufactured lifting or handling unit arrives at the plant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitSerialNumber: reqStr(),
    equipmentType: reqStr(),
    ratedCapacityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductProofLoadTest = defineCreateObjectAction({
  objectType: objProofLoadTest,
  apiName: "conduct-proof-load-test",
  displayName: "Conduct Proof Load Test",
  description: "Record the results of an ASME B30/LOLER 1998 proof-load acceptance test on a unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testLoadKg: reqDbl(),
    testDurationSeconds: reqInt(),
    testTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueLoadTestCertificate = defineCreateObjectAction({
  objectType: objLoadTestCertificate,
  apiName: "issue-load-test-certificate",
  displayName: "Issue Load Test Certificate",
  description: "Issue a load-test certificate for a unit that has passed proof-load testing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuedTimestamp: reqTs(),
    expiryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotForUnit = defineCreateObjectAction({
  objectType: objRobotDispatchOrder,
  apiName: "dispatch-robot-for-unit",
  displayName: "Dispatch Robot for Unit",
  description: "Create a robot dispatch order to move a manufactured unit to a designated plant zone.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotId: reqStr(),
    destinationZone: reqStr(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enable or disable a governance policy to control compliance gates in the production workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    enforcementLevel: reqStr(),
    lastModifiedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
