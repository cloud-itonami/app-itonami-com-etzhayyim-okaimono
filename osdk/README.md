<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-com-etzhayyim-okaimono — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-com-etzhayyim-okaimono-v1`
- **Display Name**: Okaimono Provisioning Commons
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `okaimonoProvisioningCommonsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `okaimonoProvisioningCommonsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `CommonsItem` (PK: `entityId`) — A borrowable, repairable, secondhand, or surplus item in the commons-first ring (Ring 0) — the best purchase is no purchase.
- `ExternalCatalogEntry` (PK: `entityId`) — A discovered product listing from the external world catalog (Ring 2) — discovery and compare only, with self-checkout handoff at Ring 0.
- `InternalStorefront` (PK: `entityId`) — A shippable storefront within the internal economy (Ring 1) — SBT-to-SBT over etzhayyim's own producing actors, settled in USDC with warifu and 10% tithe.
- `ProvisioningOrder` (PK: `entityId`) — A provisioning transaction that moves goods or services between actors, settled through the internal economy with tithe and warifu applied.
- `SocialPost` (PK: `entityId`) — A Murakumo-only inference-generated social distribution artifact for promoting commons items, storefronts, or catalog discoveries.
