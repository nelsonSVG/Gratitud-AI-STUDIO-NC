# Managed conversion funnels: requirements

Version: 0.1 proposal, 2026-12-10. Approval pending. No runtime change authorized by this document.

## Purpose and actors

Reuse one controlled conversion engine across Kit Navidad, Meditation Kit, Magia I and future offers. Preserve the existing landing identities and separate physical fulfillment from course enrollment. Increase contribution per visitor, not merely the displayed basket value.

Actors: visitor, buyer, owner, administrator, editor, instructor and reader. Existing roles remain authoritative; being able to log into the panel does not grant publishing or payment permissions.

## Functional requirements

- **REQ-001**: The administrator shall create a funnel from physical-assisted, physical-paid or digital-course templates.
  - Acceptance: a new funnel is a draft with no live route binding, no outbound messages and no real payment.
- **REQ-002**: The system shall resolve each priced offer from an approved product variant or course plan, with currency, amount, availability and business owner.
  - Acceptance: absent or unapproved amounts cannot become zero-price offers; Kit Navidad remains COP 199,900 including machine and Ancestros 250 g. Public and administrative amounts must be reconciled before transactional activation.
- **REQ-003**: The buyer shall explicitly accept or decline each optional addition.
  - Acceptance: zero preselected paid additions; declining all additions preserves the base order and shows its unchanged total.
- **REQ-004**: The engine shall distinguish additive offers from replacements.
  - Acceptance: extra coffee adds a line; replacing the included coffee charges only an approved difference and removes the replaced component. Base coffee is never charged twice.
- **REQ-005**: The operator shall view and edit a typed funnel canvas with an equivalent ordered, keyboard-operable step list.
  - Acceptance: selecting, configuring and connecting a step is possible without dragging; every edge has a named outcome.
- **REQ-006**: The publisher shall validate and explicitly publish an immutable revision.
  - Acceptance: cycles, orphan nodes, missing outcomes, unsupported capabilities, unknown prices and broken delivery configuration block publication. Draft edits never alter running sessions.
- **REQ-007**: The operator shall preview every branch in a simulation isolated from live commerce.
  - Acceptance: preview cannot create real payments, reserve live stock, enroll users, send messages or enter production metrics.
- **REQ-008**: The server shall own transitions and persist accepted items, current step, revision and action idempotency.
  - Acceptance: replaying the same action returns the same result; direct calls cannot skip required steps, accept an ineligible offer or inject a price.
- **REQ-009**: The assisted-sales flow shall persist a request before offering a WhatsApp handoff.
  - Acceptance: panel and customer share a non-secret request reference; opening WhatsApp is recorded as an attempted handoff, never as message delivery, payment or purchase.
- **REQ-010**: The payment adapter shall charge a frozen, server-calculated quote and reconcile signed provider events.
  - Acceptance: amount, currency, merchant context, reference and provider transaction are checked; duplicated or out-of-order events cannot double-charge, downgrade an approved attempt or duplicate fulfillment.
- **REQ-011**: The system shall maintain independent request, payment, fulfillment and digital-access states.
  - Acceptance: pickup is not payment; delivery is not settlement; a bank-transfer screenshot is not approval. Manual approval records actor, evidence reference and reason.
- **REQ-012**: The physical adapter shall validate availability, bundle component policy, shipping and pickup rules.
  - Acceptance: the final unit cannot be sold twice under concurrent requests; reservations expire, stock releases are idempotent, and shipping cost/unknown quotation is explicit before commitment.
- **REQ-013**: The digital adapter shall grant only the purchased entitlement after verified payment.
  - Acceptance: a paid class does not unlock the full course; pending/rejected payments reveal neither protected content nor private group invitations; refunds follow an approved revocation policy.
- **REQ-014**: The buyer shall always see confirmation or a recoverable pending/error state independently of optional offers.
  - Acceptance: declining, timing out or failing payment for an extra never invalidates an already paid base order or hides its access instructions.
