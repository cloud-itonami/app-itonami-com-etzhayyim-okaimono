import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestExternalCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogedAt: {
      displayName: 'CatalogedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    comparisonScore: {
      displayName: 'ComparisonScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    externalSourceUrl: {
      displayName: 'ExternalSourceUrl';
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
    handoffRing: {
      displayName: 'HandoffRing';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isDiscoverable: {
      displayName: 'IsDiscoverable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productTitle: {
      displayName: 'ProductTitle';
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
   * Ingests a product from the external world catalog with Murakumo-only inference scoring and discovery visibility configuration.
   */
  export interface Params {
    readonly catalogedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly comparisonScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly externalSourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffRing?: ActionParam.PrimitiveType<'string'> | null;

    readonly isDiscoverable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a product from the external world catalog with Murakumo-only inference scoring and discovery visibility configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestExternalCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestExternalCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a product from the external world catalog with Murakumo-only inference scoring and discovery visibility configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [catalogedAt]
 * @param {ActionParam.PrimitiveType<"double">} comparisonScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} externalSourceUrl
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [handoffRing]
 * @param {ActionParam.PrimitiveType<"boolean">} [isDiscoverable]
 * @param {ActionParam.PrimitiveType<"string">} productTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestExternalCatalogEntry extends ActionDefinition<ingestExternalCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestExternalCatalogEntry';
    description: 'Ingests a product from the external world catalog with Murakumo-only inference scoring and discovery visibility configuration.';
    displayName: 'Ingest External Catalog Entry';
    modifiedEntities: {
      ExternalCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestExternalCatalogEntry.ParamsDefinition;
    rid: 'ri.action.ingest-external-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-external-catalog-entry';

    signatures: ingestExternalCatalogEntry.Signatures;
  };
  apiName: 'ingestExternalCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'ingest-external-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestExternalCatalogEntry: ingestExternalCatalogEntry = {
  apiName: 'ingestExternalCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'ingest-external-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
