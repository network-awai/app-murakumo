<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-murakumo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-murakumo-v1`
- **Display Name**: Murakumo Cluster Operations
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `murakumoClusterOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `murakumoClusterOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 11 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FleetNode` (PK: `entityId`) — A physical Mac-mini node in the murakumo fleet managed by the custom Rust kubelet and launchd control plane.
- `ClusterService` (PK: `entityId`) — A launchd-managed service (ollama, litellm, langgraph, executor, cloudflared) running on one or more fleet nodes.
- `ModelExpert` (PK: `entityId`) — A distilled MoE student model or expert shard deployed to a fleet node for inference via LiteLLM or Ollama.
- `PipelineRun` (PK: `entityId`) — An execution instance of a murakumo pipeline (plan, run, optimize, train, eval, score) orchestrated via LangGraph.
- `AnsibleRole` (PK: `entityId`) — An Ansible role definition used to provision and configure a component on fleet nodes via the ansible control plane.
- `LexiconContract` (PK: `entityId`) — An XRPC lexicon schema defining the contract for a murakumo operation (e.g., fleetPlan, graphExtract, trainExperts).