- **REQ-015**: The system shall keep newsletter, promotional WhatsApp and transactional communications separate.
  - Acceptance: optional choices are unchecked, timestamped and versioned; withdrawal blocks future marketing work. Private course-group access and public community opt-in are different actions. A link does not claim automatic membership.
- **REQ-016**: The panel shall enforce capability-based permissions and record changes.
  - Acceptance: unauthorized API calls return 403 even if controls are hidden; publishing, pausing, rollback, price changes and manual payment confirmation have audit entries.
- **REQ-017**: The operator shall pause new entries or roll back to a prior approved revision without destroying orders.
  - Acceptance: new starts stop; existing payments and fulfillment remain processable. A separately labeled emergency action disables new charge creation.
- **REQ-018**: The reporting layer shall distinguish observed behavior from verified commercial outcomes.
  - Acceptance: separate requests, confirmed orders, payments, fulfilled units, refunds, paid revenue, AOV and margin; counts have named denominators, date windows and test exclusions.
- **REQ-019**: The system shall separate brand, host and merchant ownership.
  - Acceptance: a Gratitud session cannot fetch an Almas order or charge another merchant through an altered identifier; host redirects cannot carry private group links or buyer data in query strings.
- **REQ-020**: The team shall approve offer economics and evidence before activating additional offers.
  - Acceptance: each candidate records compatibility, price/cost approval, incremental shipping, contribution, available stock/capacity, proof and an owner. Competition coffee is not automatically classified as an upsell solely because it costs more.

## Nonfunctional requirements

- **NFR-001**: Test route layouts at 390, 768, 1024 and 1440 CSS pixels with zero horizontal page overflow. All actions must remain reachable at 200% zoom.
- **NFR-002**: Interactive targets at least 44 by 44 CSS pixels, visible keyboard focus and reduced-motion behavior. Canvas has a step-list alternative with identical operations.
- **NFR-003**: Twenty concurrent identical accept/confirm requests shall create one logical action and one order mutation, tested against isolated PostgreSQL.
- **NFR-004**: Every external effect shall have a durable retry key and observable status. Failure injection between database commit and provider response shall not lose the operation.
- **NFR-005**: Canvas dependencies shall be admin-only, dynamically loaded. Public landing bundles shall contain zero canvas-editor modules.
- **NFR-006**: Representative non-provider transition requests shall meet p95 below 500 ms over 100 warm requests in the authorized test environment. Publish test conditions with the results.
- **NFR-007**: Zero secrets, buyer contact details, private invitations or payment capabilities in graphs, analytics payloads or public identifiers. Define retention periods before collecting new personal data.

## Release boundaries

1. First release: Kit Navidad, persisted assisted request, one optional approved coffee bump, one optional premium offer with one lower-cost alternative on decline, and a confirmation. Keep all additions inactive until approved.
2. Next: physical online payments and reservations after operational approval and end-to-end provider tests.
3. Then: Meditation Kit after readiness confirmation; course adapter after legacy payment/enrollment reconciliation.
4. Multiple bumps are supported in the model, but start with one visible bump and at most two subsequent offer decisions. Increasing this limit requires a reviewed experiment.

## Out of scope for initial release

Arbitrary scripts or HTML in graph configuration; automatic card tokenization or one-click post-purchase charging; subscriptions; automatic WhatsApp group enrollment; generic LMS reconstruction; cross-brand mixed baskets; automated AI publishing; price optimization without human approval; migration of legacy payments without reconciliation; claims of improved conversion without measurements.

## Approval questions

- Confirm persisted WhatsApp requests as the first transactional milestone.
- Confirm which staff roles may edit, publish and manually approve payments.
- Obtain Felipe's prices, cost floors, availability and logistics using `catalog-intake.md`.
- Confirm current Magia I cohort, class plans and access rules, rather than reusing historical launch dates.
