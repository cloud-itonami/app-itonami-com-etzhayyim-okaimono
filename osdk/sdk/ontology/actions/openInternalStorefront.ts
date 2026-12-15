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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    producingActorId: {
      displayName: 'ProducingActorId';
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
    tithePercent: {
      displayName: 'TithePercent';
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
  };

  /**
   * Opens a new SBT-to-SBT storefront within the internal economy ring, configuring currency, tithe rate, and producing actor assignment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly producingActorId: ActionParam.PrimitiveType<'string'>;

    readonly storefrontName: ActionParam.PrimitiveType<'string'>;

    readonly tithePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new SBT-to-SBT storefront within the internal economy ring, configuring currency, tithe rate, and producing actor assignment.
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
 * Opens a new SBT-to-SBT storefront within the internal economy ring, configuring currency, tithe rate, and producing actor assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"string">} producingActorId
 * @param {ActionParam.PrimitiveType<"string">} storefrontName
 * @param {ActionParam.PrimitiveType<"double">} [tithePercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openInternalStorefront extends ActionDefinition<openInternalStorefront.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openInternalStorefront';
    description: 'Opens a new SBT-to-SBT storefront within the internal economy ring, configuring currency, tithe rate, and producing actor assignment.';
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
