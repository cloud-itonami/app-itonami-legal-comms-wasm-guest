import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateG18Gate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    evaluationDurationMs: {
      displayName: 'EvaluationDurationMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    guestVersion: {
      displayName: 'GuestVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    refusalReason: {
      displayName: 'RefusalReason';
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
   * Runs the G18 compliance check (counsel_did, signature_ref, jurisdiction match) and produces an authorization record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly evaluationDurationMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly refusalReason: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the G18 compliance check (counsel_did, signature_ref, jurisdiction match) and produces an authorization record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateG18Gate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateG18Gate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the G18 compliance check (counsel_did, signature_ref, jurisdiction match) and produces an authorization record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} evaluatedAt
 * @param {ActionParam.PrimitiveType<"integer">} [evaluationDurationMs]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [guestVersion]
 * @param {ActionParam.PrimitiveType<"string">} refusalReason
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateG18Gate extends ActionDefinition<evaluateG18Gate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateG18Gate';
    description: 'Runs the G18 compliance check (counsel_did, signature_ref, jurisdiction match) and produces an authorization record.';
    displayName: 'Evaluate G18 Gate';
    modifiedEntities: {
      G18AuthorizationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateG18Gate.ParamsDefinition;
    rid: 'ri.action.evaluate-g18-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-g18-gate';

    signatures: evaluateG18Gate.Signatures;
  };
  apiName: 'evaluateG18Gate';
  type: 'action';
  unsanitizedApiName: 'evaluate-g18-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateG18Gate: evaluateG18Gate = {
  apiName: 'evaluateG18Gate',
  type: 'action',
  unsanitizedApiName: 'evaluate-g18-gate',
  osdkMetadata: $osdkMetadata,
};
