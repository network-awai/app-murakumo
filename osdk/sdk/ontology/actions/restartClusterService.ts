import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace restartClusterService {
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
    isRunning: {
      displayName: 'IsRunning';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRestartedAt: {
      displayName: 'LastRestartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    plistPath: {
      displayName: 'PlistPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    port: {
      displayName: 'Port';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    serviceName: {
      displayName: 'ServiceName';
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
   * Restart a launchd-managed service (LiteLLM, Cloudflare Worker, executor, LangGraph) on the target node.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRunning?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRestartedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly plistPath: ActionParam.PrimitiveType<'string'>;

    readonly port: ActionParam.PrimitiveType<'integer'>;

    readonly serviceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Restart a launchd-managed service (LiteLLM, Cloudflare Worker, executor, LangGraph) on the target node.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restartClusterService.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restartClusterService.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Restart a launchd-managed service (LiteLLM, Cloudflare Worker, executor, LangGraph) on the target node.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRunning]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestartedAt]
 * @param {ActionParam.PrimitiveType<"string">} plistPath
 * @param {ActionParam.PrimitiveType<"integer">} port
 * @param {ActionParam.PrimitiveType<"string">} serviceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface restartClusterService extends ActionDefinition<restartClusterService.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restartClusterService';
    description: 'Restart a launchd-managed service (LiteLLM, Cloudflare Worker, executor, LangGraph) on the target node.';
    displayName: 'Restart Cluster Service';
    modifiedEntities: {
      ClusterService: {
        created: true;
        modified: false;
      };
    };
    parameters: restartClusterService.ParamsDefinition;
    rid: 'ri.action.restart-cluster-service';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restart-cluster-service';

    signatures: restartClusterService.Signatures;
  };
  apiName: 'restartClusterService';
  type: 'action';
  unsanitizedApiName: 'restart-cluster-service';
  osdkMetadata: typeof $osdkMetadata;
}

export const restartClusterService: restartClusterService = {
  apiName: 'restartClusterService',
  type: 'action',
  unsanitizedApiName: 'restart-cluster-service',
  osdkMetadata: $osdkMetadata,
};
