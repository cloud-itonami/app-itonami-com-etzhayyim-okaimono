import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleProvisioningOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    orderStatus: {
      displayName: 'OrderStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    placedAt: {
      displayName: 'PlacedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settlementAmount: {
      displayName: 'SettlementAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    titheAmount: {
      displayName: 'TitheAmount';
      multiplicity: false;
      nullable: false;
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
    warifuApplied: {
      displayName: 'WarifuApplied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Completes the settlement lifecycle for a provisioning order, applying USDC, warifu, and 10% tithe calculations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderStatus: ActionParam.PrimitiveType<'string'>;

    readonly placedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settlementAmount: ActionParam.PrimitiveType<'double'>;

    readonly titheAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly warifuApplied?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Completes the settlement lifecycle for a provisioning order, applying USDC, warifu, and 10% tithe calculations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleProvisioningOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleProvisioningOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Completes the settlement lifecycle for a provisioning order, applying USDC, warifu, and 10% tithe calculations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} orderStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [placedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"double">} settlementAmount
 * @param {ActionParam.PrimitiveType<"double">} titheAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [warifuApplied]
 */
export interface settleProvisioningOrder extends ActionDefinition<settleProvisioningOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleProvisioningOrder';
    description: 'Completes the settlement lifecycle for a provisioning order, applying USDC, warifu, and 10% tithe calculations.';
    displayName: 'Settle Provisioning Order';
    modifiedEntities: {
      ProvisioningOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: settleProvisioningOrder.ParamsDefinition;
    rid: 'ri.action.settle-provisioning-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-provisioning-order';

    signatures: settleProvisioningOrder.Signatures;
  };
  apiName: 'settleProvisioningOrder';
  type: 'action';
  unsanitizedApiName: 'settle-provisioning-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleProvisioningOrder: settleProvisioningOrder = {
  apiName: 'settleProvisioningOrder',
  type: 'action',
  unsanitizedApiName: 'settle-provisioning-order',
  osdkMetadata: $osdkMetadata,
};
