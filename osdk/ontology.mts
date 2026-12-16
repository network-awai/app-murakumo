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
  description: "Common governed interface for network-awai/app-murakumo under ADR-2608130100 and ADR-0093.",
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

export const objFleetNode = defineObject({
  apiName: "FleetNode",
  displayName: "Fleet Node",
  pluralDisplayName: "Fleet Nodes",
  description: "Cluster-ops view of a Murakumo fleet node (custom Rust kubelet and launchd control plane). Node identity is canonical in network-awai/cloud-murakumo:osdk/ontology.mts MurakumoFleetNode; entityId equals its nodeId.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostname: str(),
    cellCount: int(),
    gpuType: str(),
    isOnline: bool(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceCell = defineObject({
  apiName: "InferenceCell",
  displayName: "Inference Cell",
  pluralDisplayName: "Inference Cells",
  description: "A logical unit of compute capacity within a fleet node, running a specific model via kotodama-cell-runner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelId: str(),
    runnerType: str(),
    memoryLimitMb: int(),
    isActive: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineRun = defineObject({
  apiName: "PipelineRun",
  displayName: "Pipeline Run",
  pluralDisplayName: "Pipeline Runs",
  description: "An execution instance of a Murakumo pipeline (e.g., evalV6, trainExperts, optimizeCycle) tracked via XRPC lexicons.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lexiconName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    durationSeconds: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModelExpert = defineObject({
  apiName: "ModelExpert",
  displayName: "Model Expert",
  pluralDisplayName: "Model Experts",
  description: "A distilled MoE student expert produced by the Opus distillation pipeline, registered in the fleet-models roster.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    expertName: str(),
    baseModel: str(),
    parameterCount: int(),
    isDeployed: bool(),
    trainedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClusterService = defineObject({
  apiName: "ClusterService",
  displayName: "Cluster Service",
  pluralDisplayName: "Cluster Services",
  description: "A launchd-managed service in the Murakumo control plane (LiteLLM gateway, Cloudflare Worker, executor, LangGraph).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceName: str(),
    plistPath: str(),
    port: int(),
    isRunning: bool(),
    lastRestartedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnsibleRole = defineObject({
  apiName: "AnsibleRole",
  displayName: "Ansible Role",
  pluralDisplayName: "Ansible Roles",
  description: "An Ansible role used to provision and configure nodes in the Murakumo fleet (cloudflared, executor, langgraph, ollama, postgres, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roleName: str(),
    templateCount: int(),
    hasDefaults: bool(),
    lastModifiedAt: ts(),
    targetNodes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHostsCell = defineLink({
  apiName: "hostsCell",
  one: {
    object: objFleetNode,
    metadata: {
      apiName: "hostedCells",
      displayName: "hostedCells",
      pluralDisplayName: "hostedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceCell,
    metadata: {
      apiName: "hostNode",
      displayName: "hostNode",
      pluralDisplayName: "hostNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServesExpert = defineLink({
  apiName: "servesExpert",
  one: {
    object: objInferenceCell,
    metadata: {
      apiName: "servedExperts",
      displayName: "servedExperts",
      pluralDisplayName: "servedExperts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelExpert,
    metadata: {
      apiName: "servingCell",
      displayName: "servingCell",
      pluralDisplayName: "servingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutesOn = defineLink({
  apiName: "executesOn",
  one: {
    object: objPipelineRun,
    metadata: {
      apiName: "executedRuns",
      displayName: "executedRuns",
      pluralDisplayName: "executedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetNode,
    metadata: {
      apiName: "executionNode",
      displayName: "executionNode",
      pluralDisplayName: "executionNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploysService = defineLink({
  apiName: "deploysService",
  one: {
    object: objAnsibleRole,
    metadata: {
      apiName: "deployedServices",
      displayName: "deployedServices",
      pluralDisplayName: "deployedServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClusterService,
    metadata: {
      apiName: "deployingRole",
      displayName: "deployingRole",
      pluralDisplayName: "deployingRole",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutesTo = defineLink({
  apiName: "routesTo",
  one: {
    object: objClusterService,
    metadata: {
      apiName: "routedCells",
      displayName: "routedCells",
      pluralDisplayName: "routedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceCell,
    metadata: {
      apiName: "routingService",
      displayName: "routingService",
      pluralDisplayName: "routingService",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProvisionFleetNode = defineCreateObjectAction({
  objectType: objFleetNode,
  apiName: "provision-fleet-node",
  displayName: "Provision Fleet Node",
  description: "Register a new Mac-mini node into the Murakumo fleet and trigger Ansible provisioning via the custom kubelet.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostname: reqStr(),
    cellCount: reqInt(),
    gpuType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployModelExpert = defineCreateObjectAction({
  objectType: objModelExpert,
  apiName: "deploy-model-expert",
  displayName: "Deploy Model Expert",
  description: "Deploy a trained MoE expert to an inference cell on the fleet using the kotodama-cell-runner launchd service.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    expertName: reqStr(),
    baseModel: reqStr(),
    parameterCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerPipelineRun = defineCreateObjectAction({
  objectType: objPipelineRun,
  apiName: "trigger-pipeline-run",
  displayName: "Trigger Pipeline Run",
  description: "Initiate a new pipeline execution (evalV6, trainExperts, optimizeCycle) via the XRPC lexicon contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lexiconName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestartClusterService = defineCreateObjectAction({
  objectType: objClusterService,
  apiName: "restart-cluster-service",
  displayName: "Restart Cluster Service",
  description: "Restart a launchd-managed service (LiteLLM, Cloudflare Worker, executor, LangGraph) on the target node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceName: reqStr(),
    plistPath: reqStr(),
    port: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyAnsibleRole = defineCreateObjectAction({
  objectType: objAnsibleRole,
  apiName: "apply-ansible-role",
  displayName: "Apply Ansible Role",
  description: "Execute an Ansible role against target fleet nodes to update configuration, templates, or service definitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roleName: reqStr(),
    templateCount: reqInt(),
    hasDefaults: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
