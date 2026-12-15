export const REPO_FULL_NAME = "cloud-itonami/app-itonami-com-etzhayyim-okaimono" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-com-etzhayyim-okaimono-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.okaimonoprocurement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiComEtzhayyimOkaimono" as const;
export const ONTOLOGY_DISPLAY_NAME = "Okaimono Procurement Ontology" as const;
export const ONTOLOGY_SUMMARY = "Three-ring product-discovery and provisioning ontology for etzhayyim's commons-first shopping platform, spanning commons items, internal economy storefronts, and external world catalogs." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/okaimono-procurement-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommonsItem": "entityId",
  "InternalStorefront": "entityId",
  "ExternalCatalogEntry": "entityId",
  "ProvisioningOrder": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-commons-item": {
    "objectType": "CommonsItem",
    "primaryKey": "entityId"
  },
  "open-internal-storefront": {
    "objectType": "InternalStorefront",
    "primaryKey": "entityId"
  },
  "ingest-external-catalog-entry": {
    "objectType": "ExternalCatalogEntry",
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
