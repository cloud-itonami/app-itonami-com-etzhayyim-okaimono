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
  description: "Common governed interface for cloud-itonami/app-itonami-com-etzhayyim-okaimono under ADR-2608130100 and ADR-0093.",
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

export const objCommonsItem = defineObject({
  apiName: "CommonsItem",
  displayName: "Commons Item (Ring 0)",
  pluralDisplayName: "Commons Item (Ring 0)s",
  description: "A borrowable, repairable, secondhand, or surplus item in the commons-first ring where the best purchase is no purchase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemTitle: str(),
    conditionGrade: str(),
    acquisitionMode: str(),
    titheRate: dbl(),
    isAvailable: bool(),
    lastInspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInternalStorefront = defineObject({
  apiName: "InternalStorefront",
  displayName: "Internal Storefront (Ring 1)",
  pluralDisplayName: "Internal Storefront (Ring 1)s",
  description: "A shippable storefront within etzhayyim's internal economy where SBT-to-SBT transactions occur with USDC, warifu, and 10% tithe.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storefrontName: str(),
    producingActorId: str(),
    currencyCode: str(),
    tithePercent: dbl(),
    isActive: bool(),
    openedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExternalCatalogEntry = defineObject({
  apiName: "ExternalCatalogEntry",
  displayName: "External Catalog Entry (Ring 2)",
  pluralDisplayName: "External Catalog Entry (Ring 2)s",
  description: "A discovery and comparison record for products from the external world, with self-checkout handoff at Ring 0 and agent-purchase gated at R3.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productTitle: str(),
    externalSourceUrl: str(),
    comparisonScore: dbl(),
    handoffRing: str(),
    isDiscoverable: bool(),
    catalogedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvisioningOrder = defineObject({
  apiName: "ProvisioningOrder",
  displayName: "Provisioning Order",
  pluralDisplayName: "Provisioning Orders",
  description: "A provisioning-commons order that orchestrates the lifecycle from discovery through settlement across the three rings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderStatus: str(),
    settlementAmount: dbl(),
    titheAmount: dbl(),
    warifuApplied: bool(),
    placedAt: ts(),
    settledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social discovery post generated by the agent methods for product sharing and community-driven catalog enrichment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    linkedCatalogEntryId: str(),
    engagementCount: int(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCommonsItemHasOrder = defineLink({
  apiName: "commonsItemHasOrder",
  one: {
    object: objCommonsItem,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvisioningOrder,
    metadata: {
      apiName: "commonsItem",
      displayName: "commonsItem",
      pluralDisplayName: "commonsItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStorefrontFulfillsOrder = defineLink({
  apiName: "storefrontFulfillsOrder",
  one: {
    object: objInternalStorefront,
    metadata: {
      apiName: "fulfilledOrders",
      displayName: "fulfilledOrders",
      pluralDisplayName: "fulfilledOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvisioningOrder,
    metadata: {
      apiName: "storefront",
      displayName: "storefront",
      pluralDisplayName: "storefront",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryLinkedToOrder = defineLink({
  apiName: "catalogEntryLinkedToOrder",
  one: {
    object: objExternalCatalogEntry,
    metadata: {
      apiName: "relatedOrders",
      displayName: "relatedOrders",
      pluralDisplayName: "relatedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvisioningOrder,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostReferencesCatalogEntry = defineLink({
  apiName: "socialPostReferencesCatalogEntry",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "referencedEntries",
      displayName: "referencedEntries",
      pluralDisplayName: "referencedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExternalCatalogEntry,
    metadata: {
      apiName: "socialPost",
      displayName: "socialPost",
      pluralDisplayName: "socialPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStorefrontHostsCommonsItem = defineLink({
  apiName: "storefrontHostsCommonsItem",
  one: {
    object: objInternalStorefront,
    metadata: {
      apiName: "hostedItems",
      displayName: "hostedItems",
      pluralDisplayName: "hostedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommonsItem,
    metadata: {
      apiName: "storefront",
      displayName: "storefront",
      pluralDisplayName: "storefront",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCommonsItem = defineCreateObjectAction({
  objectType: objCommonsItem,
  apiName: "register-commons-item",
  displayName: "Register Commons Item",
  description: "Registers a new borrowable, repairable, secondhand, or surplus item into the commons-first ring with condition grading and availability status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemTitle: reqStr(),
    conditionGrade: reqStr(),
    acquisitionMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenInternalStorefront = defineCreateObjectAction({
  objectType: objInternalStorefront,
  apiName: "open-internal-storefront",
  displayName: "Open Internal Storefront",
  description: "Opens a new SBT-to-SBT storefront within the internal economy ring, configuring currency, tithe rate, and producing actor assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storefrontName: reqStr(),
    producingActorId: reqStr(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestExternalCatalogEntry = defineCreateObjectAction({
  objectType: objExternalCatalogEntry,
  apiName: "ingest-external-catalog-entry",
  displayName: "Ingest External Catalog Entry",
  description: "Ingests a product from the external world catalog with Murakumo-only inference scoring and discovery visibility configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productTitle: reqStr(),
    externalSourceUrl: reqStr(),
    comparisonScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleProvisioningOrder = defineCreateObjectAction({
  objectType: objProvisioningOrder,
  apiName: "settle-provisioning-order",
  displayName: "Settle Provisioning Order",
  description: "Completes the settlement lifecycle for a provisioning order, applying USDC, warifu, and 10% tithe calculations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderStatus: reqStr(),
    settlementAmount: reqDbl(),
    titheAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Publishes a social discovery post to the community feed, linking it to a catalog entry for product sharing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    linkedCatalogEntryId: reqStr(),
    engagementCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
