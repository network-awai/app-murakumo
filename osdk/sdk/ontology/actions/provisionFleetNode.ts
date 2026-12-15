import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace provisionFleetNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellCount: {
      displayName: 'CellCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    gpuType: {
      displayName: 'GpuType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hostname: {
      displayName: 'Hostname';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Register a new Mac-mini node into the Murakumo fleet and trigger Ansible provisioning via the custom kubelet.
   */
  export interface Params {
    readonly cellCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gpuType: ActionParam.PrimitiveType<'string'>;

    readonly hostname: ActionParam.PrimitiveType<'string'>;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new Mac-mini node into the Murakumo fleet and trigger Ansible provisioning via the custom kubelet.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: provisionFleetNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<provisionFleetNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new Mac-mini node into the Murakumo fleet and trigger Ansible provisioning via the custom kubelet.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} cellCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gpuType
 * @param {ActionParam.PrimitiveType<"string">} hostname
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeat]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface provisionFleetNode extends ActionDefinition<provisionFleetNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionFleetNode';
    description: 'Register a new Mac-mini node into the Murakumo fleet and trigger Ansible provisioning via the custom kubelet.';
    displayName: 'Provision Fleet Node';
    modifiedEntities: {
      FleetNode: {
        created: true;
        modified: false;
      };
    };
    parameters: provisionFleetNode.ParamsDefinition;
    rid: 'ri.action.provision-fleet-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'provision-fleet-node';

    signatures: provisionFleetNode.Signatures;
  };
  apiName: 'provisionFleetNode';
  type: 'action';
  unsanitizedApiName: 'provision-fleet-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const provisionFleetNode: provisionFleetNode = {
  apiName: 'provisionFleetNode',
  type: 'action',
  unsanitizedApiName: 'provision-fleet-node',
  osdkMetadata: $osdkMetadata,
};
