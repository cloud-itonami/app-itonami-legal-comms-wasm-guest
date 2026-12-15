import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitLegalAct {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actType: {
      displayName: 'ActType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationJurisdiction: {
      displayName: 'DestinationJurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    payloadHash: {
      displayName: 'PayloadHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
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
   * Creates a new legal act request record for G18 gate evaluation.
   */
  export interface Params {
    readonly actType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly payloadHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new legal act request record for G18 gate evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitLegalAct.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitLegalAct.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new legal act request record for G18 gate evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationJurisdiction
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"string">} [payloadHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitLegalAct extends ActionDefinition<submitLegalAct.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitLegalAct';
    description: 'Creates a new legal act request record for G18 gate evaluation.';
    displayName: 'Submit Legal Act';
    modifiedEntities: {
      LegalActRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitLegalAct.ParamsDefinition;
    rid: 'ri.action.submit-legal-act';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-legal-act';

    signatures: submitLegalAct.Signatures;
  };
  apiName: 'submitLegalAct';
  type: 'action';
  unsanitizedApiName: 'submit-legal-act';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitLegalAct: submitLegalAct = {
  apiName: 'submitLegalAct',
  type: 'action',
  unsanitizedApiName: 'submit-legal-act',
  osdkMetadata: $osdkMetadata,
};
