import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAttorneyCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attorneyDid: {
      displayName: 'AttorneyDid';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseExpiry: {
      displayName: 'LicenseExpiry';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenseJurisdiction: {
      displayName: 'LicenseJurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signatureRef: {
      displayName: 'SignatureRef';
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
   * Registers or updates an attorney's credential record for G18 validation.
   */
  export interface Params {
    readonly attorneyDid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenseJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly signatureRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers or updates an attorney's credential record for G18 validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAttorneyCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAttorneyCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers or updates an attorney's credential record for G18 validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attorneyDid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [licenseExpiry]
 * @param {ActionParam.PrimitiveType<"string">} licenseJurisdiction
 * @param {ActionParam.PrimitiveType<"string">} signatureRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAttorneyCredential extends ActionDefinition<registerAttorneyCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAttorneyCredential';
    description: "Registers or updates an attorney's credential record for G18 validation.";
    displayName: 'Register Attorney Credential';
    modifiedEntities: {
      AttorneyCredential: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAttorneyCredential.ParamsDefinition;
    rid: 'ri.action.register-attorney-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-attorney-credential';

    signatures: registerAttorneyCredential.Signatures;
  };
  apiName: 'registerAttorneyCredential';
  type: 'action';
  unsanitizedApiName: 'register-attorney-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAttorneyCredential: registerAttorneyCredential = {
  apiName: 'registerAttorneyCredential',
  type: 'action',
  unsanitizedApiName: 'register-attorney-credential',
  osdkMetadata: $osdkMetadata,
};
