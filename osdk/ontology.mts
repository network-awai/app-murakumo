import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFleetNode = defineObject({
  apiName: "FleetNode",
  displayName: "Fleet Node",
  pluralDisplayName: "Fleet Nodes",
  description: "A physical Mac-mini node in the murakumo fleet managed by the custom Rust kubelet and launchd control plane.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    cellCount: int(),
    gpuVramGb: dbl(),
    isOnline: bool(),
    lastHeartbeat: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClusterService = defineObject({
  apiName: "ClusterService",
  displayName: "Cluster Service",
  pluralDisplayName: "Cluster Services",
  description: "A launchd-managed service (ollama, litellm, langgraph, executor, cloudflared) running on one or more fleet nodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceName: str(),
    port: int(),
    isHealthy: bool(),
    lastRestart: ts(),
    ansibleRole: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModelExpert = defineObject({
  apiName: "ModelExpert",
  displayName: "Model Expert",
  pluralDisplayName: "Model Experts",
  description: "A distilled MoE student model or expert shard deployed to a fleet node for inference via LiteLLM or Ollama.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    quantizationBits: int(),
    vramRequiredGb: dbl(),
    isDeployed: bool(),
    deployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineRun = defineObject({
  apiName: "PipelineRun",
  displayName: "Pipeline Run",
  pluralDisplayName: "Pipeline Runs",
  description: "An execution instance of a murakumo pipeline (plan, run, optimize, train, eval, score) orchestrated via LangGraph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    durationSeconds: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnsibleRole = defineObject({
  apiName: "AnsibleRole",
  displayName: "Ansible Role",
  pluralDisplayName: "Ansible Roles",
  description: "An Ansible role definition used to provision and configure a component on fleet nodes via the ansible control plane.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roleName: str(),
    templateCount: int(),
    isIdempotent: bool(),
    lastAppliedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconContract = defineObject({
  apiName: "LexiconContract",
  displayName: "Lexicon Contract",
  pluralDisplayName: "Lexicon Contracts",
  description: "An XRPC lexicon schema defining the contract for a murakumo operation (e.g., fleetPlan, graphExtract, trainExperts).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lexiconId: str(),
    version: str(),
    paramCount: int(),
    isPublished: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHostsClusterService = defineLink({
  apiName: "hostsClusterService",
  one: {
    object: objFleetNode,
    metadata: {
      apiName: "hostedServices",
      displayName: "hostedServices",
      pluralDisplayName: "hostedServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClusterService,
    metadata: {
      apiName: "hostingNode",
      displayName: "hostingNode",
      pluralDisplayName: "hostingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploysModelExpert = defineLink({
  apiName: "deploysModelExpert",
  one: {
    object: objClusterService,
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
      apiName: "servingService",
      displayName: "servingService",
      pluralDisplayName: "servingService",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggersPipelineRun = defineLink({
  apiName: "triggersPipelineRun",
  one: {
    object: objLexiconContract,
    metadata: {
      apiName: "triggeredRuns",
      displayName: "triggeredRuns",
      pluralDisplayName: "triggeredRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineRun,
    metadata: {
      apiName: "triggeringContract",
      displayName: "triggeringContract",
      pluralDisplayName: "triggeringContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvisionsAnsibleRole = defineLink({
  apiName: "provisionsAnsibleRole",
  one: {
    object: objAnsibleRole,
    metadata: {
      apiName: "provisionedServices",
      displayName: "provisionedServices",
      pluralDisplayName: "provisionedServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClusterService,
    metadata: {
      apiName: "provisioningRole",
      displayName: "provisioningRole",
      pluralDisplayName: "provisioningRole",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutesOnFleetNode = defineLink({
  apiName: "executesOnFleetNode",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "murakumoClusterOpsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "murakumoClusterOpsGovernedRecords",
      displayName: "murakumoClusterOpsGovernedRecords",
      pluralDisplayName: "murakumoClusterOpsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "murakumoClusterOpsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "murakumoClusterOpsDomainItems",
      displayName: "murakumoClusterOpsDomainItems",
      pluralDisplayName: "murakumoClusterOpsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProvisionFleetNode = defineCreateObjectAction({
  objectType: objFleetNode,
  apiName: "provision-fleet-node",
  displayName: "Provision Fleet Node",
  description: "Register a new Mac-mini node into the murakumo fleet, applying base Ansible roles and enabling tailmesh connectivity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    cellCount: reqInt(),
    gpuVramGb: reqDbl(),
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
  description: "Deploy a distilled MoE student model to a fleet node via Ollama or LiteLLM, validating VRAM availability before placement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    quantizationBits: reqInt(),
    vramRequiredGb: reqDbl(),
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
  description: "Restart a launchd-managed service on its hosting node and re-run the health-check probe.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceName: reqStr(),
    port: reqInt(),
    isHealthy: reqBool(),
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
  description: "Initiate a new pipeline execution (plan, run, optimize, train, eval, or score) via the LangGraph orchestrator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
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
  description: "Apply an Ansible role to all matching fleet nodes, rendering Jinja2 templates and executing idempotent tasks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roleName: reqStr(),
    templateCount: reqInt(),
    isIdempotent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
