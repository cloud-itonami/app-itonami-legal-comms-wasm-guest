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
  description: "Common governed interface for cloud-itonami/app-itonami-legal-comms-wasm-guest under ADR-2608130100 and ADR-0093.",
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

export const objLegalActRequest = defineObject({
  apiName: "LegalActRequest",
  displayName: "Legal Act Request",
  pluralDisplayName: "Legal Act Requests",
  description: "An inbound legal act (court-filing, pleading, formal-notice, demand letter, appeal) submitted for G18 authorization review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actType: str(),
    destinationJurisdiction: str(),
    submittedAt: ts(),
    payloadHash: str(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttorneyCredential = defineObject({
  apiName: "AttorneyCredential",
  displayName: "Attorney Credential",
  pluralDisplayName: "Attorney Credentials",
  description: "A licensed attorney's credential record used to validate G18 actor actuation requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attorneyDid: str(),
    licenseJurisdiction: str(),
    signatureRef: str(),
    licenseExpiry: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objG18AuthorizationRecord = defineObject({
  apiName: "G18AuthorizationRecord",
  displayName: "G18 Authorization Record",
  pluralDisplayName: "G18 Authorization Records",
  description: "The audit record produced when a legal act passes or fails G18 gate evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decision: str(),
    refusalReason: str(),
    evaluatedAt: ts(),
    evaluationDurationMs: int(),
    guestVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutboundLegalActQuad = defineObject({
  apiName: "OutboundLegalActQuad",
  displayName: "Outbound Legal Act Quad",
  pluralDisplayName: "Outbound Legal Act Quads",
  description: "An EAVT graph quad asserted upon successful G18 authorization, triggering downstream egress transport.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectDid: str(),
    predicate: str(),
    objectRef: str(),
    assertedAt: ts(),
    egressChannel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthorizedEvent = defineObject({
  apiName: "AuthorizedEvent",
  displayName: "Authorized Event",
  pluralDisplayName: "Authorized Events",
  description: "An event published by the guest upon successful authorization, consumed by external egress transports outside the sandbox.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    publishedAt: ts(),
    correlationId: str(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLegalActHasAuthorization = defineLink({
  apiName: "legalActHasAuthorization",
  one: {
    object: objLegalActRequest,
    metadata: {
      apiName: "authorizationRecords",
      displayName: "authorizationRecords",
      pluralDisplayName: "authorizationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objG18AuthorizationRecord,
    metadata: {
      apiName: "legalActRequest",
      displayName: "legalActRequest",
      pluralDisplayName: "legalActRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttorneyCredentialAuthorizesAct = defineLink({
  apiName: "attorneyCredentialAuthorizesAct",
  one: {
    object: objAttorneyCredential,
    metadata: {
      apiName: "authorizedActs",
      displayName: "authorizedActs",
      pluralDisplayName: "authorizedActs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalActRequest,
    metadata: {
      apiName: "attorneyCredential",
      displayName: "attorneyCredential",
      pluralDisplayName: "attorneyCredential",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthorizationRecordAssertsQuad = defineLink({
  apiName: "authorizationRecordAssertsQuad",
  one: {
    object: objG18AuthorizationRecord,
    metadata: {
      apiName: "assertedQuads",
      displayName: "assertedQuads",
      pluralDisplayName: "assertedQuads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutboundLegalActQuad,
    metadata: {
      apiName: "authorizationRecord",
      displayName: "authorizationRecord",
      pluralDisplayName: "authorizationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthorizationRecordPublishesEvent = defineLink({
  apiName: "authorizationRecordPublishesEvent",
  one: {
    object: objG18AuthorizationRecord,
    metadata: {
      apiName: "publishedEvents",
      displayName: "publishedEvents",
      pluralDisplayName: "publishedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthorizedEvent,
    metadata: {
      apiName: "authorizationRecord",
      displayName: "authorizationRecord",
      pluralDisplayName: "authorizationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOutboundQuadTriggersEgress = defineLink({
  apiName: "outboundQuadTriggersEgress",
  one: {
    object: objOutboundLegalActQuad,
    metadata: {
      apiName: "triggeredEvents",
      displayName: "triggeredEvents",
      pluralDisplayName: "triggeredEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthorizedEvent,
    metadata: {
      apiName: "outboundQuad",
      displayName: "outboundQuad",
      pluralDisplayName: "outboundQuad",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitLegalAct = defineCreateObjectAction({
  objectType: objLegalActRequest,
  apiName: "submit-legal-act",
  displayName: "Submit Legal Act",
  description: "Creates a new legal act request record for G18 gate evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actType: reqStr(),
    destinationJurisdiction: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateG18Gate = defineCreateObjectAction({
  objectType: objG18AuthorizationRecord,
  apiName: "evaluate-g18-gate",
  displayName: "Evaluate G18 Gate",
  description: "Runs the G18 compliance check (counsel_did, signature_ref, jurisdiction match) and produces an authorization record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decision: reqStr(),
    refusalReason: reqStr(),
    evaluatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssertOutboundQuad = defineCreateObjectAction({
  objectType: objOutboundLegalActQuad,
  apiName: "assert-outbound-quad",
  displayName: "Assert Outbound Quad",
  description: "Asserts an EAVT quad into the graph upon successful G18 authorization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectDid: reqStr(),
    predicate: reqStr(),
    objectRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAuthorizedEvent = defineCreateObjectAction({
  objectType: objAuthorizedEvent,
  apiName: "publish-authorized-event",
  displayName: "Publish Authorized Event",
  description: "Publishes an authorized event for downstream egress transport consumption.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    publishedAt: reqTs(),
    correlationId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAttorneyCredential = defineCreateObjectAction({
  objectType: objAttorneyCredential,
  apiName: "register-attorney-credential",
  displayName: "Register Attorney Credential",
  description: "Registers or updates an attorney's credential record for G18 validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attorneyDid: reqStr(),
    licenseJurisdiction: reqStr(),
    signatureRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
