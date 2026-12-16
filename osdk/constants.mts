export const REPO_FULL_NAME = "cloud-itonami/app-itonami-com-etzhayyim-okaimono" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-com-etzhayyim-okaimono-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.okaimonoprovisioningcommons" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiComEtzhayyimOkaimono" as const;
export const ONTOLOGY_DISPLAY_NAME = "Okaimono Provisioning Commons" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the etzhayyim commons-first product-discovery and provisioning system spanning external catalog ingestion, internal storefront operations, commons item lifecycle, and social distribution." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "okaimonoProvisioningCommonsToRepositoryAnchor",
    "fromObject": "CommonsItem",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "okaimonoProvisioningCommonsToCanonicalParent",
    "fromObject": "CommonsItem",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/okaimono-provisioning-commons-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommonsItem": "entityId",
  "ExternalCatalogEntry": "entityId",
  "InternalStorefront": "entityId",
  "ProvisioningOrder": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-commons-item": {
    "objectType": "CommonsItem",
    "primaryKey": "entityId"
  },
  "ingest-external-catalog-entry": {
    "objectType": "ExternalCatalogEntry",
    "primaryKey": "entityId"
  },
  "open-internal-storefront": {
    "objectType": "InternalStorefront",
    "primaryKey": "entityId"
  },
  "settle-provisioning-order": {
    "objectType": "ProvisioningOrder",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
