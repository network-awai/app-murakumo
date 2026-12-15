export const REPO_FULL_NAME = "network-awai/app-murakumo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-murakumo-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.murakumoclusterops" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppMurakumo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Murakumo Distributed Cluster Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Murakumo Mac-mini fleet, custom kubelet control plane, and inference pipeline orchestration across heterogeneous GPU nodes." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/murakumo-cluster-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FleetNode": "entityId",
  "InferenceCell": "entityId",
  "PipelineRun": "entityId",
  "ModelExpert": "entityId",
  "ClusterService": "entityId",
  "AnsibleRole": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-fleet-node": {
    "objectType": "FleetNode",
    "primaryKey": "entityId"
  },
  "deploy-model-expert": {
    "objectType": "ModelExpert",
    "primaryKey": "entityId"
  },
  "trigger-pipeline-run": {
    "objectType": "PipelineRun",
    "primaryKey": "entityId"
  },
  "restart-cluster-service": {
    "objectType": "ClusterService",
    "primaryKey": "entityId"
  },
  "apply-ansible-role": {
    "objectType": "AnsibleRole",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
