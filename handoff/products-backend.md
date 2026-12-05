# Generic products backend

Date: 2026-12-04. Local implementation only. Migration not executed and no deployment performed.

## Confirmed code changes

- `db/unified/021_products.sql` adds `gratitud.products`, `product_variants` and `product_labels`.
- Existing coffee ids and exact slugs are retained. One default variant is migrated per coffee.
- All original coffee columns are retained in an internal `legacy_coffee` JSON snapshot. Known coffee metadata is also available in `coffee_metadata`.
- Label JSON is copied without filtering or rewriting in the migration. Existing coffee tables, labels, media and inventory references stay intact.
- Product slugs are unique and immutable. States are `draft`, `published`, `archived`. Types are `coffee`, `kit`, `accessory`, `other`.
- Prices are nullable integer cents, stock is nullable nonnegative integer units.
- Repository writes, child updates and audit entries share one transaction. Product updates lock the parent row; variant ids must belong to that product.
- No deletion endpoint exists. Archive with PATCH and `status: "archived"`.

## API contract

- `GET /api/admin/products`: `{products: Product[]}`.
- `POST /api/admin/products`: `{product: Product}`, status 201.
- `GET /api/admin/products/[id]`: `{product: Product}`.
- `PATCH /api/admin/products/[id]`: `{product: Product}`.
- All endpoints require an active database-backed session. Owner, admin, editor, docente and viewer may read. Only owner/admin may mutate.
- Cross-origin browser mutations are rejected. Errors never contain database errors or private connection details. Responses use `Cache-Control: no-store`.

Product fields: `id`, `slug`, `name`, `type`, `description`, `status`, `sort_order`, `coffee_metadata`, `variants`, `label`.

Variant fields: `id`, `name`, `sku`, `price_cents`, `stock_units`, `status`.

POST requires `slug`, `name`, `type`. Description defaults to an empty string; status defaults to draft and sort order to zero.

PATCH accepts partial top-level fields but never `slug`. Omitted variants remain unchanged. Supplied variant entries require a name and represent full editable variant values. Entries with ids update existing variants; entries without ids create variants. Variants default to draft, including when the parent is published. Send variant status explicitly when publishing.

Labels use `{label: {template_style, config}}`. JSON object patches merge recursively, retaining omitted settings. Arrays and scalar values replace the corresponding setting. Config is capped at 100,000 serialized characters and nesting depth 20.

Coffee metadata keys: `variety`, `process`, `edition`, `presentation`, `tasting_notes`, `region`, `country`, `inventory_status`, `recommended_bag`, `template_style`.

Unknown top-level fields and private metadata keys are rejected. Internal legacy snapshots are never selected for responses. Legacy label JSON remains intact in storage; known private keys are removed recursively from API serialization.

## Compatibility exports

- Server repository: `lib/products.ts`, exports `Product`, alias `ProductRecord`, `productsRepository()`, `listPublishedProducts()` and `listPublishedCoffees()`.
- Pure client-safe adapter: `productToCoffee` from `lib/product-adapters.ts`. Also reexported by the server repository.
- Published reads select only published products and variants. They do not query or return label configuration. No public consumer or route was connected in this backend task.
- The legacy CoffeeProduct id remains its slug, not the new database UUID. Zero prices and unknown inventory are preserved.

## Verification and pending work

Validation, API access/envelopes and repository transaction behavior are covered by local Node tests with simulated storage. No credentials or environment files were read.

Session verification: 18 focused tests passed; the integrated suite passed 154 tests during this session. Final TypeScript check (`tsc --noEmit --incremental false`) and ESLint for the new backend files passed. Concurrent UI work is owned by the coordinating session.

No PostgreSQL execution was authorized. Migration syntax, actual backfill, uniqueness and concurrency still need verification against an authorized database. The kit seed, generic photos and public label delivery are deferred. No UI, sidebar or store changes belong to this task.

## Ordered media extension

Local extension: `db/unified/022_product_media.sql`, `lib/product-media.ts`, `lib/product-media.test.ts` and `/api/admin/products/[id]/media/route.ts`. Migration not executed.

- `gratitud.product_media` links products to existing `shared.media_assets`. Both foreign keys restrict deletion. Positions are unique per product and constrained to 0 through 19.
- GET and PUT return `{media: [{id, url, alt, mime_type, bytes, width, height, sort_order}]}`. No internal media uploader or storage-path fields are returned.
- PUT accepts exactly `{media_ids: uuid[]}`, max 20 unique ids. Input order defines the gallery order. Empty array clears all links.
- Existing media ids are validated and locked before links are replaced. A product lock serializes gallery replacements. Link replacement and before/after audit share one transaction.
- Known session roles may read; only owner/admin may PUT. Invalid input, cross-origin writes and private infrastructure errors receive fixed responses.
- Server exports: `listProductMedia(productId)` and `setProductMedia(productId, mediaIds, actor)`.
- No UI, existing product repository or existing product validation files were changed for this extension.

Activation blocker discovered: the existing media DELETE route removes the Blob before deleting its SQL row. Before applying 022, protect that flow so referenced media cannot lose its underlying Blob while its restrictive SQL deletion fails. This existing route was left unchanged for the coordinating session.

Unrelated concurrent untracked image `public/assets/gratitud/ilustraciones/buddha_blanco_transparente.png` was observed and preserved without modification.
