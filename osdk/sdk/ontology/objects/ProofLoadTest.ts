import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { UnitIntakeRecord } from './UnitIntakeRecord.js';
import type { LoadTestCertificate } from './LoadTestCertificate.js';
import type { GovernorPolicy } from './GovernorPolicy.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProofLoadTest {
  export type PropertyKeys =
    | 'createdAt'
    | 'deflectionMm'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'passResult'
    | 'testDurationSeconds'
    | 'testLoadKg'
    | 'testTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly certificates: LoadTestCertificate.ObjectSet;
    readonly governorPolicy: $SingleLinkAccessor<GovernorPolicy>;
    readonly unitIntakeRecord: $SingleLinkAccessor<UnitIntakeRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeflectionMm'
     */
    readonly deflectionMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PassResult'
     */
    readonly passResult: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestDurationSeconds'
     */
    readonly testDurationSeconds: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestLoadKg'
     */
    readonly testLoadKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestTimestamp'
     */
    readonly testTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProofLoadTest, ProofLoadTest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProofLoadTest.Props = keyof ProofLoadTest.Props,
  > = $Osdk.Instance<ProofLoadTest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProofLoadTest.Props = keyof ProofLoadTest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProofLoadTest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProofLoadTest';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProofLoadTest.ObjectSet;
    props: ProofLoadTest.Props;
    linksType: ProofLoadTest.Links;
    strictProps: ProofLoadTest.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProofLoadTest';
    description: 'A proof-load acceptance test event performed on a unit per ASME B30/LOLER 1998 requirements.';
    displayName: 'Proof Load Test';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      certificates: $ObjectMetadata.Link<LoadTestCertificate, true>;
      governorPolicy: $ObjectMetadata.Link<GovernorPolicy, false>;
      unitIntakeRecord: $ObjectMetadata.Link<UnitIntakeRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeflectionMm'
       */
      deflectionMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PassResult'
       */
      passResult: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestDurationSeconds'
       */
      testDurationSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestLoadKg'
       */
      testLoadKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestTimestamp'
       */
      testTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProofLoadTest';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProofLoadTest = {
  type: 'object',
  apiName: 'ProofLoadTest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProofLoadTest',
  },
} satisfies ProofLoadTest & { internalDoNotUseMetadata: { rid: string } } as ProofLoadTest;
