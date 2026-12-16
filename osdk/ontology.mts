import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCommonsItem = defineObject({
  apiName: "CommonsItem",
  displayName: "Commons Item",
  pluralDisplayName: "Commons Items",
  description: "A borrowable, repairable, secondhand, or surplus item in the commons-first ring (Ring 0) — the best purchase is no purchase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    conditionGrade: str(),
    availabilityStatus: str(),
    titheRate: dbl(),
    lastInspectedAt: ts(),
    isRepairable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExternalCatalogEntry = defineObject({
  apiName: "ExternalCatalogEntry",
  displayName: "External Catalog Entry",
  pluralDisplayName: "External Catalog Entrys",
  description: "A discovered product listing from the external world catalog (Ring 2) — discovery and compare only, with self-checkout handoff at Ring 0.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    productName: str(),
    listedPrice: dbl(),
    currencyCode: str(),
    discoveredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInternalStorefront = defineObject({
  apiName: "InternalStorefront",
  displayName: "Internal Storefront",
  pluralDisplayName: "Internal Storefronts",
  description: "A shippable storefront within the internal economy (Ring 1) — SBT-to-SBT over etzhayyim's own producing actors, settled in USDC with warifu and 10% tithe.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storefrontName: str(),
    settlementCurrency: str(),
    warifuRate: dbl(),
    titheRate: dbl(),
    openedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvisioningOrder = defineObject({
  apiName: "ProvisioningOrder",
  displayName: "Provisioning Order",
  pluralDisplayName: "Provisioning Orders",
  description: "A provisioning transaction that moves goods or services between actors, settled through the internal economy with tithe and warifu applied.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderStatus: str(),
    settlementAmount: dbl(),
    titheAmount: dbl(),
    warifuAmount: dbl(),
    settledAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A Murakumo-only inference-generated social distribution artifact for promoting commons items, storefronts, or catalog discoveries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    targetAudience: str(),
    publishedAt: ts(),
    isPublished: bool(),
    engagementScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCommonsItemProvisionsOrder = defineLink({
  apiName: "commonsItemProvisionsOrder",
  one: {
    object: objCommonsItem,
    metadata: {
      apiName: "provisioningOrders",
      displayName: "provisioningOrders",
      pluralDisplayName: "provisioningOrders",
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

export const linkStorefrontHostsProvisioningOrder = defineLink({
  apiName: "storefrontHostsProvisioningOrder",
  one: {
    object: objInternalStorefront,
    metadata: {
      apiName: "provisioningOrders",
      displayName: "provisioningOrders",
      pluralDisplayName: "provisioningOrders",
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

export const linkExternalEntryMapsToCommonsItem = defineLink({
  apiName: "externalEntryMapsToCommonsItem",
  one: {
    object: objExternalCatalogEntry,
    metadata: {
      apiName: "commonsItems",
      displayName: "commonsItems",
      pluralDisplayName: "commonsItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommonsItem,
    metadata: {
      apiName: "externalCatalogEntry",
      displayName: "externalCatalogEntry",
      pluralDisplayName: "externalCatalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostPromotesCommonsItem = defineLink({
  apiName: "socialPostPromotesCommonsItem",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "commonsItems",
      displayName: "commonsItems",
      pluralDisplayName: "commonsItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommonsItem,
    metadata: {
      apiName: "socialPost",
      displayName: "socialPost",
      pluralDisplayName: "socialPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostPromotesStorefront = defineLink({
  apiName: "socialPostPromotesStorefront",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "storefronts",
      displayName: "storefronts",
      pluralDisplayName: "storefronts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInternalStorefront,
    metadata: {
      apiName: "socialPost",
      displayName: "socialPost",
      pluralDisplayName: "socialPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "okaimonoProvisioningCommonsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "okaimonoProvisioningCommonsGovernedRecords",
      displayName: "okaimonoProvisioningCommonsGovernedRecords",
      pluralDisplayName: "okaimonoProvisioningCommonsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommonsItem,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "okaimonoProvisioningCommonsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "okaimonoProvisioningCommonsDomainItems",
      displayName: "okaimonoProvisioningCommonsDomainItems",
      pluralDisplayName: "okaimonoProvisioningCommonsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommonsItem,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCommonsItem = defineCreateObjectAction({
  objectType: objCommonsItem,
  apiName: "register-commons-item",
  displayName: "Register Commons Item",
  description: "Register a new borrowable, repairable, secondhand, or surplus item into the commons-first ring (Ring 0).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    conditionGrade: reqStr(),
    availabilityStatus: reqStr(),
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
  description: "Ingest a discovered product listing from the external world catalog (Ring 2) with egress and validation digest checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    productName: reqStr(),
    listedPrice: reqDbl(),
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
  description: "Open a new internal-economy storefront (Ring 1) for SBT-to-SBT commerce with warifu and tithe configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storefrontName: reqStr(),
    settlementCurrency: reqStr(),
    warifuRate: reqDbl(),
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
  description: "Execute financial settlement of a provisioning order, applying tithe and warifu deductions.",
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
  description: "Publish a Murakumo-inferred social post to the distribution channel for commons or storefront promotion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    targetAudience: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
