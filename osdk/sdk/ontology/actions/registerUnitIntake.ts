import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerUnitIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentType: {
      displayName: 'EquipmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isConformityVerified: {
      displayName: 'IsConformityVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ratedCapacityKg: {
      displayName: 'RatedCapacityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    unitSerialNumber: {
      displayName: 'UnitSerialNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new unit intake record when a manufactured lifting or handling unit arrives at the plant.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isConformityVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ratedCapacityKg: ActionParam.PrimitiveType<'double'>;

    readonly unitSerialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new unit intake record when a manufactured lifting or handling unit arrives at the plant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerUnitIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerUnitIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new unit intake record when a manufactured lifting or handling unit arrives at the plant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [isConformityVerified]
 * @param {ActionParam.PrimitiveType<"double">} ratedCapacityKg
 * @param {ActionParam.PrimitiveType<"string">} unitSerialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerUnitIntake extends ActionDefinition<registerUnitIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerUnitIntake';
    description: 'Create a new unit intake record when a manufactured lifting or handling unit arrives at the plant.';
    displayName: 'Register Unit Intake';
    modifiedEntities: {
      UnitIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerUnitIntake.ParamsDefinition;
    rid: 'ri.action.register-unit-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-unit-intake';

    signatures: registerUnitIntake.Signatures;
  };
  apiName: 'registerUnitIntake';
  type: 'action';
  unsanitizedApiName: 'register-unit-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerUnitIntake: registerUnitIntake = {
  apiName: 'registerUnitIntake',
  type: 'action',
  unsanitizedApiName: 'register-unit-intake',
  osdkMetadata: $osdkMetadata,
};
