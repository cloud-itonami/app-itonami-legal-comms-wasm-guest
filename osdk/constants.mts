export const REPO_FULL_NAME = "cloud-itonami/app-itonami-legal-comms-wasm-guest" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-comms-wasm-guest-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chigirilegalcommsgate" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLegalCommsWasmGuest" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chigiri Legal Comms G18 Gate" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the actor-operated legal-communications authorization gate that validates G18 compliance before asserting outbound legal acts into the EAVT graph." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chigiri-legal-comms-gate-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalActRequest": "entityId",
  "AttorneyCredential": "entityId",
  "G18AuthorizationRecord": "entityId",
  "OutboundLegalActQuad": "entityId",
  "AuthorizedEvent": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-legal-act": {
    "objectType": "LegalActRequest",
    "primaryKey": "entityId"
  },
  "evaluate-g18-gate": {
    "objectType": "G18AuthorizationRecord",
    "primaryKey": "entityId"
  },
  "assert-outbound-quad": {
    "objectType": "OutboundLegalActQuad",
    "primaryKey": "entityId"
  },
  "publish-authorized-event": {
    "objectType": "AuthorizedEvent",
    "primaryKey": "entityId"
  },
  "register-attorney-credential": {
    "objectType": "AttorneyCredential",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
