# Offer approval and catalog intake

Status: working template, 2026-12-10. No inferred prices or margins.

## Required catalog fields

For each coffee presentation, accessory, bundle or digital plan, collect:

| Field | Reason |
| --- | --- |
| Stable product and variant identifier | Link offers to catalog, not handwritten names |
| Public name, category, grams/units, grind options | Describe exactly what the buyer receives |
| Approved selling price in COP; tax treatment | Calculate and disclose the actual charge |
| Internal unit cost and minimum approved contribution | Evaluate discounts without exposing costs publicly |
| Available quantity/capacity; replenishment date | Prevent offers that cannot be fulfilled |
| Additional packaging, weight and shipping impact | Avoid an apparently profitable addition losing money |
| Machine/preparation compatibility and flavor profile | Recommend a useful coffee, not just the most expensive |
| Approved photo, description and evidence | Support the offer without invented quality claims |
| Refund/warranty terms and responsible party | Define after-sale obligations |
| Business approver and approval date | Separate draft data from authorized offers |

Internal costs belong in restricted administrative data, never in public catalog responses or advertising payloads.

## Kit Navidad specifics

Confirmed base offer: COP 199,900 for one portable espresso machine and Ancestros 250 g. The pictured cup is not included.

Felipe must confirm:

- Extra Ancestros 250 g and other coffee presentation prices.
- Whether another coffee replaces the included bag or is an additional bag.
- Exact approved upgrade difference when replacing Ancestros.
- Machine model, supported grind/preparation, warranty and responsible party.
- Actual stock and whether the kit is preassembled or assembled from components.
- Shipping coverage, carrier, delivery estimates, December dispatch cutoff and price by location.
- Whether only freight is paid on receipt or the entire merchandise order can be collected on delivery. These are different commitments.
- Approved payment methods and who verifies transfers.

Current copy contains conflicting claims about these payment and delivery conditions. Do not use published copy as proof of carrier coverage or collection capability.

## Meditation Kit specifics

Confirm the seven physical components, readiness to sell, real price, stock ownership of selected coffee, preparation variants and substitution policy. A published CTA is not proof the product is operational.

## Magia I specifics

Confirm active cohort, dates/time zone, session capacity, full course versus individual class versus installment coverage, recordings/material rights, refund rules and private group access.

An installment is part of a payment schedule, not a downsell. A cheaper class is a downsell only if it is independently available and clearly states what access is excluded. Do not invent a workbook, recording, certificate or consultation as an existing paid offer.

## Candidate scorecard

Record each dimension as approved, rejected or awaiting evidence:

1. Same buyer intent and real complementary benefit.
2. Preparation or curriculum compatibility.
3. Incremental contribution after costs and freight.
4. Availability and operational complexity.
5. One-sentence explanation of the added value.
6. No duplication of included products.

Cost alone does not determine the role. A lower-priced bag can be a useful bump; a higher-priced competition coffee can be a cross-sell rather than an upgrade. A quantity bundle may be an upsell if its value and economics are clear.

## Economics and decision metric

Use approved amounts in one consistent unit:

```text
net merchandise revenue = merchandise charged - discounts - refunds - included taxes
order contribution = net merchandise revenue
  + shipping collected
  - product costs - packaging - actual freight - payment costs
  - expected variable return/support costs

paid AOV = captured merchandise revenue / paid orders
contribution per eligible visitor = realized contribution / eligible unique visitors
bump acceptance = accepted bump decisions / eligible bump exposures
upsell acceptance = accepted upsell decisions / eligible upsell exposures
downsell recovery = accepted downsells / eligible downsell exposures
```

Report refunds, unsuccessful delivery and unpaid COD separately. Do not count a second payment for an extra as a second acquired customer or silently inflate order counts. If visitor measurement is unavailable or not authorized, report the missing denominator instead of estimating a conversion rate.

## Message to request information

```text
Felipe, para preparar las ofertas adicionales de los kits necesito el catálogo actualizado: nombre de cada café, presentación, precio de venta, disponibilidad y cuáles recomiendas para la máquina portátil.

También necesito el costo interno o el margen mínimo que debemos respetar, incluido empaque y envío adicional. Ese dato no se publica.

Para Navidad, confirma cuánto cuesta agregar otra bolsa y cuánto cuesta cambiar Ancestros por otro café. Son dos opciones distintas.

Confirma además garantía de la máquina, cobertura, fecha límite de despacho y si al recibir se paga solo el envío o también el kit.

Para Meditation Kit y Magia I, dime qué productos y planes están listos para vender hoy.
```
