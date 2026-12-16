import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openInternalStorefront {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    settlementCurrency: {
      displayName: 'SettlementCurrency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storefrontName: {
      displayName: 'StorefrontName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    titheRate: {
      displayName: 'TitheRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    warifuRate: {
      displayName: 'WarifuRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Open a new internal-economy storefront (Ring 1) for SBT-to-SBT commerce with warifu and tithe configuration.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly settlementCurrency: ActionParam.PrimitiveType<'string'>;

    readonly storefrontName: ActionParam.PrimitiveType<'string'>;

    readonly titheRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly warifuRate: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a new internal-economy storefront (Ring 1) for SBT-to-SBT commerce with warifu and tithe configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openInternalStorefront.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openInternalStorefront.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a new internal-economy storefront (Ring 1) for SBT-to-SBT commerce with warifu and tithe configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} settlementCurrency
 * @param {ActionParam.PrimitiveType<"string">} storefrontName
 * @param {ActionParam.PrimitiveType<"double">} [titheRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} warifuRate
 */
export interface openInternalStorefront extends ActionDefinition<openInternalStorefront.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openInternalStorefront';
    description: 'Open a new internal-economy storefront (Ring 1) for SBT-to-SBT commerce with warifu and tithe configuration.';
    displayName: 'Open Internal Storefront';
    modifiedEntities: {
      InternalStorefront: {
        created: true;
        modified: false;
      };
    };
    parameters: openInternalStorefront.ParamsDefinition;
    rid: 'ri.action.open-internal-storefront';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-internal-storefront';

    signatures: openInternalStorefront.Signatures;
  };
  apiName: 'openInternalStorefront';
  type: 'action';
  unsanitizedApiName: 'open-internal-storefront';
  osdkMetadata: typeof $osdkMetadata;
}

export const openInternalStorefront: openInternalStorefront = {
  apiName: 'openInternalStorefront',
  type: 'action',
  unsanitizedApiName: 'open-internal-storefront',
  osdkMetadata: $osdkMetadata,
};
