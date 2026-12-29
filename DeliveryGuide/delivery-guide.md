# ABC Med B2B Commerce Delivery Guide

- Version: 0.1 · Snapshot: 2026-12-27
- ABC Med — fictional illustrative example · Release: unverified
- Counts: 14 stages, 86 capabilities, 88 stories, 281 acceptance criteria, 192 sources, 16 KPIs, 5 dashboards
- Fictional illustrative example — synthetic data; not a real company, not approved requirements, not org-verified.

## Stages

### STG-ACCESS — Buyer access
An account is enabled as a buyer, placed in a buyer group and given entitlements that determine the store, products and prices it can see. Buyer administrators manage users and approval access.

### STG-CATALOG — Store & catalog
The supplier's B2B store presents a catalog of categories and products. Catalogs, categories, product data and purchase quantity rules determine what buyers can browse and how products may be ordered.

### STG-PRICING — Pricing
Contract prices come from price books assigned to the store or buyer group, with optional schedules and volume tiers. Entitlements and market setup determine the effective price for the buyer context.

### STG-PROMOTIONS — Promotions & coupons
Optional promotions and coupon codes can reduce eligible prices when buyer, product and threshold conditions are met. Discounts may carry from cart to order and fulfillment.

### STG-QUOTES — Quotes
An optional negotiated quote can precede an order for a large or standing purchase. A quote may contain product lines, pricing, documents and approval or negotiation state before conversion.

### STG-CART — Cart & checkout
A signed-in buyer prepares a cart, selects delivery, reviews calculated tax, shipping and totals, and submits checkout. Order confirmation and fulfillment follow separately.

### STG-ORDERCAPTURE — Order capture
Checkout creates the original order; Order Management maintains an order summary and product summaries representing the current state after later changes.

### STG-FULFILLMENT — Fulfillment & shipping
Fulfillment orders assign work to locations and contain product lines; shipments and shipment items describe goods sent to the buyer, potentially split across carriers or deliveries.

### STG-TAX — Tax
Tax is estimated in the cart, recorded on order and fulfillment lines, and reduced on returns. Credit memo and invoice lines may also carry tax.

### STG-RETURNS — Cancel or return
Before shipment, quantities may be canceled; after delivery, buyers may return products. Returns create return orders and may lead to change orders or summary changes.

### STG-INVOICES — Invoices & credits
Invoices record amounts owed for orders; credit memos record credits such as returns. Payment application and settlement may be handled by finance or external systems.

### STG-PAYMENTS — Payments & refunds
Payment methods are configured for checkout; payments may be authorized, captured and later refunded. Offline or invoiced terms may skip authorization.

### STG-SERVICE — Service & warranty
Post-order cases can record issues such as damaged products; assets, warranties and service entitlements describe coverage and support eligibility.

### STG-OPERATIONS — Operations & audit
Background jobs, events, logs and integrations record operational activity, exceptions and system changes. These are supporting records, not business transactions.

## Journeys

### JRN-01 — Store setup
An administrator enables the buyer account, links the buyer group to the store, publishes the catalog and sets prices, promotions, shipping, tax and payment, leaving the store ready for a buyer to order.
- Type: regular
- Demo scenario: A commerce administrator enables a hospital account as a buyer and a contact as a customer user, associates the account buyer group with the store, assigns products to catalog categories, sets price books and a contract price, and configures a promotion, shipping profile, tax and payment method for checkout.

- Step 1: Buyer access · Enable a business or person account as a buyer account (US-004) · US-004-AC-01 · Actor Admin · Handoff buyer account
- Step 2: Buyer access · Enable a business or person account as a buyer account (US-004) · US-004-AC-03 · Actor Admin · Handoff buyer user
- Step 3: Buyer access · Associate a buyer group with a store and assign accounts (US-005) · US-005-AC-01 · Actor Admin · Handoff buyer group membership
- Step 4: Buyer access · Associate a buyer group with a store and assign accounts (US-005) · US-005-AC-02 · Actor Admin · Handoff store to buyer group link
- Step 5: Store & catalog · Organize products in catalogs and assign them to the store (US-013) · US-013-AC-01 · Actor Admin · Handoff catalog on store
- Step 6: Store & catalog · Organize products in catalogs and assign them to the store (US-013) · US-013-AC-02 · Actor Admin · Handoff categorized products
- Step 7: Pricing · Assign price books and determine buyer prices (US-018) · US-018-AC-01 · Actor Admin · Handoff price books
- Step 8: Pricing · Apply tiered price adjustments (US-019) · US-019-AC-01 · Actor Buyer · Handoff tier adjustment
- Step 9: Pricing · Apply contract based buyer pricing (US-020) · US-020-AC-01 · Actor Buyer · Handoff contract price
- Step 10: Promotions & coupons · Create promotions and apply eligible cart discounts (US-021) · US-021-AC-01 · Actor Admin · Handoff promotion
- Step 11: Cart & checkout · Configure shipping profiles, rates and split shipment (US-029) · US-029-AC-01 · Actor Admin · Handoff shipping profile
- Step 12: Tax · Calculate estimated tax in cart and checkout (US-036) · US-036-AC-01 · Actor Buyer · Handoff tax calculation
- Step 13: Payments & refunds · Configure payment gateways and methods at checkout (US-042) · US-042-AC-01 · Actor Admin · Handoff payment gateway

### JRN-02 — Buy to pay
A signed in buyer finds a product, builds a cart with a coupon, submits checkout, and the order is fulfilled, shipped, invoiced and paid; the buyer then reviews and reorders.
- Type: regular
- Demo scenario: A signed-in hospital buyer browses and searches permitted products, views product details and a resolved price, selects a permitted quantity, reviews the cart with a coupon and eligible promotion, chooses shipping, sees tax, submits a purchase-order checkout and sees the order summary, shipment and invoice; the buyer later reviews order history and reorders.

- Step 1: Buyer access · Sign in and recover store access (US-011) · US-011-AC-01 · Actor Buyer · Handoff buyer session
- Step 2: Store & catalog · Browse and search the product assortment (US-014) · US-014-AC-01 · Actor Buyer · Handoff category product list
- Step 3: Store & catalog · View product details and select a variation (US-015) · US-015-AC-01 · Actor Buyer · Handoff product detail
- Step 4: Pricing · Assign price books and determine buyer prices (US-018) · US-018-AC-02 · Actor Buyer · Handoff resolved buyer price
- Step 5: Cart & checkout · Choose a permitted product quantity (US-001) · US-001-AC-01 · Actor Buyer · Handoff valid quantity
- Step 6: Cart & checkout · Review, update and remove cart lines (US-002) · US-002-AC-01 · Actor Buyer · Handoff cart
- Step 7: Promotions & coupons · Apply a coupon code in the cart (US-022) · US-022-AC-01 · Actor Buyer · Handoff coupon adjustment
- Step 8: Promotions & coupons · Create promotions and apply eligible cart discounts (US-021) · US-021-AC-02 · Actor Buyer · Handoff promotion discount
- Step 9: Cart & checkout · Choose shipping address and delivery method at checkout (US-053) · US-053-AC-01 · Actor Buyer · Handoff delivery address and method
- Step 10: Tax · Calculate estimated tax in cart and checkout (US-036) · US-036-AC-02 · Actor Buyer · Handoff cart tax
- Step 11: Payments & refunds · Configure payment gateways and methods at checkout (US-042) · US-042-AC-02 · Actor Buyer · Handoff payment method choice
- Step 12: Cart & checkout · Submit a purchase order checkout (US-003) · US-003-AC-01 · Actor Buyer · Handoff order number
- Step 13: Order capture · Maintain order summaries after checkout (US-030) · US-030-AC-01 · Actor Admin · Handoff order summary id
- Step 14: Tax · Record tax on orders, fulfillment and returns (US-037) · US-037-AC-01 · Actor Finance · Handoff order line tax
- Step 15: Fulfillment & shipping · Route ordered products to inventory and create fulfillment work (US-034) · US-034-AC-01 · Actor Inventory · Handoff fulfillment order id
- Step 16: Fulfillment & shipping · Create shipments and present shipment status (US-035) · US-035-AC-01 · Actor Inventory · Handoff shipment id
- Step 17: Fulfillment & shipping · Create shipments and present shipment status (US-035) · US-035-AC-02 · Actor Buyer · Handoff shipment status
- Step 18: Invoices & credits · Generate invoices from fulfillment orders (US-040) · US-040-AC-01 · Actor Finance · Handoff invoice id
- Step 19: Payments & refunds · Accept payments and ensure funds and refunds (US-043) · US-043-AC-04 · Actor Finance · Handoff funds applied
- Step 20: Order capture · Review order history and reorder items (US-031) · US-031-AC-02 · Actor Buyer · Handoff order detail view
- Step 21: Order capture · Review order history and reorder items (US-031) · US-031-AC-04 · Actor Buyer · Handoff reorder cart

### JRN-03 — Quote to order
A buyer requests a quote from the cart, reviews it once approved, accepts it into the cart at the approved prices and checks out.
- Type: regular
- Demo scenario: A buyer requests a quote from the cart, the seller reviews and approves the quote, and the buyer reviews the quote details, requests renegotiation or accepts the approved quote into the cart at approved prices before submitting a purchase-order checkout and creating an order summary.

- Step 1: Quotes · Request a quote for products and quantities (US-023) · US-023-AC-02 · Actor Buyer · Handoff quote id
- Step 2: Quotes · Seller reviews and approves a buyer quote (US-055) · US-055-AC-01 · Actor Admin · Handoff approved quote
- Step 3: Quotes · Review quote details, line items and notes (US-024) · US-024-AC-02 · Actor Buyer · Handoff quote detail
- Step 4: Quotes · Accept, renegotiate or decline an approved quote (US-025) · US-025-AC-01 · Actor Buyer · Handoff cart at approved prices
- Step 5: Cart & checkout · Submit a purchase order checkout (US-003) · US-003-AC-01 · Actor Buyer · Handoff order number
- Step 6: Order capture · Maintain order summaries after checkout (US-030) · US-030-AC-01 · Actor Admin · Handoff order summary id

### JRN-04 — Cancel, return and refund
Service cancels an unshipped item, then returns a delivered item; finance issues the credit memo and refund. Separate eligible items exercise an uneven exchange and a reship.
- Type: regular
- Demo scenario: A buyer cancels an eligible item before shipment and later starts a return for a delivered item; service creates and closes a return order, a credit memo is generated and a refund request is sent to the payment provider, and service can process an exchange or reshipment for eligible items.

- Step 1: Cancel or return · Cancel eligible order items before shipment (US-038) · US-038-AC-01 · Actor Service · Handoff change order
- Step 2: Tax · Record tax on orders, fulfillment and returns (US-037) · US-037-AC-04 · Actor Finance · Handoff tax reversal
- Step 3: Cancel or return · Buyer starts a return from order history (US-056) · US-056-AC-01 · Actor Buyer · Handoff return request
- Step 4: Cancel or return · Create and manage return orders for delivered products (US-039) · US-039-AC-01 · Actor Service · Handoff return order id
- Step 5: Cancel or return · Create and manage return orders for delivered products (US-039) · US-039-AC-04 · Actor Service · Handoff closed return
- Step 6: Invoices & credits · Issue credit memos for managed returns and view credit details (US-041) · US-041-AC-01 · Actor Finance · Handoff credit memo id
- Step 7: Invoices & credits · Issue credit memos for managed returns and view credit details (US-041) · US-041-AC-02 · Actor Finance · Handoff credit memo detail
- Step 8: Payments & refunds · Accept payments and ensure funds and refunds (US-043) · US-043-AC-05 · Actor Finance · Handoff refund request
- Step 9: Cancel or return · Exchange an order item before or after fulfillment (US-049) · US-049-AC-02 · Actor Service · Handoff exchange return order
- Step 10: Cancel or return · Reship missing or lost order items (US-050) · US-050-AC-01 · Actor Service · Handoff reship fulfillment order

### JRN-05 — Service
Service logs a case for a buyer issue, checks warranty coverage, applies a goodwill discount, places an assisted order with a payment link and closes the case.
- Type: regular
- Demo scenario: A buyer opens a post-order case for a damaged product; service links it to the buyer account and contact, checks asset warranty and support coverage, applies a post-order discount through change orders, places an order on behalf of the buyer with a payment link, and closes the solved case with a contact notification.

- Step 1: Service & warranty · Create a case for a buyer issue after an order (US-045) · US-045-AC-01 · Actor Service · Handoff case id
- Step 2: Service & warranty · Determine support coverage from assets, warranties and entitlements (US-046) · US-046-AC-01 · Actor Service · Handoff asset warranty
- Step 3: Service & warranty · Determine support coverage from assets, warranties and entitlements (US-046) · US-046-AC-02 · Actor Service · Handoff coverage
- Step 4: Service & warranty · Apply a discount to an order item after the order is placed (US-051) · US-051-AC-01 · Actor Service · Handoff item discount
- Step 5: Service & warranty · Apply a discount to an order item after the order is placed (US-051) · US-051-AC-02 · Actor Service · Handoff change order
- Step 6: Service & warranty · Place an assisted order and generate a payment link (US-052) · US-052-AC-01 · Actor Service · Handoff assisted order
- Step 7: Service & warranty · Place an assisted order and generate a payment link (US-052) · US-052-AC-02 · Actor Service · Handoff payment link
- Step 8: Service & warranty · Create a case for a buyer issue after an order (US-045) · US-045-AC-03 · Actor Service · Handoff closed case

### JRN-06 — Guest to registered buyer
A visitor browses and places an order as a guest, then registers, signs in with the guest cart kept, maintains profile and saved addresses, and requests a password reset.
- Type: regular

- Step 1: Buyer access · Shop and check out as a guest (US-010) · US-010-AC-01 · Actor Buyer · Handoff guest session
- Step 2: Buyer access · Shop and check out as a guest (US-010) · US-010-AC-04 · Actor Buyer · Handoff guest order confirmation
- Step 3: Buyer access · Register as a buyer from the storefront (US-009) · US-009-AC-01 · Actor Buyer · Handoff new buyer account
- Step 4: Buyer access · Sign in and recover store access (US-011) · US-011-AC-01 · Actor Buyer · Handoff buyer session
- Step 5: Buyer access · Shop and check out as a guest (US-010) · US-010-AC-02 · Actor Buyer · Handoff cart kept after sign in
- Step 6: Buyer access · View profile details and change password (US-006) · US-006-AC-01 · Actor Buyer · Handoff profile
- Step 7: Buyer access · View profile details and change password (US-006) · US-006-AC-02 · Actor Buyer · Handoff new password
- Step 8: Buyer access · Add and edit saved billing and shipping addresses (US-007) · US-007-AC-01 · Actor Buyer · Handoff saved address
- Step 9: Buyer access · Add and edit saved billing and shipping addresses (US-007) · US-007-AC-02 · Actor Buyer · Handoff edited address
- Step 10: Buyer access · Remove a saved address (US-008) · US-008-AC-01 · Actor Buyer · Handoff address removed
- Step 11: Buyer access · Sign in and recover store access (US-011) · US-011-AC-02 · Actor Buyer · Handoff reset request

### JRN-07 — Faster repeat ordering
A buyer saves favorites, adds products in bulk, saves and shares carts and templates, and checks out from a template.
- Type: regular
- Demo scenario: A buyer saves products to a wishlist, adds products from a bundle, set or Quick Order, saves and shares a cart, saves a cart as an order template and adds the template back to the cart before submitting a purchase-order checkout.

- Step 1: Store & catalog · Save products to a wishlist and manage lists (US-017) · US-017-AC-01 · Actor Buyer · Handoff wishlist item
- Step 2: Store & catalog · View a product bundle, set or configurable product (US-016) · US-016-AC-01 · Actor Buyer · Handoff bundle shown
- Step 3: Store & catalog · View a product bundle, set or configurable product (US-016) · US-016-AC-02 · Actor Buyer · Handoff set items in cart
- Step 4: Cart & checkout · Add multiple products with Quick Order (US-027) · US-027-AC-01 · Actor Buyer · Handoff quick order lines
- Step 5: Cart & checkout · Create and share saved carts (US-026) · US-026-AC-01 · Actor Buyer · Handoff saved cart
- Step 6: Cart & checkout · Create and share saved carts (US-026) · US-026-AC-02 · Actor Buyer · Handoff shared cart
- Step 7: Cart & checkout · Save and reuse order templates (US-028) · US-028-AC-01 · Actor Buyer · Handoff order template
- Step 8: Cart & checkout · Save and reuse order templates (US-028) · US-028-AC-02 · Actor Buyer · Handoff template items in cart
- Step 9: Cart & checkout · Submit a purchase order checkout (US-003) · US-003-AC-01 · Actor Buyer · Handoff order number

### JRN-08 — Buy for a managed account
A buyer manager switches to an external managed account, orders for it and sees the order in that account's history.
- Type: regular
- Demo scenario: A buyer manager switches the store context to an external managed account, places an order for that account, and sees the order in that managed account order history.

- Step 1: Buyer access · Switch to an external managed account and act on its behalf (US-012) · US-012-AC-01 · Actor Buyer · Handoff order for managed account
- Step 2: Order capture · Review order history and reorder items (US-031) · US-031-AC-05 · Actor Buyer · Handoff order in history

### JRN-09 — Subscription lifecycle
A buyer reviews subscription products and terms, sees the amendment history and cancels an active subscription.
- Type: regular

- Step 1: Order capture · View and manage subscription products and terms (US-033) · US-033-AC-01 · Actor Buyer · Handoff subscription terms
- Step 2: Order capture · View and manage subscription products and terms (US-033) · US-033-AC-02 · Actor Buyer · Handoff amendment history
- Step 3: Order capture · View and manage subscription products and terms (US-033) · US-033-AC-04 · Actor Buyer · Handoff cancelled subscription

### JRN-10 — Order exceptions and audit
An administrator handles a pending or failed payment, records and retriggers a failed order operation, releases reservations and audits the changes.
- Type: regular
- Demo scenario: A buyer checkout payment is polled while pending and a gateway error is recorded; operations records and retriggers a failed order placement process exception, releases reserved items, and audits the change event, order status change and change order in logs.

- Step 1: Payments & refunds · Handle pending and failed payments (US-044) · US-044-AC-01 · Actor Admin · Handoff payment status
- Step 2: Payments & refunds · Handle pending and failed payments (US-044) · US-044-AC-02 · Actor Admin · Handoff payment failure record
- Step 3: Operations & audit · Track order operations that run in the background and record process exceptions (US-047) · US-047-AC-01 · Actor Admin · Handoff process exception
- Step 4: Operations & audit · Track order operations that run in the background and record process exceptions (US-047) · US-047-AC-03 · Actor Admin · Handoff released reservations
- Step 5: Operations & audit · Track order operations that run in the background and record process exceptions (US-047) · US-047-AC-02 · Actor Admin · Handoff retriggered placement
- Step 6: Operations & audit · Audit order and setup changes with events and logs (US-048) · US-048-AC-01 · Actor Admin · Handoff change event
- Step 7: Operations & audit · Audit order and setup changes with events and logs (US-048) · US-048-AC-02 · Actor Admin · Handoff status change event
- Step 8: Operations & audit · Audit order and setup changes with events and logs (US-048) · US-048-AC-04 · Actor Admin · Handoff change order

### JRN-11 — Buy with card
A signed-in buyer builds a cart, chooses a shipping address and delivery method, pays by card at checkout and receives an order summary.
- Type: regular
- Demo scenario: A signed-in buyer reviews cart lines, chooses a shipping address and delivery method, selects card payment and pays by card at checkout; the card payment is accepted and an order summary is created.

- Step 1: Buyer access · Sign in and recover store access (US-011) · US-011-AC-01 · Actor Buyer · Handoff buyer session
- Step 2: Cart & checkout · Review, update and remove cart lines (US-002) · US-002-AC-01 · Actor Buyer · Handoff cart
- Step 3: Cart & checkout · Choose shipping address and delivery method at checkout (US-053) · US-053-AC-01 · Actor Buyer · Handoff delivery address and method
- Step 4: Payments & refunds · Pay by card at checkout (US-054) · US-054-AC-02 · Actor Buyer · Handoff card payment option
- Step 5: Payments & refunds · Pay by card at checkout (US-054) · US-054-AC-01 · Actor Buyer · Handoff card payment
- Step 6: Order capture · Maintain order summaries after checkout (US-030) · US-030-AC-01 · Actor Admin · Handoff order summary id

### JRN-12 — Monitor commerce performance
An administrator installs and reviews the standard Commerce Analytics dashboards, sets up Data 360 and installs Intelligence Analytics dashboards, then uses the Data 360 powered dashboards to monitor store performance; finance reviews the payments and finance dashboards.
- Type: regular
- Demo scenario: An administrator installs Commerce Analytics dashboards, opens Business Overview and uses Report Viewer, reviews Commerce Orders, Promotions, Payments and Finance dashboards, sets up Data 360 and installs Intelligence Analytics, then views Advanced Insights Overview, Shopper, Inventory, Product and Search Intelligence dashboards.

- Step 1: Operations & audit · Install Commerce Analytics dashboards and reports (US-058) · US-058-AC-01 · Actor Admin · Handoff installed Commerce Analytics dashboards
- Step 2: Operations & audit · Review business, order and promotion dashboards (US-059) · US-059-AC-01 · Actor Admin · Handoff orders dashboard review
- Step 3: Operations & audit · Review revenue, payments and finance dashboards (US-060) · US-060-AC-01 · Actor Finance · Handoff finance dashboard review
- Step 4: Operations & audit · Set up Data 360 for B2B Commerce and install Intelligence Analytics (US-061) · US-061-AC-04 · Actor Admin · Handoff installed Intelligence Analytics dashboards
- Step 5: Operations & audit · View Advanced Insights Overview and Shopper Intelligence dashboards (US-062) · US-062-AC-01 · Actor Admin · Handoff advanced insights review
- Step 6: Operations & audit · View Inventory, Product and Search Intelligence dashboards (US-063) · US-063-AC-01 · Actor Admin · Handoff intelligence dashboard review

### JRN-13 — Find a product with the store agent
A buyer asks the Guided Shopping Agent in the messaging channel to find a product and view product details, while a commerce administrator enables Commerce Einstein and adds product recommendations to store pages.
- Type: ai
- Trigger: buyer asks the agent
- Prediction source: none
- Threshold owner: none
- Human check: buyer chooses the product
- Fallback: GAP: SRC-150 to SRC-152 do not describe a fallback when the agent cannot find a product
- Feedback measure: GAP: no existing KPI measures product discovery in a guided shopping agent conversation
- Demo scenario: A fictional hospital buyer at ABC Med asks the Guided Shopping Agent in the store messaging channel for a product and opens the returned product detail; the store page shows a Product Recommendations carousel from the configured source.

- Step 1: Store & catalog · Discover products with the Guided Shopping Agent (US-064) · US-064-AC-01 · Actor Buyer · Handoff product information
- Step 2: Store & catalog · Enable Commerce Einstein and show product recommendations (US-065) · US-065-AC-02 · Actor Admin · Handoff product recommendations

### JRN-14 — Reorder with the store agent
A buyer asks the Guided Shopping Agent to reorder a previous order, reviews the returned cart and checks out through standard checkout.
- Type: ai
- Trigger: buyer asks the agent to reorder a previous order
- Prediction source: none
- Threshold owner: none
- Human check: buyer reviews the returned cart and checks out
- Fallback: US-066-AC-03 case: a product that is not a simple product is not added to the cart
- Feedback measure: KPI-001
- Demo scenario: A fictional hospital buyer at ABC Med asks the Guided Shopping Agent to reorder a previous order, reviews the returned cart and checks out; a product that is not a simple product is not added to the cart.

- Step 1: Cart & checkout · Reorder a past order with the Guided Shopping Agent (US-066) · US-066-AC-01 · Actor Buyer · Handoff reordered cart

### JRN-15 — Check an order with the store agent
A buyer asks the Guided Shopping Agent for an existing order's status and opens the returned order URL.
- Type: ai
- Trigger: buyer asks the agent for the status of an existing order
- Prediction source: none
- Threshold owner: none
- Human check: buyer opens the order page
- Fallback: GAP: SRC-150 to SRC-152 do not describe a fallback when the agent cannot look up an order
- Feedback measure: KPI-011
- Demo scenario: A fictional hospital buyer at ABC Med asks the Guided Shopping Agent for the status of an existing order, receives the order status and opens the returned order URL.

- Step 1: Order capture · Look up order status with the Guided Shopping Agent (US-067) · US-067-AC-01 · Actor Buyer · Handoff order status and order URL

### JRN-16 — Report an order problem with the store agent
A buyer reports an order problem to the Guided Shopping Agent, confirms the proposed action and the agent creates a case linked to the buyer and order.
- Type: ai
- Trigger: buyer reports an order problem to the agent
- Prediction source: none
- Threshold owner: none
- Human check: buyer confirms before the case is created
- Fallback: GAP: buyer response after case creation pending DEC-020
- Feedback measure: KPI-012
- Demo scenario: A fictional clinic buyer at ABC Med reports a damaged product to the agent, confirms the proposed action, and the agent creates a case linked to the buyer and order.

- Step 1: Service & warranty · Report an order problem through a confirmed agent action (US-068) · US-068-AC-03 · Actor Buyer · Handoff order linked case

### JRN-17 — Review account health
An account rep reviews account health from Data 360 unified accounts, a reorder cadence calculated insight and an account brief, and accepts, edits or declines suggested account field updates.
- Type: ai
- Trigger: rep requests an account brief for the account
- Prediction source: none
- Threshold owner: none
- Human check: rep accepts, edits or declines suggested field updates
- Fallback: GAP: cited sources do not describe a fallback when account health data is unavailable
- Feedback measure: GAP: no existing KPI measures account health review
- Demo scenario: At ABC Med, an account rep reviews an account brief built from unified Data 360 account data and a reorder cadence calculated insight, then accepts, edits or declines a suggested account field update in the Account Intelligence view.

- Step 1: Operations & audit · Ingest ERP and store data and unify accounts in Data 360 (US-069) · US-069-AC-03 · Actor Account rep · Handoff unified profiles
- Step 2: Operations & audit · Track reorder cadence with a calculated insight (US-071) · US-071-AC-01 · Actor Admin · Handoff reorder cadence calculated insight
- Step 3: Operations & audit · Review an account brief and recommended next steps (US-070) · US-070-AC-01 · Actor Account rep · Handoff account brief
- Step 4: Operations & audit · Suggest and apply account field updates (US-090) · US-090-AC-02 · Actor Admin · Handoff suggested field update

### JRN-18 — Review territory exceptions
A sales manager reviews territory exceptions in a Tableau Next dashboard built on Data 360 and asks questions with conversational analytics.
- Type: ai
- Trigger: manager opens a Tableau Next dashboard built on Data 360
- Prediction source: none
- Threshold owner: none
- Human check: manager reviews the dashboard output
- Fallback: GAP: cited sources do not describe a fallback when a territory exception dashboard is unavailable
- Feedback measure: GAP: no existing KPI measures territory exception review
- Demo scenario: At ABC Med, a sales manager opens a Tableau Next dashboard built on Data 360 to review territory exceptions and asks a question with conversational analytics.

- Step 1: Operations & audit · Review territory exceptions in a Tableau Next dashboard (US-072) · US-072-AC-01 · Actor Sales manager · Handoff territory exceptions dashboard

### JRN-19 — Predicted reorder
Data 360 predictive model output, a Data 360 triggered flow, a prompt template, a rep confirmation and data actions support a predicted reorder follow-up.
- Type: ai
- Trigger: Data 360 record change meets flow start conditions
- Prediction source: Data 360 predictive model (US-073)
- Threshold owner: DEC-021
- Human check: rep confirms before any record change (US-076)
- Fallback: GAP: no cited source describes a fallback when a record change does not meet the flow start conditions
- Feedback measure: outcome records ingested back (US-077)
- Demo scenario: A Data 360 record change for a fictional hospital account at ABC Med meets the flow start conditions and triggers the predicted reorder follow-up; the account rep confirms before any record change and follow-up outcome records are ingested back into Data 360.

- Step 1: Operations & audit · Flag accounts with a predictive model (US-073) · US-073-AC-03 · Actor Admin · Handoff account reorder predictions
- Step 2: Operations & audit · Start a flow when Data 360 data meets a condition (US-074) · US-074-AC-01 · Actor Admin · Handoff triggered follow-up flow
- Step 3: Operations & audit · Draft a follow-up note with a prompt template (US-075) · US-075-AC-03 · Actor Admin · Handoff drafted follow-up note
- Step 4: Operations & audit · Confirm before an agent changes a record (US-076) · US-076-AC-02 · Actor Account rep · Handoff confirmed record change
- Step 5: Operations & audit · Send and ingest follow-up outcomes for measurement (US-077) · US-077-AC-02 · Actor Admin · Handoff follow-up outcome records

### JRN-20 — Set up the store agent
A commerce administrator creates the Guided Shopping Agent for a B2B store, authors subagents and actions, applies guardrails, tests in a sandbox and monitors agent performance.
- Type: regular
- Demo scenario: At ABC Med, a commerce administrator creates the Guided Shopping Agent for the B2B store from the template, configures subagents, actions and guardrails, runs a batch test in a sandbox and monitors sessions.

- Step 1: Operations & audit · Create a Guided Shopping Agent for a B2B store (US-078) · US-078-AC-01 · Actor Admin · Handoff guided shopping agent
- Step 2: Operations & audit · Author subagents and control Agent Script transitions (US-079) · US-079-AC-01 · Actor Admin · Handoff configured subagent
- Step 3: Operations & audit · Connect custom agent actions to external services (US-080) · US-080-AC-01 · Actor Admin · Handoff custom action outputs
- Step 4: Operations & audit · Enhance agent action responses with custom user interface and citations (US-081) · US-081-AC-01 · Actor Admin · Handoff custom action response
- Step 5: Operations & audit · Use standard agent actions (US-082) · US-082-AC-01 · Actor Admin · Handoff standard action catalog
- Step 6: Operations & audit · Apply Einstein Trust Layer and Agentforce guardrails (US-083) · US-083-AC-01 · Actor Admin · Handoff guarded agent request
- Step 7: Operations & audit · Test agents and prompt templates in Agentforce Testing Center (US-084) · US-084-AC-01 · Actor Admin · Handoff batch test results
- Step 8: Operations & audit · Monitor agent performance with Agentforce Observability (US-085) · US-085-AC-01 · Actor Admin · Handoff agent session views

### JRN-21 — Set up and run Data 360
An operations administrator integrates and queries Data 360, creates and activates segments, deploys metadata with data kits and tracks credit consumption.
- Type: regular
- Demo scenario: At ABC Med, an operations administrator queries Data 360 through the API, creates and publishes a segment, deploys data kit components and reviews Data 360 usage in Digital Wallet.

- Step 1: Operations & audit · Query Data 360 with APIs and SDKs (US-086) · US-086-AC-01 · Actor Admin · Handoff query results
- Step 2: Operations & audit · Create and activate Data 360 segments (US-087) · US-087-AC-01 · Actor Admin · Handoff published segment
- Step 3: Operations & audit · Deploy Data 360 metadata with data kits (US-088) · US-088-AC-01 · Actor Admin · Handoff deployed data kit
- Step 4: Operations & audit · Track Data 360 credit consumption (US-089) · US-089-AC-01 · Actor Admin · Handoff Data 360 usage view

## KPIs

### DB-BUYER — Buyer experience
- Audience: Ecommerce lead · Reports: Orders by source: OrderSummary; Cart progression by stage: WebCart; Checkout reliability by session: CartCheckoutSession; Product catalog views: Product2
Track repeat ordering, buyer self-service, product findability, cart progression and checkout reliability for hospital and clinic buyers.
- KPI-001 — Repeat order speed · Success factor: Reduce replenishment effort · Stages: STG-ORDERCAPTURE · Baseline: TODO · Target: TODO
  - Formula: Median minutes between the buyer reorder start event and the authoritative OrderSummary confirmed order timestamp among successful permitted repeat-order sessions; report abandoned, failed and pending sessions separately with their share of all reorder attempts.
  - Guardrail: Do not claim speed improvement from successful orders only; show failed and abandoned attempts, enforce current account entitlement and pricing, and never infer clinical substitutions.
- KPI-002 — Buyer self service · Success factor: Increase self service ordering · Stages: STG-ORDERCAPTURE, STG-CART · Baseline: TODO · Target: TODO
  - Formula: Confirmed buyer-initiated portal orders divided by all confirmed orders eligible for buyer-driven portal ordering, multiplied by 100; include eligible assisted, phone and email orders in the denominator; report EDI-only or contract-mandated EDI flows separately.
  - Guardrail: Do not inflate adoption by restricting assistance, hiding difficult orders or counting automated EDI processing as a portal failure.
- KPI-004 — Product findability · Success factor: Buyers find entitled products · Stages: STG-CATALOG · Baseline: TODO · Target: TODO
  - Formula: Eligible buyer-scoped search sessions resulting in a permitted product detail view or eligible add-to-cart divided by all in-scope buyer-scoped search sessions multiplied by 100; keep zero-result sessions in the denominator and report restricted searches separately.
  - Guardrail: No cross-account products, prices or facet counts; opening a product page is not an order.
- KPI-007 — Cart progression · Success factor: Improve cart completion · Stages: STG-CART · Baseline: TODO · Target: TODO
  - Formula: Eligible buyer carts entering cart review that proceed to valid checkout within the agreed window divided by all eligible reviewed carts multiplied by 100; distinguish quote-only carts, bulk imports, errors and abandonments.
  - Guardrail: Checkout initiation is not a completed order or settled payment; do not suppress failed carts or change cohorts to improve conversion.
- KPI-008 — Checkout reliability · Success factor: Exactly one order per submission · Stages: STG-CART, STG-ORDERCAPTURE · Baseline: TODO · Target: TODO
  - Formula: Unique authorized checkout intents resulting in exactly one authoritative accepted OrderSummary within the approved service window divided by all eligible submitted checkout intents multiplied by 100; report pending and timeout intents and duplicate-order incidents separately.
  - Guardrail: No false success message or duplicate order; reconcile the existing intent before retrying.

### DB-COMMERCIAL — Commercial
- Audience: Sales operations · Reports: Buyer activation by account: BuyerAccount; Contract price decisions: PricebookEntry; Quote response times: Quote
Track buyer activation, contract price and discount accuracy, and quote responsiveness for commercial teams.
- KPI-003 — Buyer activation time · Success factor: Enable productive buyer access · Stages: STG-ACCESS · Baseline: TODO · Target: TODO
  - Formula: Median business hours from approved buyer-access request to first successful login in the authorized buyer organization; report pending and incomplete requests and withheld approvals as separate cohorts.
  - Guardrail: Do not bypass identity verification, compliance or organization permissions to shorten the measure.
- KPI-006 — Contract price and discount accuracy · Success factor: Protect buyer specific pricing and discounts · Stages: STG-PRICING, STG-PROMOTIONS · Baseline: TODO · Target: TODO
  - Formula: Validated buyer, SKU, currency and effective-date price decisions matching authoritative contract terms divided by all evaluated price decisions multiplied by 100; report sampled actual decisions and negative authorization tests separately.
  - Guardrail: A confirmed cross-account price disclosure blocks release regardless of the overall percentage; no expired or unapproved contract prices.
- KPI-009 — Quote responsiveness · Success factor: Accelerate quote decisions · Stages: STG-QUOTES · Baseline: TODO · Target: TODO
  - Formula: Median business hours from complete authorized RFQ submission to the first substantive authoritative quote, counteroffer or commercial decision for requests receiving a response; separately report unanswered, rejected and expired RFQs.
  - Guardrail: A receipt confirmation is not a usable quote, and a quote is not an accepted order; do not omit RFQs awaiting response.

### DB-OPS — Operations and service
- Audience: Order operations and service · Reports: Fulfillment timeliness: FulfillmentOrder; Shipment status: Shipment; Returns by age: ReturnOrder; Service cases by resolution: Case
Track delivery reliability, order status transparency, service and return timeliness and product-quality escalation for operations and service teams.
- KPI-010 — Delivery on time in full · Success factor: Improve fulfillment reliability · Stages: STG-FULFILLMENT · Baseline: TODO · Target: TODO
  - Formula: Accepted B2B order lines delivered in full by the initial buyer-accepted committed date divided by all accepted order lines with an initial commitment due in the period multiplied by 100; report partial deliveries and revised commitments separately.
  - Guardrail: Do not reset the original promise date to improve the metric; preserve initial and revised commitments and actual receipt evidence.
- KPI-011 — Order status transparency · Success factor: Current, trustworthy order status · Stages: STG-FULFILLMENT, STG-ORDERCAPTURE · Baseline: TODO · Target: TODO
  - Formula: In-scope active buyer-authorized orders with authoritative order or line status within the approved freshness threshold divided by all in-scope active buyer-authorized orders due for status evaluation multiplied by 100; count missing and stale statuses as failures.
  - Guardrail: Never invent shipped status, carrier events or ETA; never show another account orders or silently exclude stale records.
- KPI-012 — Service and return timeliness · Success factor: Resolve returns and service on time · Stages: STG-RETURNS, STG-SERVICE · Baseline: TODO · Target: TODO
  - Formula: Eligible non-quality service and return cases genuinely resolved by the agreed case-type deadline divided by all eligible cases with a resolution deadline in the period multiplied by 100; report overdue open cases, reopenings and quality escalations separately.
  - Guardrail: Do not close unresolved cases to improve the result; route product-quality complaints to the specialist process.
- KPI-013 — Product quality escalation · Success factor: Route quality concerns promptly · Stages: STG-SERVICE · Baseline: TODO · Target: TODO
  - Formula: Identified potentially reportable or product-quality complaints routed to and acknowledged by the authorized quality owner within the approved triage interval divided by all identified applicable complaints in the period multiplied by 100.
  - Guardrail: No automatic clinical or quality classification or case closure; track delayed, unacknowledged and misrouted complaints.

### DB-FINANCE — Finance
- Audience: Finance · Reports: Invoices: Invoice; Credits: CreditMemo; Payments: Payment
Track unresolved billing, tax, invoice, credit and payment exceptions for finance teams.
- KPI-014 — Billing, tax and payment exceptions · Success factor: Reconcile tax, invoices, credits and payments · Stages: STG-TAX, STG-INVOICES, STG-PAYMENTS · Baseline: TODO · Target: TODO
  - Formula: Order-linked invoice, credit and payment events with an unresolved amount, currency, state or duplicate mismatch after the approved reconciliation window divided by all such events due for reconciliation multiplied by 100; lower is better.
  - Guardrail: Do not remove disputes from the count, treat an authorization as settlement, or permit unapproved refunds or credits.

### DB-TRUST — Trust and admin
- Audience: Commerce admin · Reports: Catalog readiness failures: Product2; Negative access test results: BuyerAccount; KPI evidence coverage: OrderSummary
Track catalog readiness, buyer data protection and measurement trust for commerce administrators.
- KPI-005 — Catalog readiness · Success factor: Improve product data quality · Stages: STG-CATALOG · Baseline: TODO · Target: TODO
  - Formula: In-scope B2B SKU candidates passing all mandatory data, master identifier, duplicate, pack/UOM and channel publication checks divided by all in-scope SKUs proposed for the release multiplied by 100; keep failed and withheld candidates in the denominator.
  - Guardrail: Do not exclude failed candidates to improve the pass rate; required quality and regulatory attributes cannot be omitted.
- KPI-015 — Buyer data protection · Success factor: Block unauthorized access · Stages: STG-ACCESS, STG-OPERATIONS · Baseline: TODO · Target: TODO
  - Formula: Required executed negative cross-buyer access tests that correctly deny access divided by all required negative test cases multiplied by 100; report unexecuted tests as not demonstrated and any actual leakage as a critical incident.
  - Guardrail: A single confirmed unauthorized disclosure or mutation blocks release even when the pass rate is high; do not reduce required coverage.
- KPI-016 — Measurement trust · Success factor: KPIs backed by verifiable evidence · Stages: STG-OPERATIONS · Baseline: TODO · Target: TODO
  - Formula: Required KPI observations with a valid authoritative source, joins, population, timestamps, freshness and reproducible calculation divided by all KPI observations due for the period multiplied by 100; count untraceable observations as incomplete.
  - Guardrail: Never turn missing events into zero values or synthetic demo results into production claims; baselines and targets remain TODO until approved.

## Capabilities

### CAP-007 — Enable buyer accounts
- Stage: STG-ACCESS · Route: Configurable · Disposition: In scope
- Enables a business account or person account as a buyer account and creates buyer users from contacts so authorized users can access the store.
- Prerequisites: B2B LWR store; buyer account record; contact enabled as a customer user; External Apps license or higher, profile and Buyer permission set
- Limits: Setup guidance only; disabling a buyer account removes its buyer group associations; role and permission behavior must be verified in the target org.

### CAP-008 — Manage buyer group store access
- Stage: STG-ACCESS · Route: Configurable · Disposition: In scope
- Associates buyer groups with a store and adds accounts to buyer groups so store access, price books and entitlement policies apply to those buyers.
- Prerequisites: B2B store; account-based buyer groups; store association; entitlement policies and price books matching the buyer population.
- Limits: Unassigning accounts added by another user requires Modify All Data on Buyer Group; entitlement and pricing outcomes depend on store and market configuration.

### CAP-010 — Guest browsing and guest checkout
- Stage: STG-ACCESS · Route: Configurable · Disposition: In scope
- Lets unauthenticated shoppers browse the store, build a cart and place an order with standard guest checkout; guest order lookup is not offered.
- Prerequisites: Guest access enabled for the store; guest buyer profile and buyer group entitlements; product field-level security for searchable fields; optional Preserve Guest Cart enabled.
- Limits: Guest visibility and checkout depend on store, market, entitlement and field security configuration; guest access is not available for every store template or product.

### CAP-009 — Buyer self-registration
- Stage: STG-ACCESS · Route: Configurable · Disposition: In scope
- Lets a store visitor create a buyer account from the Register page when self-registration is enabled and configured.
- Prerequisites: Self-Registration component on the Register page; site membership for customer profiles; enabled self-registration with profile, optional permission set group, account record type and optional default buyer groups.
- Limits: Requires published store and site membership setup; assigns up to 20 default buyer groups if configured; the visitor becomes an authenticated buyer only after registration and login.

### CAP-012 — Buyer login and password management
- Stage: STG-ACCESS · Route: OOTB · Disposition: In scope
- Provides standard Experience Builder login, forgot-password and change-password pages for storefront authentication.
- Prerequisites: Experience Cloud site with login pages configured and published; registered buyer user.
- Limits: Generic Experience Builder page behavior; exact login providers, password policy and redirects require target-org verification.

### CAP-011 — Buyer profile and address self-service
- Stage: STG-ACCESS · Route: Configurable · Disposition: In scope
- Lets an authenticated buyer view profile details, change password, and manage saved billing and shipping addresses from My Account pages.
- Prerequisites: LWR store with My Account, Profile, Address List and Address Form pages; buyer account and contact; Contact Point Address records.
- Limits: Up to 2,000 contact point addresses per buyer account; LWR stores allow ISO codes only for country and state or province; page layout and menu options depend on Experience Builder configuration.

### CAP-013 — External account switching for buyer managers
- Stage: STG-ACCESS · Route: License-gated · Disposition: In scope
- Lets a designated buyer manager switch to an external managed account and buy on its behalf or manage its users according to granted privileges.
- Prerequisites: Buyer Manager permission set with system permissions or equivalent; Customer Community Plus or higher license; delegated external user administration for user management; buyer and external accounts in buyer groups assigned to the same store; Account Switcher profile menu item.
- Limits: Up to 200 external managed accounts per user; Account Switcher supports business accounts only; external account sharing and permissions must be configured and verified.

### CAP-014 — Manage product catalog and categories
- Stage: STG-CATALOG · Route: Configurable · Disposition: In scope
- Organizes products in catalogs and category hierarchies and assigns them to the store so buyers can browse the assortment.
- Prerequisites: B2B LWR store; product records; catalogs and categories; store catalog assignment.
- Limits: Setup guidance only; category depth, product limits and entitlement filtering must be verified in the target org.

### CAP-015 — Search and browse products
- Stage: STG-CATALOG · Route: Configurable · Disposition: In scope
- Lets buyers browse category and product list pages and search with filters, sorting and product cards.
- Prerequisites: Searchable product data; category assignments; Results and Search components; search index settings.
- Limits: Search index, facets and field security require setup and verification; the Results component supports up to 4 product fields.

### CAP-016 — View product details and variations
- Stage: STG-CATALOG · Route: Configurable · Disposition: In scope
- Shows product details, media, pricing, attachments and variation selection on the Product Detail page.
- Prerequisites: Product records; Product Detail page components; product media and attachments; variation attributes when used.
- Limits: Product media, variation attributes and pricing behavior depend on store configuration; configurable products are handled separately.

### CAP-017 — Sell product bundles, sets and configurable products
- Stage: STG-CATALOG · Route: Configurable · Disposition: In scope
- Presents product bundles, product sets and configurable products on storefront product pages.
- Prerequisites: Product bundle or set configuration; product models and attributes; Product Detail page components.
- Limits: Setup and runtime behavior for configurable and bundled products require target-org verification; component availability varies.

### CAP-018 — Manage wishlists and saved lists
- Stage: STG-CATALOG · Route: Configurable · Disposition: In scope
- Lets buyers save products to wishlists and view or manage those lists from the My Lists page.
- Prerequisites: Wishlist feature configuration; List Badge and Wishlist components; My Lists page; authenticated buyer.
- Limits: Wishlist data model is not present in the captured DataModel snapshot; verify objects and availability before implementation.

### CAP-019 — Apply price books and buyer-group pricing
- Stage: STG-PRICING · Route: Configurable · Disposition: In scope
- Assigns price books to stores and buyer groups and resolves the effective product price for the buyer context.
- Prerequisites: Products with price book entries; store and buyer-group price book assignments; market and currency setup.
- Limits: Pricing resolution depends on market, buyer group and entitlement configuration; actual effective prices require org verification.

### CAP-020 — Configure tiered and volume pricing
- Stage: STG-PRICING · Route: Configurable · Disposition: In scope
- Applies tiered price adjustments based on quantity, configuration or product combinations.
- Prerequisites: Price book entries; price adjustment schedules and tiers; configured pricing procedure.
- Limits: Tier eligibility and calculation order require configuration and verification; not all products may support tiers.

### CAP-021 — Apply contract and advanced pricing
- Stage: STG-PRICING · Route: Configurable · Disposition: In scope
- Supports contract-based and advanced pricing strategies for buyer-specific negotiated prices.
- Prerequisites: Applicable Commerce pricing entitlements; price books and pricing procedures; contracted products and buyers.
- Limits: Feature availability depends on Commerce pricing entitlements and configuration; verify in the target org.

### CAP-022 — Create and apply promotions
- Stage: STG-PROMOTIONS · Route: Configurable · Disposition: In scope
- Creates promotions with eligibility rules, tiers and targets, and applies eligible discounts to storefront prices and carts.
- Prerequisites: Promotion segments and rules; products or categories to target; store and buyer group assignments.
- Limits: Promotion eligibility and stacking require configuration and testing; results depend on store, buyer group and cart context.

### CAP-023 — Apply coupons and cart price adjustments
- Stage: STG-PROMOTIONS · Route: Configurable · Disposition: In scope
- Lets buyers enter coupon codes and shows applied promotions and cart price adjustments.
- Prerequisites: Manual promotion and coupon setup; Promotions component on Cart and Checkout pages.
- Limits: Coupons and promotions do not apply to carts containing quoted items; adjustment behavior requires store verification.

### CAP-024 — Submit a request for quote
- Stage: STG-QUOTES · Route: Configurable · Disposition: In scope
- Lets a buyer request a quote for products and quantities from the cart or product page with target pricing.
- Prerequisites: Quotes enabled in Quotes Settings; Request Quote component on Cart page; Request Quote for Product component on Product page.
- Limits: Promotions and coupons do not apply to carts containing quoted items; quote submission fields and status values require configuration.

### CAP-025 — Review and manage buyer quotes
- Stage: STG-QUOTES · Route: Configurable · Disposition: In scope
- Lets buyers and sellers review quote details, line items, notes, status and generated quote documents.
- Prerequisites: Quote object page layouts and Notes related list; Quote List, Quote Details and Quote Confirmation pages.
- Limits: Seller-side quote management occurs in Sales Cloud or Revenue Cloud; access and status visibility must be configured.

### CAP-026 — Accept, renegotiate or decline a quote
- Stage: STG-QUOTES · Route: Configurable · Disposition: In scope
- Lets a buyer accept an approved quote and add quoted items to the cart, or request renegotiation or decline the quote.
- Prerequisites: Quote Summary Details page with Accept Quote and Buy, Copy Quote to Cart, and Renegotiate or Decline Quote components; approved quote status.
- Limits: Acceptance converts quoted items at approved prices; subscription and pricing behavior require configuration and verification.

### CAP-005 — Prepare a valid shopping cart
- Stage: STG-CART · Route: Configurable · Disposition: In scope
- Applies one purchase quantity rule (minimum, maximum, increment) to a simple product or variation and shows quantity selection and cart lines.
- Prerequisites: B2B LWR store; standard quantity and cart components; purchase quantity rule enabled and assigned to the product.
- Limits: Illustrative values (minimum 5, maximum 50, increment 5) are synthetic. Excludes unit conversion, clinical limits and cross-order quotas; custom/headless cart enforcement needs separate verification.

### CAP-047 — Manage saved carts and cart sharing
- Stage: STG-CART · Route: Configurable · Disposition: In scope
- Lets buyers create and manage multiple saved carts, share them with collaborators and import or export cart contents.
- Prerequisites: Advanced cart management enabled for the store; Cart List and Cart Detail pages; authenticated buyers.
- Limits: Requires feature enablement; guest shoppers cannot use saved carts; some configurable products and currency or locale constraints apply; up to 100 saved carts per buyer.

### CAP-048 — Quick order entry
- Stage: STG-CART · Route: Configurable · Disposition: In scope
- Lets buyers enter SKUs or product lines on the Quick Order page to add multiple products to the cart quickly.
- Prerequisites: Quick Order page and Quick Order component configured in Experience Builder.
- Limits: Component availability and SKU entry behavior depend on store configuration; exact org setup is unverified.

### CAP-049 — Save and reuse order templates
- Stage: STG-CART · Route: Configurable · Disposition: In scope
- Lets buyers save products or entire carts as order templates and add them back to a cart for repeat orders.
- Prerequisites: Order templates configured for the store; Product Detail Purchase Options and Cart Detail settings; Order Template list and detail pages.
- Limits: Behavior depends on Winter 27 or later store setup; template data model is not present in the DataModel snapshot; verify in the target org.

### CAP-033 — Configure shipping methods and split shipment
- Stage: STG-CART · Route: Configurable · Disposition: In scope
- Configures native shipping profiles, zones, rates and carrier methods and supports split shipment across delivery addresses.
- Prerequisites: Shipping providers or native shipping setup; locations and shipping profiles; split shipping enabled where needed.
- Limits: Does not support digital or subscription products for split shipments; live rates and carrier availability require verification.

### CAP-006 — Submit a purchase-order checkout
- Stage: STG-CART · Route: Configurable · Disposition: In scope
- Provides a standard purchase-order checkout path where an authorized buyer reviews charges and submits with a purchase-order reference.
- Prerequisites: B2B LWR store; published purchase-order component; valid buyer, cart, pricing, delivery and tax configuration.
- Limits: Purchase-order entry does not itself trigger payment flows. Excludes invoicing, credit approval, payment collection and gateway configuration; exact org field mapping is unverified.

### CAP-027 — Create and manage order summaries after checkout
- Stage: STG-ORDERCAPTURE · Route: Configurable · Disposition: In scope
- Maintains order, order summary and order product summary records after checkout so later changes reflect the current order state.
- Prerequisites: Salesforce Order Management setup as applicable; checkout order creation; order summary routing and related flows.
- Limits: Order Management installation, licensing and flows are not verified; summaries depend on asynchronous processing.

### CAP-028 — Review order history and reorder items
- Stage: STG-ORDERCAPTURE · Route: Configurable · Disposition: In scope
- Lets buyers view previous orders, order details and product summaries from My Account, and reorder items from a previous order.
- Prerequisites: Order List, Order Details and Order Summary components on Experience Builder pages; buyer access to order records.
- Limits: Order visibility depends on sharing and account switching context; order data fields and reorder eligibility must be tested.

### CAP-030 — Manage subscription products
- Stage: STG-ORDERCAPTURE · Route: License-gated · Disposition: In scope
- Lets buyers view and manage subscription products and terms in the storefront subscription area.
- Prerequisites: Subscription products configured; Salesforce Pricing and Revenue Cloud setup as applicable; Subscriptions page and Subscription Card component.
- Limits: Subscription data model is not present in the captured DataModel snapshot; availability and lifecycle depend on licensing and target-org verification.

### CAP-031 — Create fulfillment orders and allocate inventory
- Stage: STG-FULFILLMENT · Route: Configurable · Disposition: In scope
- Routes ordered products to inventory locations and creates fulfillment work with reserved inventory for lines assigned to a location.
- Prerequisites: Order Management and inventory configuration as applicable; locations and location groups; routing and fulfillment flows.
- Limits: Inventory and routing flows depend on Order Management and Omnichannel Inventory configuration; not verified in the target org.

### CAP-032 — Manage shipments and delivery tracking
- Stage: STG-FULFILLMENT · Route: Configurable · Disposition: In scope
- Creates shipments and shipment items from fulfillment work and presents shipment status progress to buyers.
- Prerequisites: Fulfillment orders; shipping carriers and delivery methods; Shipment Tracking component or service integration.
- Limits: Carrier integration, tracking events and multi-carrier behavior require configuration and target-org verification; the Shipment Tracking tracker displays up to 5 tracking statuses.

### CAP-034 — Calculate tax in cart and checkout
- Stage: STG-TAX · Route: Configurable · Disposition: In scope
- Calculates estimated tax on cart lines during cart and checkout using native tax policies or a configured tax service.
- Prerequisites: Products assigned tax policies; tax engine or tax service configuration; checkout calculators.
- Limits: External tax provider behavior and jurisdiction rules require configuration and verification; tax amounts are estimates until order.

### CAP-035 — Record tax on orders, fulfillment and returns
- Stage: STG-TAX · Route: Configurable · Disposition: In scope
- Stores tax amounts on order lines, fulfillment lines and return lines and keeps current order tax summaries updated.
- Prerequisites: Order Management flows; tax calculation results; returns and fulfillment processing.
- Limits: Tax records depend on checkout and tax service outputs; corrections and external provider reconciliation require verification.

### CAP-036 — Cancel order items before fulfillment
- Stage: STG-RETURNS · Route: Configurable · Disposition: In scope
- Cancels eligible order items before shipment and records the resulting order summary changes.
- Prerequisites: Order Management cancel flows and eligibility rules; fulfillment status.
- Limits: Eligibility, fees and fulfillment timing depend on configured Order Management flows; not verified in the target org.

### CAP-037 — Create and manage return orders
- Stage: STG-RETURNS · Route: Configurable · Disposition: In scope
- Creates return orders for delivered products and records returned, received and rejected quantities and adjustments.
- Prerequisites: Order Management returns flows; return eligibility and return order configuration.
- Limits: Return authorization, receipt inspection, refund handoff and closed RMA credit memo generation require configuration and operational verification.

### CAP-038 — Generate invoices and invoice lines
- Stage: STG-INVOICES · Route: Configurable · Disposition: In scope
- Creates invoices with invoice lines that record amounts owed for products, services or fees on an order.
- Prerequisites: Order Management invoicing setup and order data; invoice generation flow.
- Limits: Invoicing in B2B Commerce may be external; invoice generation and tax details require target-org verification.

### CAP-039 — Issue credit memos and apply credits
- Stage: STG-INVOICES · Route: Configurable · Disposition: In scope
- Creates credit memos for returns and refunds after an invoice is generated and records the amount available for allocation.
- Prerequisites: Order Management returns flows; managed RMA return order; generated invoice.
- Limits: Credit memo generation and refund initiation depend on RMA configuration; payment application and external finance reconciliation require verification.

### CAP-040 — Configure payment methods at checkout
- Stage: STG-PAYMENTS · Route: Configurable · Disposition: In scope
- Configures payment gateways and payment methods so authorized buyers can choose a payment method at checkout.
- Prerequisites: Payment provider account and credentials; checkout page components; Salesforce Payments or third-party payment service setup.
- Limits: Gateway availability, 3D Secure support and payment method behavior vary by provider and require org verification.

### CAP-041 — Authorize, capture and refund payments
- Stage: STG-PAYMENTS · Route: Configurable · Disposition: In scope
- Authorizes payment during checkout, records capture and refund transactions, and updates order payment summaries.
- Prerequisites: Checkout payment processing; configured gateway; Order Management payment flows.
- Limits: Capture timing, partial refunds and payment provider behavior require configuration and target-org verification.

### CAP-042 — Process asynchronous payments and failures
- Stage: STG-PAYMENTS · Route: Configurable · Disposition: In scope
- Handles pending payment processing states, asynchronous status polling and gateway errors during checkout.
- Prerequisites: Asynchronous checkout and payment processing; polling or event handling; gateway configuration.
- Limits: Pending, failed or orphaned payment outcomes require operational monitoring and reconciliation; status polling returns 202 while processing and 200 when complete; not verified in the target org

### CAP-043 — Manage post-order cases for buyer issues
- Stage: STG-SERVICE · Route: Configurable · Disposition: In scope
- Records buyer post-order issues such as damaged products in cases linked to the customer and order context.
- Prerequisites: Salesforce Service setup; case assignment and buyer access; order data available to service users.
- Limits: Service entitlement and case features require Service Cloud configuration and licensing; object references from the DataModel workbook do not prove configured case process, permissions or org setup.

### CAP-044 — Track assets, warranties and service entitlements
- Stage: STG-SERVICE · Route: Configurable · Disposition: In scope
- Associates purchased assets with warranty terms and customer service entitlements to determine support coverage.
- Prerequisites: Assets and warranty terms configured; service entitlement setup; product-to-warranty links.
- Limits: Warranty Lifecycle Management is a Manufacturing Cloud feature requiring separate licensing and enablement; service entitlements require Service Cloud setup; object references do not prove configured coverage rules or org setup.

### CAP-045 — Monitor asynchronous order processing and exceptions
- Stage: STG-OPERATIONS · Route: Configurable · Disposition: In scope
- Tracks asynchronous order and integration operations and records process exceptions for failed or stalled transactions.
- Prerequisites: Order Management asynchronous processing; platform events and process exception queues; monitoring and retry procedures.
- Limits: Retry automation and alerting require setup and operational testing; failure modes vary by integration.

### CAP-046 — Audit order and setup changes with events and logs
- Stage: STG-OPERATIONS · Route: Configurable · Disposition: In scope
- Uses change data capture events, order summary status events, change objects and Setup Audit Trail to support operational monitoring and auditing.
- Prerequisites: Change Data Capture and platform event subscriptions; Order Management change objects; Setup Audit Trail permissions.
- Limits: Change events are notifications rather than business records; Setup Audit Trail covers setup changes only; analytics retention and event delivery require verification; Setup Audit Trail retains setup entity records for 180 days.

### CAP-050 — Exchange order items before or after fulfillment
- Stage: STG-RETURNS · Route: License-gated · Disposition: In scope
- Exchanges an order item for a replacement before fulfillment or after fulfillment with an RMA return.
- Prerequisites: Order Management with exchange flows configured; exchange flow template configured; eligible order items and replacement products.
- Limits: Even exchanges are same-value and pre-fulfillment only; RMA exchanges can be uneven and funds depend on return closure; buyer-facing LWR support must be verified.

### CAP-051 — Reship missing or lost order items
- Stage: STG-RETURNS · Route: License-gated · Disposition: In scope
- Creates a reship fulfillment order for missing or lost order items and ships them at no additional cost.
- Prerequisites: fulfilled order summary with eligible items; shipping address and fulfillment location.
- Limits: Only eligible items are listed for reshipment; buyer-facing entry and LWR support require verification.

### CAP-052 — Apply post-order discounts and price adjustments
- Stage: STG-SERVICE · Route: License-gated · Disposition: In scope
- Applies an amount or percentage discount to one or more eligible order items after checkout.
- Prerequisites: order summary with eligible items; discount reason.
- Limits: Discount creates change orders and updates order summary totals; not included in D2C Commerce; service-agent action, not a cart promotion.

### CAP-053 — Place assisted orders on behalf of a buyer
- Stage: STG-SERVICE · Route: License-gated · Disposition: In scope
- Lets a service agent create an order for a customer and generate a payment link for payment.
- Prerequisites: Order Management Growth or Connected Commerce license; Order on Behalf Of flow configured; customer account and buyer context; Payments setup for payment links.
- Limits: B2B orders require verifying buyer identity and selecting a buyer owner; multiple payment types and multiple delivery groups are unavailable; payment link requires authorization and reconciliation design.

### CAP-054 — Install Commerce Analytics dashboards and reports
- Stage: STG-OPERATIONS · Route: Configurable · Disposition: In scope
- Installs the preconfigured Commerce Analytics dashboards and Lightning reports from Commerce Setup Assistant and opens them from the store Insights menu.
- Prerequisites: Commerce store; Commerce Setup Assistant; Dashboards and Reports available under Additional Setup; permissions to install and view reports.
- Limits: Installation steps are documented only; supported editions, permissions and report availability must be verified in the target org.

### CAP-055 — Interpret Commerce Analytics business, order and promotion dashboards
- Stage: STG-OPERATIONS · Route: OOTB · Disposition: In scope
- Uses the preconfigured Business Overview, Commerce Orders and Commerce Promotions dashboards and their Lightning reports to monitor key store metrics, order volume, fulfillment efficiency, returns, refunds and promotional effectiveness.
- Prerequisites: Commerce Analytics dashboards installed; store Insights access; report viewer access.
- Limits: The cited pages describe dashboards at a summary level and do not list every report or metric; metric definitions and org data must be verified.

### CAP-056 — Interpret revenue, payments and finance dashboards
- Stage: STG-OPERATIONS · Route: OOTB · Disposition: In scope
- Uses the preconfigured Commerce Analytics Commerce Payments and Commerce Finance dashboards to monitor payment processing, revenue and overall financial well-being.
- Prerequisites: Commerce Analytics dashboards installed; Finance persona access to the relevant reports.
- Limits: Revenue, payment and finance metric definitions are not detailed on the cited page; org permissions and report contents must be verified.

### CAP-057 — Set up Data 360 for B2B Commerce and install Intelligence Analytics
- Stage: STG-OPERATIONS · Route: License-gated · Disposition: In scope
- Connects B2B Commerce data with Data 360, assigns stores to a data space and installs the Intelligence Analytics dashboards from Commerce Setup Assistant.
- Prerequisites: Data 360 for B2B Commerce setup; Commerce Setup Assistant; matching data space in Experience Builder and Commerce Setup Assistant; Data 360 Admin, Commerce Intelligence Admin and Einstein Analytics Admin permission sets; store publish after setup.
- Limits: The integration process can take up to 60 minutes; once a store is assigned to a data space, you can't unassign it; connecting engagement or inventory data overrides dashboard customizations; Data 360 entitlement and org setup must be verified.

### CAP-058 — View Advanced Insights Overview and Shopper Intelligence dashboards
- Stage: STG-OPERATIONS · Route: License-gated · Disposition: In scope
- Views the Data 360 powered Advanced Insights Overview dashboard for goal and action insights by store and the Shopper Intelligence dashboard for active, at-risk and churned customer behavior.
- Prerequisites: Data 360 for B2B Commerce configured; Intelligence Analytics dashboards installed; access to Analytics dashboards.
- Limits: The cited page gives dashboard descriptions only; data freshness, calculated insight definitions and org access must be verified.

### CAP-059 — View Inventory, Product and Search Intelligence dashboards
- Stage: STG-OPERATIONS · Route: License-gated · Disposition: In scope
- Uses the Data 360 powered Inventory Intelligence, Product Intelligence and Search Intelligence dashboards to review inventory levels, top-selling and low-selling products, search terms with no results, click-through rates and search trends.
- Prerequisites: Data 360 for B2B Commerce configured; Intelligence Analytics dashboards installed; Salesforce Omnichannel Inventory for Inventory Intelligence; site engagement data sharing for Search Intelligence where required.
- Limits: Inventory Intelligence uses Salesforce Omnichannel Inventory and the Omnichannel Inventory dashboard is supported only on the home org; search and shopper engagement data require consent and site data sharing; metric definitions and availability must be verified.

### CAP-060 — Discover products with the guided shopping agent
- Stage: STG-CATALOG · Route: License-gated · Disposition: In scope
- Uses the Guided Shopping Agent in a B2B store to help buyers discover products and view product details in a conversational messaging channel.
- Prerequisites: Agentforce for Guided Shopping for B2B Commerce entitlement; B2B guided shopping agent created from the Agentforce for Guided Shopping - B2B template; messaging channel configured; Commerce Customer Verification subagent updated with the store ID and store URL; store domain added as a trusted site.
- Limits: Documentation only; availability and behavior depend on org entitlements and configuration; the Commerce Product Details subagent doesn't support custom branding; agent data masking is disabled and usage consumes Einstein Requests and possibly Data 360 credits.

### CAP-061 — Reorder past orders into the cart with the guided shopping agent
- Stage: STG-CART · Route: License-gated · Disposition: In scope
- Lets a buyer ask the Guided Shopping Agent to reorder a previous order, with the agent adding products to the cart and presenting a cart URL.
- Prerequisites: Agentforce Guided Shopping Agent configured; buyer identified through the Commerce Customer Verification subagent; Commerce Order and Commerce Cart Management subagents available; standard Add Order to Cart action available.
- Limits: Documentation only; the Commerce Cart Management subagent supports only simple products; qualification rules and localization on Lightning web components aren't supported by the agent; the cited reorder flow adds products to the cart and presents a cart URL; availability depends on org entitlements and configuration; usage consumes Einstein Requests and possibly Data 360 credits.

### CAP-062 — Look up order status with the guided shopping agent
- Stage: STG-ORDERCAPTURE · Route: License-gated · Disposition: In scope
- Lets a buyer ask the Guided Shopping Agent to look up an existing order and returns order status with an order URL.
- Prerequisites: Agentforce Guided Shopping Agent configured; buyer identified through the Commerce Customer Verification subagent; Commerce Order subagent configured with the store URL and order summary URL; standard Look Up Order Summary for Commerce action available.
- Limits: Documentation only; the Commerce Order subagent must be configured with the store URL and order summary URL; the cited order lookup flow returns order status and an order URL; availability depends on org entitlements and configuration; usage consumes Einstein Requests and possibly Data 360 credits.

### CAP-063 — Create a guided shopping agent for a B2B store
- Stage: STG-OPERATIONS · Route: License-gated · Disposition: In scope
- Creates a B2B guided shopping agent from the Agentforce for Guided Shopping - B2B template with its standard subagents, then configures its messaging channel, store URLs and trusted site.
- Prerequisites: Agentforce Studio; Agentforce for Guided Shopping - B2B template; a user selected for the agent; Messaging Settings enabled with an Enhanced Chat channel; store webstore ID and store URL; store domain added as a trusted site.
- Limits: Documentation only; agent creation requires entitlements and configuration that aren't verified in the target org; the Commerce Product Details subagent doesn't support custom branding; the Commerce Cart Management subagent supports only simple products; qualification rules and localization on Lightning web components aren't supported by the agent; data masking is disabled for agents.

### CAP-064 — Author subagents with instructions and actions
- Stage: STG-OPERATIONS · Route: Build workflow · Disposition: In scope
- Defines subagents with a name, description, reasoning instructions, reasoning actions and agent actions, and resolves reasoning instructions in order to build the prompt sent to the language model.
- Prerequisites: Agentforce agent in Agentforce Studio or Builder; subagents added or customized; reasoning actions and agent actions configured; Enterprise, Performance, Unlimited or Developer Edition with the required agent-type add-on licenses.
- Limits: Documentation only; agent topics are renamed subagents beginning April 2026 with no change in functionality; reasoning instructions resolve top to bottom before reasoning and transitions can redirect the conversation before any reasoning occurs; available subagents and actions depend on org configuration and add-on licenses.

### CAP-065 — Control Agent Script flow and subagent transitions
- Stage: STG-OPERATIONS · Route: Build workflow · Disposition: In scope
- Controls Agent Script execution from the start_agent router through subagent reasoning, one-way transitions and before_reasoning or after_reasoning blocks.
- Prerequisites: Agent Script agent; subagent instructions and actions; Agentforce Studio or Builder; configured reasoning actions and transition utilities.
- Limits: Documentation only; transitions are one-way and discard the previous subagent's prompt; after_reasoning doesn't run when a subagent transitions away; before_reasoning and after_reasoning aren't supported with all subagent model configurations; transition behavior and latency depend on agent configuration and must be validated in the target org.

### CAP-066 — Create custom agent actions with Flow, Apex or prompts
- Stage: STG-OPERATIONS · Route: Build workflow · Disposition: In scope
- Creates custom agent actions from the asset library or within an agent using flows, Apex (including Apex REST, invocable methods and named queries) or prompt templates as the reference action, and configures inputs, outputs, loading text and user confirmation.
- Prerequisites: Manage AI Agents permission and permissions required for the agent type; Manage Flow to create or modify flows; Prompt Template Manager to create or modify prompt templates; Agentforce agent in draft state; Apex REST and Apex controller actions require the class, OpenAPI document and metadata deployed to the API catalog.
- Limits: Documentation only; action access depends on the permissions, field-level security and sharing of the referenced flow or Apex; changes require a draft agent; at least one output must be used and when all outputs are hidden the agent summarizes them in natural language; custom actions created in an agent version aren't available in the asset library.

### CAP-067 — Connect agent actions to external services or MuleSoft APIs
- Stage: STG-OPERATIONS · Route: Build integration · Disposition: In scope
- Lets a custom agent action call external services or MuleSoft APIs and expose the response as action inputs and outputs.
- Prerequisites: Custom agent action; external service or MuleSoft API configured; Manage AI Agents permission and permissions for the referenced functionality; draft agent state.
- Limits: Documentation only; access to the custom action depends on the permissions, field-level security and sharing of the referenced functionality; external service and MuleSoft API availability and security boundaries require target-org verification.

### CAP-068 — Enhance agent action responses with custom UI and citations
- Stage: STG-OPERATIONS · Route: Build workflow · Disposition: In scope
- Extends custom actions with custom Lightning Web Components, Lightning types, global copy and Apex citations for knowledge articles, PDF data and external URLs.
- Prerequisites: Custom agent action; Apex classes and metadata; OpenAPI document and API catalog deployment for API-based actions; Agentforce Builder.
- Limits: Documentation only; action availability and security boundaries require org verification; citations show source URLs in agent responses when configured, even if the domain isn't in trusted URLs; custom UI and citation behavior depend on the target org.

### CAP-069 — Use standard agent actions
- Stage: STG-OPERATIONS · Route: OOTB · Disposition: In scope
- Uses the standard action catalog included with agents, including Agentforce Platform actions and B2B Commerce actions such as Add Order to Cart and Look Up Order Summary for Commerce.
- Prerequisites: Permission to access Agentforce; add-on licenses or permissions for standard actions built for specific clouds or products; required per-user subscriptions for certain actions.
- Limits: Documentation only; some standard actions are beta; some standard actions require an additional license or permission and per-user add-on subscriptions, which aren't technically enforced yet but will be; presence in documentation doesn't prove enablement in the target org; using standard actions consumes Einstein Requests if enabled and used.

### CAP-070 — Require user confirmation before agent actions change records
- Stage: STG-OPERATIONS · Route: Configurable · Disposition: In scope
- Lets an agent action that makes a change to a record require user confirmation before the change executes.
- Prerequisites: Custom agent action; Require user confirmation enabled in the action settings.
- Limits: Documentation only; the setting applies to actions that make a change to a record; behavior must be verified in the target org.

### CAP-071 — Apply Einstein Trust Layer and Agentforce guardrails
- Stage: STG-OPERATIONS · Route: Configurable · Disposition: In scope
- Uses Einstein Trust Layer and Agentforce guardrails for zero-data retention, dynamic grounding, prompt defense, toxicity detection, audit and feedback, instruction adherence, trusted URLs and Salesforce access controls.
- Prerequisites: Generative AI features enabled; Einstein Trust Layer setup; org settings for guardrails and trusted URLs; appropriate Agentforce permissions.
- Limits: Documentation only; pattern-based and field-based data masking is disabled for agents and for prompt templates invoked through agent actions; unapproved URLs are replaced with URL_Redacted; Trust Layer services and configuration depend on enabled generative AI features and org settings; pattern-based detection can't guarantee complete accuracy.

### CAP-072 — Test agents and prompt templates in Agentforce Testing Center
- Stage: STG-OPERATIONS · Route: License-gated · Disposition: In scope
- Runs batch tests of agents and prompt templates for response accuracy, subagent and action recognition, knowledge retrieval and quality metrics such as completeness, coherence, conciseness, latency and instruction adherence.
- Prerequisites: Agentforce editions and add-on licenses; Testing Center access in Agentforce Studio or Setup; generated or uploaded test scenarios.
- Limits: Documentation only; testing agents can modify CRM data, so Testing Center should be used only in a sandbox environment; availability depends on edition and add-on licenses; reported tools and metrics depend on enabled features and permissions in the target org.

### CAP-073 — Monitor agent performance with Agentforce Observability
- Stage: STG-OPERATIONS · Route: License-gated · Disposition: In scope
- Monitors agent performance with Agent Analytics, session tracing, intent clustering and tagging, session and intent views and Agent Health alerts.
- Prerequisites: Agentforce Observability available in Enterprise, Performance or Unlimited Editions with Salesforce Foundations or Agentforce 1 Edition; add-on licenses vary by agent type; Session Tracing and other observability toggles enabled from Setup.
- Limits: Documentation only; availability depends on edition and add-on licenses; Session Tracing must be enabled before other observability tools have data; reported tools and metrics depend on enabled features and permissions in the target org; observability uses the Analytics Foundation data model.

### CAP-074 — Create and ground prompt templates in Prompt Builder
- Stage: STG-OPERATIONS · Route: Build workflow · Disposition: In scope
- Creates reusable prompt templates in Prompt Builder and grounds them with CRM merge fields, flows, Apex, Data 360 data model objects, related lists and data graphs; template-triggered prompt flows add logic and retrieve Data 360 objects.
- Prerequisites: Prompt Builder available with Einstein for Platform, Einstein or Agentforce for Sales or Service add-on or Agentforce Foundations; Prompt Template Manager or Customize Application permission; Data Cloud permission for retrievers; flow and Apex inputs that match the prompt template inputs.
- Limits: Documentation only; flow inputs are all required and Apex inputs are optional unless marked required; changing flow or Apex inputs can break the prompt template; data graphs must match supported object inputs and don't support DMO template inputs, lookup fields or subgraphs; available prompt template types and grounding behavior depend on org configuration.

### CAP-075 — Connect and ingest data into Data 360
- Stage: STG-OPERATIONS · Route: Build integration · Disposition: In scope
- Connects external and Salesforce data sources to Data 360 with connectors, SDKs, the Ingestion API, MuleSoft or third-party integrations and creates data streams that ingest source data into data lake objects.
- Prerequisites: Data 360 entitlement; connector or source setup; data space; data stream mapping to data lake objects and data model objects.
- Limits: Documentation only; connector availability and release status vary and must be confirmed for the target org; refresh behavior depends on connector type; data ingestion and Data 360 data streams consume credits; connectors still use Data Cloud naming in places.

### CAP-076 — Integrate and query Data 360 with APIs and SDKs
- Stage: STG-OPERATIONS · Route: Build integration · Disposition: In scope
- Uses the Data 360 API, Connect API and SDKs to integrate data, run queries and access profiles, calculated insights, identity resolution rulesets, data source records and metadata.
- Prerequisites: Data 360 tenant; API and SDK access; Connect API uses Apex classes for a subset of operations; org entitlements and setup.
- Limits: Documentation only; the Data 360 API is tenant-specific and Connect API is part of the Salesforce Platform; API access, authentication and limits must be verified in the target org; Data 360 availability remains unverified.

### CAP-077 — Model and customize data with Data 360 DMOs
- Stage: STG-OPERATIONS · Route: Configurable · Disposition: In scope
- Views, creates, edits and relates data model objects (DMOs) to organize harmonized data for segmentation and activation, including mapping data lake object fields to a DMO.
- Prerequisites: Data 360 data space; data lake objects and data streams; access to the Data 360 data model.
- Limits: Documentation only; a DMO category can change only from Profile to Other or Other to Profile and only when the object isn't used in segmentation or activation; DMO relationships are one-to-one or many-to-one; DMO changes must be verified in the target org.

### CAP-078 — Unify profiles with Data 360 identity resolution
- Stage: STG-OPERATIONS · Route: Configurable · Disposition: In scope
- Runs identity resolution rulesets on source profile data to generate unified profiles across source records, including real-time identity resolution.
- Prerequisites: Data 360 source profile data; data model objects; identity resolution ruleset; unified profile data space.
- Limits: Documentation only; unified profiles are not golden records and don't pick winning values or override source data; rulesets process as frequently as every 60 minutes to 24 hours depending on the data source; identity resolution consumes credits.

### CAP-079 — Define calculated, streaming and real-time insights
- Stage: STG-OPERATIONS · Route: Configurable · Disposition: In scope
- Defines and calculates calculated, streaming and real-time insights as multidimensional metrics on Data 360 data for segmentation, activation and analysis.
- Prerequisites: Data 360 data; data model objects; calculated insight or streaming data sources; visual builder or SQL authoring; permissions.
- Limits: Documentation only; streaming insights aren't supported in segmentation and activation; real-time insights require a real-time data graph; insights consume Data 360 credits; metric definitions and recompute behavior must be verified.

### CAP-080 — Create and activate Data 360 segments
- Stage: STG-OPERATIONS · Route: Configurable · Disposition: In scope
- Creates standard, real-time, waterfall and dynamic segments on data model objects and publishes them to activation targets on a schedule or on demand.
- Prerequisites: Data 360 data model; data model objects; activation targets; permissions to create and publish segments.
- Limits: Documentation only; composite keys require manual queries because Segment Canvas joins on a single field; real-time segments can't use exclusion criteria or nested batch segments and don't support segment counts or manual publish; segmentation consumes Data 360 credits.

### CAP-081 — Create, connect and activate predictive models
- Stage: STG-OPERATIONS · Route: Configurable · Disposition: In scope
- Creates predictive models in Data 360 with clicks or templates for clustering, forecasting, sentiment analysis and topic classification, connects external models and activates models for inference.
- Prerequisites: Data 360; AI Models (formerly Einstein Studio); training data; model activation before use.
- Limits: Documentation only; the cited page uses both Einstein Studio and AI Models names; model availability depends on activation and permissions; predictive model monitoring is needed to maintain accuracy and detect data quality or connectivity issues.

### CAP-082 — Consume predictions, prescriptions and top predictors
- Stage: STG-OPERATIONS · Route: Build workflow · Disposition: In scope
- Uses activated predictive models to get predictions, prescriptions and top predictors on demand, in batches or in streams through flows, prediction jobs, batch data transforms, agents, prompt templates, Apex and REST.
- Prerequisites: Activated predictive model; Data 360; Flow, Apex or REST access; model permissions.
- Limits: Documentation only; model availability depends on activation and permissions; inference usage consumes Data 360 credits; predictive outputs must be verified in the target org.

### CAP-083 — Trigger flows from Data 360 data changes
- Stage: STG-OPERATIONS · Route: Build workflow · Disposition: In scope
- Creates Data Cloud-triggered flows that run when a new or changed record in a mapped DMO, calculated insight object or accelerated external object meets the start conditions.
- Prerequisites: Flow; DMO mapped as part of a data stream; calculated insight object or accelerated BYOL external object; Flow and Data 360 permissions such as Manage Flow, View Setup, View All Data, Data Cloud User and read access to DMOs and calculated insight objects.
- Limits: Documentation only; triggered flows ignore existing records and don't run on flow activation or DMO mapping; data stream refresh, connector or ingestion API loads trigger only when they produce a qualifying record change; non-accelerated BYOL external objects can't trigger; data volume, flow complexity and refresh schedule can delay the flow.

### CAP-084 — Send Data 360 events to targets with data actions
- Stage: STG-OPERATIONS · Route: Build integration · Disposition: In scope
- Creates data actions that monitor data model object and calculated insight object changes and send events to Salesforce Platform Event, Marketing Cloud Engagement, Webhook or Amazon Kinesis targets.
- Prerequisites: Data 360; data action target created for the chosen target type; data action conditions; target-specific setup such as webhook secret key or Kinesis stream.
- Limits: Documentation only; data action targets created by an integration user are read-only and can't be edited, disabled or deleted; delivery to external subscribers is subject to Data 360 delivery allocation limits; data actions and streaming usage consume Data 360 credits; target behavior must be verified.

### CAP-085 — Package and deploy Data 360 metadata with data kits
- Stage: STG-OPERATIONS · Route: Configurable · Disposition: In scope
- Packages Data 360 metadata such as data streams, batch data transforms, calculated insights and data graphs in standard or DevOps data kits and deploys them to a target org data space.
- Prerequisites: Data 360; Data Cloud Architect permission set to deploy components; managed package for a standard data kit; matching project, database, dataset, schema and table names; deployment sequence defined in the publisher org.
- Limits: Documentation only; deployment follows the publisher-defined order and stops on failure; source and target project, database, dataset, schema and table names must match or deployment fails; standard data kits deploy to any data space while DevOps data kits deploy only to the same data space; deployment must be verified in the target org.

### CAP-086 — Build Tableau Next analytics on Data 360
- Stage: STG-OPERATIONS · Route: License-gated · Disposition: In scope
- Uses Data 360 as the unified data layer and Tableau Semantics as the semantic layer to build Tableau Next workspaces, visualizations and dashboards and ask questions with conversational analytics.
- Prerequisites: Tableau Next, Tableau Semantics and Data 360 licenses and setup; Tableau Next Platform Analyst permission set; semantic models; data space; Data Cloud Architect permission set and change set permissions for data kit deployment.
- Limits: Documentation only; Tableau Next and Data 360 integration depends on enabled licenses and setup; Tableau Next assets deploy from a DevOps data kit in the order semantic models, workspaces, visualizations and dashboards; deployment fails if the publishing sequence isn't updated and preview sandbox release version rules apply.

### CAP-087 — Track Data 360 credit consumption
- Stage: STG-OPERATIONS · Route: License-gated · Disposition: In scope
- Monitors Data 360 usage in Digital Wallet and maps consumed usage types to Data Services credits or Flex Credits based on the org's license and contract.
- Prerequisites: Data 360 license and contract; Digital Wallet access; review of the org's licenses and consumption card.
- Limits: Documentation only; billing depends on the org's license and contract; credits before and after February 24, 2026 use different models; Flex Credit multipliers and volume tiers aren't verified; Data 360 Profiles licenses unmeter some usage types; actual rates must be confirmed in the contract.

### CAP-088 — Enable Commerce Einstein for storefront personalization
- Stage: STG-CATALOG · Route: Configurable · Disposition: In scope
- Enables Commerce Einstein so merchandisers can turn on storefront activity tracking, turn on semantic search and configure Einstein recommendations.
- Prerequisites: Commerce Einstein enabled; Content Security Policy trusted site added for the Commerce Einstein domain before turning on storefront activity tracking and semantic search; shopper cookies and session storage allowed as required.
- Limits: Documentation only; deployment can take up to 24 hours; catalog changes are sent to Commerce Einstein every 7 days by default and manual reindexing can take up to 24 hours; storefront activity tracking uses cookies and session storage; functionality and data use must be verified in the target org.

### CAP-089 — Show product recommendations on B2B store pages
- Stage: STG-CATALOG · Route: Configurable · Disposition: In scope
- Adds a Carousel component with the Product Recommendations data source to B2B store pages and configures the source, recommender type and minimum product count.
- Prerequisites: Commerce Einstein enabled; Experience Builder; Carousel and Product Card components; source and recommender selected for the page; store published.
- Limits: Documentation only; recommendations rely on shopper activity data and may not appear or may show fallback recommendations when data is insufficient; available recommenders depend on the selected source and page configuration; the default Hide Fewer Than value is 1; feature availability depends on store configuration.

### CAP-090 — Generate account briefs and interaction summaries with Agentforce Account Management
- Stage: STG-OPERATIONS · Route: License-gated · Disposition: In scope
- Uses Agentforce Account Management to research accounts, create account briefs for meetings, summarize recent calls, emails and notes, and recommend next steps.
- Prerequisites: Agentforce Account Management available with Agentforce for Sales or Agentforce for an Industry add-on or Agentforce 1 Sales or Industry Edition; each user requires the add-on to access the actions; internal data such as opportunities, service cases, contacts and account plans and external web data.
- Limits: Documentation only; the cited page describes account briefs and interaction summaries rather than a separately named talking points feature; required add-on licenses vary and must be verified in the target org; notifications for account field updates aren't available in Slack.

### CAP-091 — Suggest and apply account field updates with Agentforce Account Management
- Stage: STG-OPERATIONS · Route: License-gated · Disposition: In scope
- Uses Agentforce Account Management to keep account text fields current from recent notes, calls and emails, with automatic updates or suggestions that a user can accept, decline or edit.
- Prerequisites: Agentforce Account Management add-on; admin setup for each field to update automatically or require review; Account Intelligence view.
- Limits: Documentation only; the page describes field update suggestions and automatic updates in the Account Intelligence view; notifications for account field updates aren't available in Slack; behavior and permissions must be verified in the target org.

## Stories

# US-001 — Choose a permitted product quantity

- Stage: Cart & checkout
- Capabilities: CAP-005 — Prepare a valid shopping cart
- Screens: SCR-001; SCR-015
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to select a permitted product quantity, so that I can prepare a valid order.

## Scope
Standard quantity rule setup on a simple product or variation. Shows minimum, maximum and increment and prevents adding an invalid quantity.

## Out of scope
Unit conversion, clinical limits, cross order quota, custom or headless cart enforcement and pricing beyond the standard cart component.

## Acceptance criteria

### US-001-AC-01 — Positive — Quantity rule is shown and applied
```gherkin
@US-001-AC-01 @positive @opt-cap005-01 @opt-cap005-02 @opt-cap005-04
Scenario: Quantity rule is shown and applied
  Given an authorized buyer opens a product with a configured purchase quantity rule
  And the rule display is enabled with minimum 5, maximum 50 and increment 5
  When selects a quantity allowed by the rule
  Then minimum 5, maximum 50 and increment 5 are shown and the selected quantity is accepted
  # Evidence: Product page quantity display and accepted cart quantity; rule display on the product page from screen map, SRC-001 documents rule values only  Verification: NOT RUN
```

### US-001-AC-02 — Negative — Reject or correct an invalid quantity
```gherkin
@US-001-AC-02 @negative @opt-cap005-01 @opt-cap005-08
Scenario: Reject or correct an invalid quantity
  Given a cart line with a valid quantity
  And the configured rule is minimum 5, maximum 50, increment 5
  When the buyer sets a quantity that is not a multiple of the increment
  Then the cart line does not keep that quantity
  # Evidence: Cart line quantity after each invalid attempt  Verification: NOT RUN
```


---

# US-002 — Review, update and remove cart lines

- Stage: Cart & checkout
- Capabilities: CAP-005 — Prepare a valid shopping cart
- Screens: SCR-001
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to review, update and remove cart lines, so that my cart contains the intended products and quantities.

## Scope
Standard cart component for an authorized buyer. Reviews cart lines and subtotal, applies a valid quantity change, removes a line and shows the empty cart state when the last line is removed.

## Out of scope
Guest quick order, wishlist transfer, promotions and coupons, saved carts and pricing beyond the standard cart component.

## Acceptance criteria

### US-002-AC-01 — Positive — Review cart lines and subtotal
```gherkin
@US-002-AC-01 @positive @opt-cap005-01 @opt-cap005-03
Scenario: Review cart lines and subtotal
  Given an authorized buyer has a cart with a priced product at a valid quantity and no promotion
  When the buyer reviews the cart
  Then the product, quantity and product subtotal are displayed
  # Evidence: Cart line and subtotal display  Verification: NOT RUN
```

### US-002-AC-02 — Positive — Change a cart line to a valid quantity
```gherkin
@US-002-AC-02 @positive @opt-cap005-01
Scenario: Change a cart line to a valid quantity
  Given a cart line with a valid quantity
  When the buyer changes the quantity to a valid value
  Then the cart line and product subtotal recalculate
  # Evidence: Recalculated cart line and product subtotal  Verification: NOT RUN
```

### US-002-AC-03 — Permission — Deny access to another account cart
```gherkin
@US-002-AC-03 @permission @opt-cap005-01
Scenario: Deny access to another account cart
  Given a buyer is authorized for Account A and not for Account B
  When the buyer attempts to open or change a cart line belonging to Account B
  Then access is denied without exposing product, price or quantity and no cart line changes
  # Evidence: Access denial response and unchanged Account B cart line; cross-account denial not in excerpts, sharing behavior inferred  Verification: NOT RUN
```

### US-002-AC-04 — Positive — Remove the last cart line
```gherkin
@US-002-AC-04 @positive @opt-cap005-01
Scenario: Remove the last cart line
  Given a cart with one cart line
  When the buyer removes the last line
  Then the line is removed
  And the empty cart state appears
  # Evidence: Empty-cart state and cart line count of zero  Verification: NOT RUN
```


---

# US-003 — Submit a purchase order checkout

- Stage: Cart & checkout
- Capabilities: CAP-006 — Submit a purchase-order checkout
- Screens: SCR-002; SCR-003
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As an authorized hospital buyer, I want to submit an order with a purchase order reference, so that I can receive a confirmation reference for replenishment.

## Scope
Standard purchase order component for one authorized buyer and account. Captures a purchase order reference, shows recalculated charges, submits the order and displays a confirmation reference.

## Out of scope
Invoicing, credit approval, payment collection and gateway configuration; guest checkout; order changes after submission.

## Acceptance criteria

### US-003-AC-01 — Positive — Submit a purchase order checkout
```gherkin
@US-003-AC-01 @positive @opt-cap006-01 @opt-cap006-02 @opt-cap006-03 @opt-cap006-04
Scenario: Submit a purchase order checkout
  Given an authorized buyer on an active account has a cart that passes validation
  And delivery and tax are configured
  And a published purchase order component is available
  And the buyer has entered a valid purchase order reference and reviewed the recalculated charges
  When the buyer submits the order
  Then an order confirmation reference is shown
  # Evidence: Confirmation reference and the created order record; purchase-order field not in excerpts; SRC-003 documents order creation on place order  Verification: NOT RUN
```

### US-003-AC-02 — Negative — Block a missing purchase order reference
```gherkin
@US-003-AC-02 @negative @opt-cap006-01
Scenario: Block a missing purchase order reference
  Given an authorized buyer has a cart that passes validation
  And the purchase order reference is empty
  When the buyer attempts to submit the order
  Then submission is blocked with an actionable error and no confirmation reference is issued
  # Evidence: Validation error and absence of confirmation reference; validation message not in excerpts  Verification: NOT RUN
```

### US-003-AC-03 — Failure — Reconcile an uncertain submission before retry
```gherkin
@US-003-AC-03 @failure @opt-cap006-01
Scenario: Reconcile an uncertain submission before retry
  Given the buyer has submitted a purchase order checkout and the outcome is pending or failed
  When the buyer attempts to retry the submission
  Then the existing pending or failed submission status is shown
  And no second order reference is created
  # Evidence: Submission status and single order record; duplicate prevention inferred; SRC-003 says Start Checkout reuses an existing session ; Edge case, owner decision OQ-01: not tested  Verification: NOT RUN
```


---

# US-004 — Enable a business or person account as a buyer account

- Stage: Buyer access
- Capabilities: CAP-007 — Enable buyer accounts
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to enable a business or person account as a buyer account, so that authorized contacts can access the store as buyer users.

## Scope
Enable an existing business account or person account as a buyer account and create buyer users from its contacts.

## Out of scope
Disabling a buyer account and its removal of buyer group associations; target org role and permission verification; self registration, login and identity provider setup.

## Acceptance criteria

### US-004-AC-01 — Positive — Enable a business account as a buyer
```gherkin
@US-004-AC-01 @positive @opt-cap007-01 @opt-cap007-02 @opt-cap007-03
Scenario: Enable a business account as a buyer
  Given a B2B Lightning Web Runtime (LWR) store exists
  And a business account exists
  And a contact exists on the account
  And the account currency is set
  When the administrator selects Enable as Buyer on the business account
  Then the business account is enabled as a buyer account
  # Evidence: Account record shows buyer enabled  Verification: NOT RUN
```

### US-004-AC-02 — Positive — Enable a person account as a buyer
```gherkin
@US-004-AC-02 @positive @opt-cap007-01 @opt-cap007-02
Scenario: Enable a person account as a buyer
  Given a B2B Lightning Web Runtime (LWR) store exists
  And a person account exists
  When the administrator enables the person account as a buyer account
  Then the person account is enabled as a buyer account
  # Evidence: Account record shows buyer enabled for the person account  Verification: NOT RUN
```

### US-004-AC-03 — Positive — Enable a contact as a customer user
```gherkin
@US-004-AC-03 @positive @opt-cap007-01 @opt-cap007-04 @opt-cap007-05
Scenario: Enable a contact as a customer user
  Given a business account is enabled as a buyer
  And a contact exists on the account
  And an External Apps license or higher, a profile and the Buyer permission set are available
  When the administrator enables the contact as a customer user
  Then the contact is enabled as a customer user for the buyer account
  # Evidence: A customer user exists for the contact with the chosen license, profile and permission set  Verification: NOT RUN
```

### US-004-AC-04 — Permission — Deny store access without the Buyer permission set
```gherkin
@US-004-AC-04 @permission @opt-cap007-05
Scenario: Deny store access without the Buyer permission set
  Given a contact is enabled as a customer user
  And that customer user has no Buyer permission set
  When the customer user signs in to the store
  Then store access is denied
  # Evidence: Store access is denied for the contact  Verification: NOT RUN
```


---

# US-005 — Associate a buyer group with a store and assign accounts

- Stage: Buyer access
- Capabilities: CAP-008 — Manage buyer group store access
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to associate an account based buyer group with a store and assign buyer accounts to it, so that buyers in those accounts receive the store access, price books and entitlement policies tied to the group.

## Scope
Create an account based buyer group, assign buyer accounts, and associate the buyer group with a store.

## Out of scope
Product and price outcomes for buyers, which depend on store, market and entitlement configuration; disabling buyer accounts; price book and entitlement policy setup.

## Acceptance criteria

### US-005-AC-01 — Positive — Assign buyer accounts to an account based buyer group
```gherkin
@US-005-AC-01 @positive @opt-cap008-01 @opt-cap008-04
Scenario: Assign buyer accounts to an account based buyer group
  Given an account based buyer group exists
  And buyer accounts exist
  And an administrator has permission to manage buyer group members
  When the administrator assigns buyer accounts to the buyer group
  Then the accounts are listed as buyer group members
  # Evidence: Buyer group member records for the assigned accounts  Verification: NOT RUN
```

### US-005-AC-02 — Positive — Associate a buyer group with a store
```gherkin
@US-005-AC-02 @positive @opt-cap008-01 @opt-cap008-03 @opt-cap008-05 @opt-cap008-06
Scenario: Associate a buyer group with a store
  Given an account based buyer group exists
  And a B2B store exists
  And entitlement policies and price books exist for the buyer population
  When the administrator associates the buyer group with the store
  Then the store is associated with the buyer group
  # Evidence: Buyer group store association record  Verification: NOT RUN
```

### US-005-AC-03 — Permission — Deny unassigning another user's account without Modify All Data
```gherkin
@US-005-AC-03 @permission @opt-cap008-07
Scenario: Deny unassigning another user's account without Modify All Data
  Given an account was added to the buyer group by another user
  And a user can edit the buyer group but does not have Modify All Data on Buyer Group
  When the user attempts to unassign the account from the buyer group
  Then the unassignment is denied
  And the account remains a buyer group member
  # Evidence: Permission response and remaining buyer group member record  Verification: NOT RUN
```


---

# US-006 — View profile details and change password

- Stage: Buyer access
- Capabilities: CAP-011 — Buyer profile and address self-service
- Screens: SCR-007; SCR-008; SCR-009
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to view my profile details and change my password, so that I can keep my buyer profile current and maintain access to my account.

## Scope
View profile details and change the password from My Account pages.

## Out of scope
Password policy, SSO, MFA and identity provider setup; login and forgot password (CAP-012); page layout and menu options, which depend on Experience Builder configuration.

## Acceptance criteria

### US-006-AC-01 — Positive — View profile details
```gherkin
@US-006-AC-01 @positive @opt-cap011-01 @opt-cap011-02
Scenario: View profile details
  Given an authenticated buyer exists
  And the buyer account and contact exist
  And the My Account, Profile and Change Password pages are available
  When the buyer opens the Profile page
  Then profile details for the buyer are shown
  # Evidence: Profile page displays buyer profile details  Verification: NOT RUN
```

### US-006-AC-02 — Positive — Change the account password
```gherkin
@US-006-AC-02 @positive @opt-cap011-01 @opt-cap011-02
Scenario: Change the account password
  Given an authenticated buyer exists
  And the Change Password page is available
  When the buyer submits a valid password change
  Then the password is changed and the page shows the success state
  # Evidence: Change Password page success state; success and validation display inferred, not in excerpts  Verification: NOT RUN
```

### US-006-AC-03 — Failure — Reject a password change with validation feedback
```gherkin
@US-006-AC-03 @failure @opt-cap011-01 @opt-cap011-08
Scenario: Reject a password change with validation feedback
  Given an authenticated buyer is on the Change Password page
  When the buyer submits a new password that fails configured validation
  Then validation feedback is shown
  And the password is not changed
  # Evidence: Validation feedback on the Change Password page and unchanged password state; success and validation display inferred, not in excerpts  Verification: NOT RUN
```


---

# US-007 — Add and edit saved billing and shipping addresses

- Stage: Buyer access
- Capabilities: CAP-011 — Buyer profile and address self-service
- Screens: SCR-010; SCR-011
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to add and edit saved billing and shipping addresses, so that my buyer account keeps accurate delivery and billing addresses.

## Scope
Add and edit saved billing and shipping addresses on the Address List and Address Form pages.

## Out of scope
Removing addresses (US-008); default address selection at checkout; page layout and menu options, which depend on Experience Builder configuration.

## Acceptance criteria

### US-007-AC-01 — Positive — Add a saved address
```gherkin
@US-007-AC-01 @positive @opt-cap011-01 @opt-cap011-02 @opt-cap011-03 @opt-cap011-04
Scenario: Add a saved address
  Given an authenticated buyer exists
  And the buyer account and contact exist
  And the Address List and Address Form pages are available
  When the buyer saves a billing or shipping address
  Then the address appears in the Address List with the selected type
  # Evidence: Address List row and Contact Point Address record for the buyer account  Verification: NOT RUN
```

### US-007-AC-02 — Positive — Edit a saved address
```gherkin
@US-007-AC-02 @positive @opt-cap011-01 @opt-cap011-03 @opt-cap011-04
Scenario: Edit a saved address
  Given an authenticated buyer has a saved billing address
  And the Address List and Address Form pages are available
  When the buyer saves an edit to the saved address
  Then the updated address appears in the Address List
  # Evidence: Updated Address List row and Contact Point Address record  Verification: NOT RUN
```

### US-007-AC-03 — Failure — Reject a country or state value that is not in ISO format
```gherkin
@US-007-AC-03 @failure @opt-cap011-01 @opt-cap011-06
Scenario: Reject a country or state value that is not in ISO format
  Given an authenticated buyer is on the Address Form page
  When the buyer submits a country or state value that is not an ISO code
  Then the address is not saved with that value
  # Evidence: No Contact Point Address record stores a non-ISO country or state value  Verification: NOT RUN
```

### US-007-AC-04 — Boundary — Reject an address above the account limit
```gherkin
@US-007-AC-04 @boundary @opt-cap011-01 @opt-cap011-03 @opt-cap011-05
Scenario: Reject an address above the account limit
  Given the buyer account has 2,000 contact point addresses
  And the buyer is on the Address Form page
  When the buyer submits another address
  Then the address is not saved
  And the account still has 2,000 contact point addresses
  # Evidence: Account Contact Point Address count remains 2,000 and no new address appears; storefront behavior at the limit inferred from admin documentation ; Platform limit, owner decision OQ-04: not tested  Verification: NOT RUN
```


---

# US-008 — Remove a saved address

- Stage: Buyer access
- Capabilities: CAP-011 — Buyer profile and address self-service
- Screens: SCR-010
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to remove a saved address, so that my address list holds only addresses I use.

## Scope
Remove a saved billing or shipping address from the Address List page, with a delete confirmation.

## Out of scope
Adding and editing addresses (US-007); the address limit; page layout and menu options, which depend on Experience Builder configuration.

## Acceptance criteria

### US-008-AC-01 — Positive — Remove the only saved address
```gherkin
@US-008-AC-01 @positive @opt-cap011-01 @opt-cap011-03 @opt-cap011-13 @opt-cap011-14
Scenario: Remove the only saved address
  Given an authenticated buyer has one saved address
  And the Address List page is available
  When the buyer removes the saved address
  Then the address is removed from the Address List
  And the empty state is shown
  # Evidence: Address List empty state and Contact Point Address record removal  Verification: NOT RUN
```

### US-008-AC-02 — Negative — Cancel removal of a saved address
```gherkin
@US-008-AC-02 @negative @opt-cap011-01 @opt-cap011-03 @opt-cap011-14
Scenario: Cancel removal of a saved address
  Given an authenticated buyer has a saved address
  And the Address List page is available
  When the buyer cancels the delete confirmation
  Then the address remains in the Address List
  # Evidence: Address List still shows the saved address; delete confirmation from screen keyStates, not in excerpts  Verification: NOT RUN
```


---

# US-009 — Register as a buyer from the storefront

- Stage: Buyer access
- Capabilities: CAP-009 — Buyer self-registration
- Screens: SCR-005
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to create a buyer account from the Register page, so that I can sign in and access my buyer account.

## Scope
Self registration from the Register page with the configured profile, permission set group, account record type and default buyer groups.

## Out of scope
Identity verification, password policy, SSO and identity provider setup; default group assignment beyond 20; manual buyer group assignment.

## Acceptance criteria

### US-009-AC-01 — Positive — Register a buyer from the Register page
```gherkin
@US-009-AC-01 @positive @opt-cap009-01 @opt-cap009-02 @opt-cap009-03 @opt-cap009-04 @opt-cap009-05
Scenario: Register a buyer from the Register page
  Given the store is published
  And site membership is configured for the customer profile
  And self registration is enabled with an account record type and optional permission set group
  When the visitor submits the registration form with valid details
  Then a buyer account is created for the visitor
  And the Register page shows a success or verification pending state
  # Evidence: Buyer account record and Register page confirmation state; display state from screen keyStates, not in excerpts  Verification: NOT RUN
```

### US-009-AC-02 — Boundary — Assign the maximum default buyer groups
```gherkin
@US-009-AC-02 @boundary @opt-cap009-01 @opt-cap009-04 @opt-cap009-06
Scenario: Assign the maximum default buyer groups
  Given self registration is configured with 20 default account based buyer groups
  When the visitor completes self registration
  Then the new buyer account is assigned to the 20 default buyer groups
  # Evidence: Buyer group membership records show 20 default groups  Verification: NOT RUN
```

### US-009-AC-03 — Failure — Reject an invalid registration form
```gherkin
@US-009-AC-03 @failure @opt-cap009-01 @opt-cap009-08
Scenario: Reject an invalid registration form
  Given the Register page is available with self registration enabled
  When the visitor submits the registration form with invalid or missing details
  Then the Register page shows an error state
  And no buyer account is created
  # Evidence: Register page error state and no new buyer account record; display state from screen keyStates, not in excerpts  Verification: NOT RUN
```


---

# US-010 — Shop and check out as a guest

- Stage: Buyer access
- Capabilities: CAP-010 — Guest browsing and guest checkout
- Screens: SCR-012; SCR-013
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a guest shopper, I want to browse, build a cart and place an order as a guest, and keep my cart if I sign in, so that I can buy without an account.

## Scope
Guest browsing, guest cart, standard guest checkout, and Preserve Guest Cart on sign in when guest access is enabled.

## Out of scope
Guest order lookup (owner decision DEC-007); authenticated buyer pricing, saved carts and order history; store template availability and product eligibility; field-level security setup.

## Acceptance criteria

### US-010-AC-01 — Positive — Browse the store as a guest
```gherkin
@US-010-AC-01 @positive @opt-cap010-01 @opt-cap010-02 @opt-cap010-03
Scenario: Browse the store as a guest
  Given guest access is enabled
  And entitlements and price books are assigned to the market
  And product field level security allows guest search fields
  When the guest shopper browses the store
  Then the guest sees products allowed by the guest buyer profile entitlements
  # Evidence: Guest storefront product view  Verification: NOT RUN
```

### US-010-AC-02 — Positive — Keep a guest cart after sign in
```gherkin
@US-010-AC-02 @positive @opt-cap010-01 @opt-cap010-04
Scenario: Keep a guest cart after sign in
  Given Preserve Guest Cart is enabled
  And the guest has items in the cart
  When the guest signs in to the store
  Then the guest cart items remain in the cart
  # Evidence: Cart lines before and after sign-in  Verification: NOT RUN
```

### US-010-AC-03 — Failure — Block guest browsing when guest access is disabled
```gherkin
@US-010-AC-03 @failure @opt-cap010-01
Scenario: Block guest browsing when guest access is disabled
  Given guest access is disabled for the store
  When an unauthenticated shopper opens the store
  Then guest browsing is not available
  And the shopper cannot view guest products
  # Evidence: Guest buyer profile has no assigned buyer groups and the storefront shows no guest products  Verification: NOT RUN
```

### US-010-AC-04 — Positive — Place an order as a guest
```gherkin
@US-010-AC-04 @positive @opt-cap010-01 @opt-cap010-04
Scenario: Place an order as a guest
  Given guest access and guest checkout are enabled
  And the guest has items in the cart
  When the guest enters contact and delivery details and submits the order at checkout
  Then the order is created
  And the guest sees the order confirmation page
  # Evidence: Order confirmation page and order record for the guest session  Verification: NOT RUN
```


---

# US-011 — Sign in and recover store access

- Stage: Buyer access
- Capabilities: CAP-012 — Buyer login and password management
- Screens: SCR-004; SCR-006
- Persona: Buyer
- Route: OOTB
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to sign in and request a password reset from storefront pages, so that I can access and maintain my buyer account.

## Scope
Standard Experience Builder login and forgot password pages.

## Out of scope
Change password: US-006 (CAP-011); password policy, SSO, MFA, identity-provider setup and redirect rules; login provider configuration; storefront page layout beyond the standard pages.

## Acceptance criteria

### US-011-AC-01 — Positive — Sign in from the Login page
```gherkin
@US-011-AC-01 @positive @opt-cap012-01 @opt-cap012-02 @opt-cap012-03
Scenario: Sign in from the Login page
  Given the Experience Cloud site login pages are configured and published
  And a registered buyer user exists
  When the buyer submits valid sign in credentials
  Then the buyer is signed in to the store
  # Evidence: Signed-in session  Verification: NOT RUN
```

### US-011-AC-02 — Positive — Submit a forgot password request
```gherkin
@US-011-AC-02 @positive @opt-cap012-01 @opt-cap012-02
Scenario: Submit a forgot password request
  Given the Forgot Password page is available
  When the buyer submits the Forgot Password form
  Then the page shows the submitted state
  # Evidence: Forgot Password page submitted state; display state from screen keyStates, not in excerpts  Verification: NOT RUN
```

### US-011-AC-03 — Failure — Reject invalid login credentials
```gherkin
@US-011-AC-03 @failure @opt-cap012-01 @opt-cap012-06
Scenario: Reject invalid login credentials
  Given the Login page is available
  When the buyer submits invalid sign in credentials
  Then the Login page shows a validation error
  # Evidence: Validation error on the Login page and no signed-in session; display state from screen keyStates, not in excerpts  Verification: NOT RUN
```


---

# US-012 — Switch to an external managed account and act on its behalf

- Stage: Buyer access
- Capabilities: CAP-013 — External account switching for buyer managers
- Screens: SCR-031
- Persona: Buyer
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a designated buyer manager, I want to switch to an external managed account and buy or manage users according to my privileges, so that I can act for an external account I manage.

## Scope
Account switching from the profile menu to external managed accounts with Buy For or Manage Users privileges.

## Out of scope
Buyer account enablement and buyer group setup (CAP-007, CAP-008); account switching for person accounts; more than 200 external managed accounts per user; external account sharing setup.

## Acceptance criteria

### US-012-AC-01 — Positive — Switch to an external managed account and buy for it
```gherkin
@US-012-AC-01 @positive @opt-cap013-01 @opt-cap013-02 @opt-cap013-04 @opt-cap013-05 @opt-cap013-07
Scenario: Switch to an external managed account and buy for it
  Given the buyer manager has the Buyer Manager permission set with system permissions and Customer Community Plus
  And accounts are in buyer groups assigned to the same store
  And a business external managed account is configured with Buy For access
  And Account Switcher is on the profile menu
  When the buyer manager selects the external managed account from Account Switcher
  Then the store context switches to the external account
  And the buyer manager can place an order for that account
  # Evidence: Effective account context and order reference for the external account  Verification: NOT RUN
```

### US-012-AC-02 — Permission — Deny user management without delegated rights
```gherkin
@US-012-AC-02 @permission @opt-cap013-01 @opt-cap013-03
Scenario: Deny user management without delegated rights
  Given the buyer manager can switch to the external account with Buy For access
  And the buyer manager lacks delegated external user administration
  When the buyer manager attempts to manage users for the external account
  Then user management is denied
  And external account users remain unchanged
  # Evidence: Permission response and external account user list  Verification: NOT RUN
```

### US-012-AC-03 — Boundary — Stop at the external managed account limit
```gherkin
@US-012-AC-03 @boundary @opt-cap013-06
Scenario: Stop at the external managed account limit
  Given the buyer manager has 200 external managed accounts
  When an administrator attempts to configure another external managed account for the buyer manager
  Then the additional external managed account is not created
  And the count remains 200
  # Evidence: External Managed Account count remains 200; behavior beyond 200 inferred from the documented limit ; Platform limit, owner decision OQ-04: not tested  Verification: NOT RUN
```


---

# US-013 — Organize products in catalogs and assign them to the store

- Stage: Store & catalog
- Capabilities: CAP-014 — Manage product catalog and categories
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to organize products into catalogs and category hierarchies and assign them to the store, so that buyers can browse the assortment assigned to the store.

## Scope
Create product catalogs and categories, assign products to categories, and assign the catalog to the B2B Lightning Web Runtime (LWR) store.

## Out of scope
Category depth limits, product count limits and entitlement filtering outcomes; storefront page design; custom objects.

## Acceptance criteria

### US-013-AC-01 — Positive — Assign a product catalog to the store
```gherkin
@US-013-AC-01 @positive @opt-cap014-01 @opt-cap014-02 @opt-cap014-03 @opt-cap014-04
Scenario: Assign a product catalog to the store
  Given a B2B Lightning Web Runtime (LWR) store exists
  And product records exist
  And a catalog with category hierarchy exists
  When the administrator assigns the catalog to the store
  Then products in the assigned catalog are available under its categories
  # Evidence: Store catalog assignment and category hierarchy records  Verification: NOT RUN
```

### US-013-AC-02 — Positive — Place products in catalog categories
```gherkin
@US-013-AC-02 @positive @opt-cap014-01 @opt-cap014-03
Scenario: Place products in catalog categories
  Given a catalog with categories exists
  And product records exist
  When the administrator assigns products to categories
  Then the categories list the assigned products
  # Evidence: Category product assignments in the catalog  Verification: NOT RUN
```

### US-013-AC-03 — Negative — Do not show products from an unassigned catalog
```gherkin
@US-013-AC-03 @negative @opt-cap014-01 @opt-cap014-04
Scenario: Do not show products from an unassigned catalog
  Given a product exists in a catalog that is not assigned to the store
  When a buyer browses the store catalog
  Then the product is not shown in the storefront
  # Evidence: Storefront category page excludes the unassigned product; exclusion of unassigned catalogs inferred from SRC-012 buyer visibility  Verification: NOT RUN
```


---

# US-014 — Browse and search the product assortment

- Stage: Store & catalog
- Capabilities: CAP-015 — Search and browse products
- Screens: SCR-012; SCR-013; SCR-014
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to browse categories and search products with filters, sorting and product cards, so that I can find products available to my buyer account.

## Scope
Browse category and product list pages and search results with filters, sorting and product cards.

## Out of scope
Search index and field security setup; facets beyond configured settings; personalization; category navigation configuration.

## Acceptance criteria

### US-014-AC-01 — Positive — Browse a product category
```gherkin
@US-014-AC-01 @positive @opt-cap015-01 @opt-cap015-03
Scenario: Browse a product category
  Given a category has assigned products
  And Results and Search components are configured
  And the buyer is on the storefront
  When the buyer opens the category page
  Then the product list shows the category products with product cards
  # Evidence: Category page lists assigned products with product cards  Verification: NOT RUN
```

### US-014-AC-02 — Positive — Search products with filters and sorting
```gherkin
@US-014-AC-02 @positive @opt-cap015-13 @opt-cap015-02 @opt-cap015-04 @opt-cap015-05
Scenario: Search products with filters and sorting
  Given searchable product data exists
  And Results and Search components are configured
  And search index settings are available
  When the buyer submits a product search with filters
  Then search results show matching products with filters, sorting and product cards
  # Evidence: Search Results page with matching product cards and applied filters  Verification: NOT RUN
```

### US-014-AC-03 — Boundary — Display four product fields on search results
```gherkin
@US-014-AC-03 @boundary @opt-cap015-13 @opt-cap015-07
Scenario: Display four product fields on search results
  Given the Results component is configured with 4 product fields
  When the buyer views the search results page
  Then all 4 configured product fields are displayed on the product cards
  # Evidence: Product cards show 4 configured product fields; the 4 field limit comes from the capability text, not the excerpts  Verification: NOT RUN
```

### US-014-AC-04 — Negative — Show no results state for a search
```gherkin
@US-014-AC-04 @negative @opt-cap015-13 @opt-cap015-14
Scenario: Show no results state for a search
  Given the Search Results page is available
  And no products match the search term
  When the buyer searches for that term
  Then the Search Results page shows the no results state
  # Evidence: No-results state on the Search Results page  Verification: NOT RUN
```


---

# US-015 — View product details and select a variation

- Stage: Store & catalog
- Capabilities: CAP-016 — View product details and variations
- Screens: SCR-015
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to view product details, media and price and select a variation, so that I can evaluate the product before adding it to my cart.

## Scope
Show product details, media, price and variation selection on the Product Detail page.

## Out of scope
Configurable products and bundles (CAP-017); media and variation configuration; pricing calculations beyond the displayed price.

## Acceptance criteria

### US-015-AC-01 — Positive — View product details on the Product Detail page
```gherkin
@US-015-AC-01 @positive @opt-cap016-01 @opt-cap016-02 @opt-cap016-03
Scenario: View product details on the Product Detail page
  Given product records exist
  And product media exists
  And Product Detail page components are configured
  When the buyer opens the Product Detail page
  Then product details, media and price are shown
  # Evidence: Product Detail page displays product details, media and price; media display inferred from SRC-012 media links  Verification: NOT RUN
```

### US-015-AC-02 — Positive — Select a product variation
```gherkin
@US-015-AC-02 @positive @opt-cap016-01 @opt-cap016-04
Scenario: Select a product variation
  Given a product has variation attributes and available variations
  When the buyer selects a variation on the Product Detail page
  Then the selected variation details are shown on the page
  # Evidence: Selected variation shown on the Product Detail page; variation display on the Product Detail page inferred, SRC-012 documents variation products only  Verification: NOT RUN
```

### US-015-AC-03 — Negative — Hide a product the buyer is not entitled to view
```gherkin
@US-015-AC-03 @negative @opt-cap016-01
Scenario: Hide a product the buyer is not entitled to view
  Given a product exists that the buyer is not entitled to view
  When the buyer opens the product's Product Detail page
  Then the product is not returned to the buyer
  # Evidence: The product is not returned for the buyer  Verification: NOT RUN
```


---

# US-016 — View a product bundle, set or configurable product

- Stage: Store & catalog
- Capabilities: CAP-017 — Sell product bundles, sets and configurable products
- Screens: SCR-015
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to view product bundles, product sets and configurable products on the product page, so that I can understand the offered components and options before ordering.

## Scope
Present product bundles, product sets and configurable products on storefront product pages.

## Out of scope
Bundle, set and configurator setup; component availability beyond the configured page; standard product details (CAP-016).

## Acceptance criteria

### US-016-AC-01 — Positive — Display a product bundle
```gherkin
@US-016-AC-01 @positive @opt-cap017-01 @opt-cap017-02 @opt-cap017-03
Scenario: Display a product bundle
  Given a product bundle is configured
  And product models and attributes exist
  And Product Detail page components are configured
  When the buyer opens the bundled product page
  Then the bundle shows its parent and child products in an expandable section
  # Evidence: Product Detail page bundle section shows child products  Verification: NOT RUN
```

### US-016-AC-02 — Positive — Add all or selected products from a product set
```gherkin
@US-016-AC-02 @positive @opt-cap017-01
Scenario: Add all or selected products from a product set
  Given a product set with related products is configured
  When the buyer adds selected products from the set to the cart
  Then only the selected products are added to the cart
  # Evidence: Product set page offers add all and individual product actions  Verification: NOT RUN
```

### US-016-AC-03 — Negative — Do not offer an unsupported configurable bundle component
```gherkin
@US-016-AC-03 @negative @opt-cap017-01
Scenario: Do not offer an unsupported configurable bundle component
  Given a configurable bundle includes a subscription product
  When the buyer opens the configurable bundle page
  Then the subscription product is not offered as a configurable bundle component
  # Evidence: Bundle page does not show the subscription product as a configurable component; SRC-104 states a setup constraint, storefront behavior inferred  Verification: NOT RUN
```

### US-016-AC-04 — Positive — Update price as configurable product selections change
```gherkin
@US-016-AC-04 @positive @opt-cap017-01
Scenario: Update price as configurable product selections change
  Given a configurable product has dynamic attributes
  When the buyer changes the product selections
  Then the total product price updates with the selections
  # Evidence: Configurable product price updates after attribute selection  Verification: NOT RUN
```


---

# US-017 — Save products to a wishlist and manage lists

- Stage: Store & catalog
- Capabilities: CAP-018 — Manage wishlists and saved lists
- Screens: SCR-016
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to save products to wishlists and view or manage those lists from My Lists, so that I can keep products I plan to buy later.

## Scope
Save products to wishlists and view or manage saved lists from the My Lists page.

## Out of scope
Wishlist data model and object implementation; guest wishlists; product availability and pricing changes.

## Acceptance criteria

### US-017-AC-01 — Positive — Save a product to a wishlist
```gherkin
@US-017-AC-01 @positive @opt-cap018-01 @opt-cap018-02 @opt-cap018-03 @opt-cap018-04
Scenario: Save a product to a wishlist
  Given wishlist feature configuration and components exist
  And the buyer is authenticated
  When the buyer saves a product to a wishlist
  Then the product appears in the buyer wishlist
  # Evidence: Wishlist record and My Lists entry for the product  Verification: NOT RUN
```

### US-017-AC-02 — Positive — Remove a product from a wishlist
```gherkin
@US-017-AC-02 @positive @opt-cap018-01
Scenario: Remove a product from a wishlist
  Given the buyer has a wishlist with products
  When the buyer removes a product from the wishlist
  Then the product is no longer listed in the wishlist
  # Evidence: Wishlist no longer contains the item  Verification: NOT RUN
```

### US-017-AC-03 — Positive — Show empty My Lists state
```gherkin
@US-017-AC-03 @positive @opt-cap018-01 @opt-cap018-07
Scenario: Show empty My Lists state
  Given the authenticated buyer has no saved wishlists
  When the buyer opens the My Lists page
  Then the My Lists page shows the empty state
  # Evidence: Empty state on the My Lists page; empty state from screen keyStates, not in excerpts  Verification: NOT RUN
```

### US-017-AC-04 — Negative — Bulk move all wishlist items is not supported in the Lightning Web Runtime (LWR) UI
```gherkin
@US-017-AC-04 @negative @opt-cap018-01
Scenario: Bulk move all wishlist items is not supported in the Lightning Web Runtime (LWR) UI
  Given the buyer has wishlist items in the LWR storefront
  When the buyer opens a wishlist page
  Then no action is offered to move all wishlist items to a cart
  # Evidence: My Lists page has no move-all wishlist items to cart action  Verification: NOT RUN
```


---

# US-018 — Assign price books and determine buyer prices

- Stage: Pricing
- Capabilities: CAP-019 — Apply price books and buyer-group pricing
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to assign price books to stores and buyer groups and determine the effective price for each buyer, so that buyers see the price book that applies to their account context.

## Scope
Assign price books to stores and buyer groups and determine effective product prices from price book entries.

## Out of scope
Market specific currency conversion; entitlement policy setup; live price verification outside the target org.

## Acceptance criteria

### US-018-AC-01 — Positive — Assign price books to the store and buyer group
```gherkin
@US-018-AC-01 @positive @opt-cap019-01 @opt-cap019-02 @opt-cap019-03 @opt-cap019-04
Scenario: Assign price books to the store and buyer group
  Given products with price book entries exist
  And market and currency setup exists
  And a store and buyer group exist
  When the administrator assigns price books to the store and buyer group
  Then the assigned price books are available for the buyer context
  # Evidence: Store and buyer group price book assignments  Verification: NOT RUN
```

### US-018-AC-02 — Positive — Resolve a product price for a buyer
```gherkin
@US-018-AC-02 @positive @opt-cap019-01 @opt-cap019-02
Scenario: Resolve a product price for a buyer
  Given a product has a price book entry in the buyer price book
  When the buyer views the product price
  Then the product shows the lowest price among the store's price books
  # Evidence: Displayed product price and matching price book entry  Verification: NOT RUN
```

### US-018-AC-03 — Negative — Ignore an unassigned price book
```gherkin
@US-018-AC-03 @negative @opt-cap019-01
Scenario: Ignore an unassigned price book
  Given a price book is not assigned to the store or buyer group
  When the buyer views the product price
  Then the unassigned price book entry is not used for the displayed price
  # Evidence: Displayed price does not match the unassigned price book entry; exclusion of unassigned price books inferred  Verification: NOT RUN
```


---

# US-019 — Apply tiered price adjustments

- Stage: Pricing
- Capabilities: CAP-020 — Configure tiered and volume pricing
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to configure tiered price adjustments for quantities, configurations or product combinations, so that eligible buyers receive the configured tier price.

## Scope
Configure price adjustment schedules and tiers and apply eligible tier adjustments to product prices.

## Out of scope
Tier eligibility calculation order beyond configuration; products that do not support tiers; live price outcome verification.

## Acceptance criteria

### US-019-AC-01 — Positive — Apply a quantity tier adjustment
```gherkin
@US-019-AC-01 @positive @opt-cap020-01 @opt-cap020-02 @opt-cap020-03
Scenario: Apply a quantity tier adjustment
  Given price book entries exist
  And a pricing procedure is configured
  And a price adjustment schedule has quantity tiers
  When the buyer quantity reaches a configured tier
  Then the tier price adjustment applies to the product price
  # Evidence: Applied price adjustment schedule and displayed tier price  Verification: NOT RUN
```

### US-019-AC-02 — Boundary — Apply the adjacent tier at a configured boundary
```gherkin
@US-019-AC-02 @boundary @opt-cap020-01
Scenario: Apply the adjacent tier at a configured boundary
  Given a tier starts at a whole quantity
  When the buyer enters a fractional quantity just below that tier start
  Then the lower tier applies and the fractional quantity still shows in the cart
  # Evidence: Displayed price at the tier boundary matches the configured tier  Verification: NOT RUN
```

### US-019-AC-03 — Positive — Apply an override tier price
```gherkin
@US-019-AC-03 @positive @opt-cap020-01
Scenario: Apply an override tier price
  Given a tier uses Override exact selling price
  When the buyer quantity reaches that tier
  Then the product price equals the override price
  # Evidence: Displayed product price equals the override price  Verification: NOT RUN
```


---

# US-020 — Apply contract based buyer pricing

- Stage: Pricing
- Capabilities: CAP-021 — Apply contract and advanced pricing
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to apply contract based and advanced pricing for contracted products and buyers, so that contracted buyers receive their negotiated prices.

## Scope
Configure contract based pricing for contracted products and buyers using Commerce pricing entitlements and procedures.

## Out of scope
Contract authoring and legal terms; pricing entitlement licensing; live effective price verification.

## Acceptance criteria

### US-020-AC-01 — Positive — Apply a contract price for a contracted buyer
```gherkin
@US-020-AC-01 @positive @opt-cap021-01 @opt-cap021-02 @opt-cap021-03 @opt-cap021-04
Scenario: Apply a contract price for a contracted buyer
  Given Commerce pricing entitlements are configured
  And a contracted buyer and contracted product exist
  And price books and pricing procedures are configured
  When the contracted buyer views the contracted product price
  Then the contract price replaces the standard price book price on store pages
  # Evidence: Contract price book entry and displayed buyer price  Verification: NOT RUN
```

### US-020-AC-02 — Positive — Resolve contract pricing through the pricing procedure
```gherkin
@US-020-AC-02 @positive @opt-cap021-01 @opt-cap021-03
Scenario: Resolve contract pricing through the pricing procedure
  Given a contract price and a volume adjustment exist
  When the buyer quantity meets the volume condition
  Then the volume adjustment applies on top of the contract price
  # Evidence: Displayed price includes the volume adjustment over the contract price  Verification: NOT RUN
```


---

# US-021 — Create promotions and apply eligible cart discounts

- Stage: Promotions & coupons
- Capabilities: CAP-022 — Create and apply promotions
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to create promotions with eligibility rules and targets and apply discounts to eligible buyers, so that eligible storefront prices and carts receive the configured promotion.

## Scope
Create promotions with eligibility rules, tiers and targets and apply eligible discounts to storefront prices and carts.

## Out of scope
Promotion stacking policy; segment implementation; price and cart outcomes without store configuration verification.

## Acceptance criteria

### US-021-AC-01 — Positive — Create a promotion targeted to a buyer group and category
```gherkin
@US-021-AC-01 @positive @opt-cap022-01 @opt-cap022-02 @opt-cap022-03 @opt-cap022-04
Scenario: Create a promotion targeted to a buyer group and category
  Given promotion segments and rules exist
  And products or categories are available to target
  And store and buyer group assignments exist
  When the administrator creates a promotion with an audience and target
  Then the promotion is saved with its audience and target
  # Evidence: Promotion record with eligibility rule and target  Verification: NOT RUN
```

### US-021-AC-02 — Positive — Apply an eligible promotion in the cart
```gherkin
@US-021-AC-02 @positive @opt-cap022-01
Scenario: Apply an eligible promotion in the cart
  Given a promotion is active for the buyer group and targeted product
  When an eligible buyer adds the targeted product to the cart
  Then the eligible promotion discount is applied to the cart price
  # Evidence: Cart line and applied promotion showing the discount  Verification: NOT RUN
```

### US-021-AC-03 — Negative — Skip a promotion when the buyer is ineligible
```gherkin
@US-021-AC-03 @negative @opt-cap022-01
Scenario: Skip a promotion when the buyer is ineligible
  Given a promotion targets a buyer group that does not include the buyer
  When the buyer adds the targeted product to the cart
  Then the promotion is not applied to the cart
  # Evidence: Cart shows no applied promotion for the ineligible buyer; buyer group eligibility inferred from SRC-029 audience rules  Verification: NOT RUN
```

### US-021-AC-04 — Negative — Do not apply an inactive promotion
```gherkin
@US-021-AC-04 @negative @opt-cap022-01
Scenario: Do not apply an inactive promotion
  Given a promotion is saved without Active selected
  When an eligible buyer adds the targeted product
  Then the promotion is not applied
  # Evidence: Cart shows no applied promotion for the inactive promotion  Verification: NOT RUN
```


---

# US-022 — Apply a coupon code in the cart

- Stage: Promotions & coupons
- Capabilities: CAP-023 — Apply coupons and cart price adjustments
- Screens: SCR-001; SCR-002
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to enter a coupon code and see applied promotions and cart price adjustments, so that I can see the discount applied before checkout.

## Scope
Enter coupon codes and view applied promotions and cart price adjustments from the Promotions component on Cart and Checkout pages.

## Out of scope
Coupon creation and setup; quoted carts; promotion stacking policy; adjustment outcomes without store verification.

## Acceptance criteria

### US-022-AC-01 — Positive — Apply a valid coupon code
```gherkin
@US-022-AC-01 @positive @opt-cap023-01 @opt-cap023-02 @opt-cap023-03
Scenario: Apply a valid coupon code
  Given a manual promotion and coupon exist
  And the Promotions component is on the Cart page
  And the buyer has an eligible cart
  When the buyer enters a valid coupon code
  Then the promotion is applied and the cart price adjustment is shown
  # Evidence: Applied promotion and cart price adjustment on the Cart page  Verification: NOT RUN
```

### US-022-AC-02 — Positive — Show applied promotions and adjustments
```gherkin
@US-022-AC-02 @positive @opt-cap023-01
Scenario: Show applied promotions and adjustments
  Given a coupon is applied to the buyer cart
  When the buyer views the cart summary
  Then the applied promotion and cart price adjustment are displayed
  # Evidence: Cart summary with applied promotion and adjustment  Verification: NOT RUN
```

### US-022-AC-03 — Negative — Do not apply a coupon to a quoted cart
```gherkin
@US-022-AC-03 @negative @opt-cap023-01 @opt-cap023-04
Scenario: Do not apply a coupon to a quoted cart
  Given the buyer cart contains quoted items
  When the buyer enters a coupon code
  Then the coupon is not applied to the quoted cart
  # Evidence: Cart shows no coupon adjustment for the quoted item  Verification: NOT RUN
```


---

# US-023 — Request a quote for products and quantities

- Stage: Quotes
- Capabilities: CAP-024 — Submit a request for quote
- Screens: SCR-001; SCR-015; SCR-026
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to request a quote for products and quantities with a target price, so that I can ask the seller for pricing before ordering.

## Scope
Request a quote from the product page or cart with quantities and target pricing and show the Quote Confirmation page.

## Out of scope
Seller quote preparation; subscription pricing behavior; quote field and status configuration.

## Acceptance criteria

### US-023-AC-01 — Positive — Request a quote from the Product Detail page
```gherkin
@US-023-AC-01 @positive @opt-cap024-01 @opt-cap024-02 @opt-cap024-04
Scenario: Request a quote from the Product Detail page
  Given Quotes are enabled in Quotes Settings
  And the Request Quote for Product component is on the product page
  And the buyer has entered a quantity and target price
  When the buyer submits the quote request
  Then the quote request is created and the Quote Confirmation page is shown
  # Evidence: Quote record with line item and Quote Confirmation page; Quote Confirmation page from screen keyStates, not in excerpts; target price documented for cart requests (SRC-091)  Verification: NOT RUN
```

### US-023-AC-02 — Positive — Request a quote from the cart
```gherkin
@US-023-AC-02 @positive @opt-cap024-01 @opt-cap024-03
Scenario: Request a quote from the cart
  Given the buyer has products in the cart
  And the Request Quote component is on the Cart page
  When the buyer requests a quote for the cart items
  Then a quote is created with the requested cart items
  # Evidence: Quote record and quote line items for the cart products  Verification: NOT RUN
```

### US-023-AC-03 — Negative — Do not apply a coupon to quoted items
```gherkin
@US-023-AC-03 @negative @opt-cap024-01 @opt-cap024-05
Scenario: Do not apply a coupon to quoted items
  Given the buyer cart contains quoted items
  When the buyer applies a coupon to the cart
  Then the coupon is not applied to the quoted items
  # Evidence: Quoted cart lines show no promotion or coupon adjustment  Verification: NOT RUN
```


---

# US-024 — Review quote details, line items and notes

- Stage: Quotes
- Capabilities: CAP-025 — Review and manage buyer quotes
- Screens: SCR-023; SCR-024; SCR-025
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to review quote details, line items, notes and status, so that I can understand the quoted offer before responding.

## Scope
Review quotes from the Quote List, Quote Details and Quote Summary Details pages.

## Out of scope
Seller side quote management in Sales Cloud or Revenue Cloud; quote access and status visibility configuration; subscription quote behavior.

## Acceptance criteria

### US-024-AC-01 — Positive — View the quote list
```gherkin
@US-024-AC-01 @positive @opt-cap025-01 @opt-cap025-03
Scenario: View the quote list
  Given the buyer has quotes
  And the Quote List page is available
  When the buyer opens the Quote List page
  Then the quotes and their statuses are listed
  # Evidence: Quote List page with quote rows and statuses; Quote List page name from screen map; SRC-091 states buyers see status updates in the store  Verification: NOT RUN
```

### US-024-AC-02 — Positive — View quote details and notes
```gherkin
@US-024-AC-02 @positive @opt-cap025-01 @opt-cap025-02 @opt-cap025-03
Scenario: View quote details and notes
  Given a quote exists with line items and notes
  And the Quote Details and Quote Summary Details pages are available
  When the buyer opens the quote details
  Then quote details, line items, notes and status are shown
  # Evidence: Quote Details page showing line items, notes and status  Verification: NOT RUN
```

### US-024-AC-03 — Positive — Show empty Quote List state
```gherkin
@US-024-AC-03 @positive @opt-cap025-01 @opt-cap025-06
Scenario: Show empty Quote List state
  Given the buyer has no quotes
  When the buyer opens the Quote List page
  Then the Quote List page shows the empty state
  # Evidence: Empty state on the Quote List page; empty state from screen keyStates, not in excerpts  Verification: NOT RUN
```

### US-024-AC-04 — Negative — Buyer cannot change quote status
```gherkin
@US-024-AC-04 @negative @opt-cap025-01
Scenario: Buyer cannot change quote status
  Given a quote exists for the buyer
  When the buyer reviews the Quote Details page
  Then no action to change the quote status is offered
  # Evidence: Quote Details page shows quote status without a buyer status-edit action; SRC-091 assigns status updates to sales reps; absence of a buyer status action inferred  Verification: NOT RUN
```


---

# US-025 — Accept, renegotiate or decline an approved quote

- Stage: Quotes
- Capabilities: CAP-026 — Accept, renegotiate or decline a quote
- Screens: SCR-025
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to accept an approved quote, request renegotiation or decline the quote, so that I can act on the seller offer and continue to order approved items.

## Scope
Accept an approved quote and copy quoted items to the cart at approved prices, or request renegotiation or decline the quote.

## Out of scope
Quotes that are not approved; subscription and advanced pricing behavior; seller side acceptance terms.

## Acceptance criteria

### US-025-AC-01 — Positive — Accept an approved quote and copy items to the cart
```gherkin
@US-025-AC-01 @positive @opt-cap026-01 @opt-cap026-02 @opt-cap026-03
Scenario: Accept an approved quote and copy items to the cart
  Given an approved quote exists for the buyer
  And the Quote Summary Details page has the Accept Quote and Buy and Copy Quote to Cart components
  When the buyer accepts the approved quote
  Then quoted items are added to the cart at approved prices
  # Evidence: Cart lines for the quoted items at approved prices  Verification: NOT RUN
```

### US-025-AC-02 — Positive — Request renegotiation of an approved quote
```gherkin
@US-025-AC-02 @positive @opt-cap026-02 @opt-cap026-07
Scenario: Request renegotiation of an approved quote
  Given an approved quote exists for the buyer
  And the Quote Summary Details page has the Renegotiate or Decline Quote component
  When the buyer requests renegotiation with comments
  Then the quote is returned to the seller with the buyer's comments
  # Evidence: Quote shows the renegotiation comment; status change per target org  Verification: NOT RUN
```

### US-025-AC-03 — Negative — Do not accept a quote that is not approved
```gherkin
@US-025-AC-03 @negative @opt-cap026-01 @opt-cap026-02
Scenario: Do not accept a quote that is not approved
  Given a quote exists for the buyer but is not approved
  When the buyer opens the quote's Quote Summary Details page
  Then no accept action is offered for the quote
  # Evidence: Quote Summary Details shows no Accept Quote & Buy action; cart unchanged  Verification: NOT RUN
```

### US-025-AC-04 — Positive — Decline an approved quote
```gherkin
@US-025-AC-04 @positive @opt-cap026-06
Scenario: Decline an approved quote
  Given an approved quote exists for the buyer
  And the Quote Summary Details page has the Renegotiate or Decline Quote component
  When the buyer declines the quote
  Then the quote is not accepted and no items are added to the cart
  # Evidence: Quote no longer awaits buyer action; resulting status per target org, not in excerpts  Verification: NOT RUN
```


---

# US-026 — Create and share saved carts

- Stage: Cart & checkout
- Capabilities: CAP-047 — Manage saved carts and cart sharing
- Screens: SCR-017; SCR-018
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to create and manage multiple saved carts and share them with collaborators, so that I can prepare repeat orders and collaborate on carts.

## Scope
Create and manage saved carts, share them with collaborators, and view carts on the Cart List and Cart Detail pages.

## Out of scope
Guest saved carts; configurable product and locale constraints.

## Acceptance criteria

### US-026-AC-01 — Positive — Create and save a cart
```gherkin
@US-026-AC-01 @positive @opt-cap047-01 @opt-cap047-02 @opt-cap047-03 @opt-cap047-04
Scenario: Create and save a cart
  Given advanced cart management is enabled
  And the Cart List and Cart Detail pages are available
  And the buyer is authenticated
  When the buyer saves a cart from the Cart Detail page
  Then the saved cart appears on the Cart List page
  # Evidence: Cart List entry and saved cart detail  Verification: NOT RUN
```

### US-026-AC-02 — Positive — Share a saved cart with a collaborator
```gherkin
@US-026-AC-02 @positive @opt-cap047-01
Scenario: Share a saved cart with a collaborator
  Given the buyer has a saved cart
  And cart collaboration is enabled
  When the buyer shares the saved cart with a collaborator
  Then the collaborator sees the shared cart with the access level given (View, Edit or Checkout)
  # Evidence: Cart collaborator entry and shared cart access  Verification: NOT RUN
```

### US-026-AC-03 — Boundary — Stop at the saved cart limit
```gherkin
@US-026-AC-03 @boundary @opt-cap047-01 @opt-cap047-08
Scenario: Stop at the saved cart limit
  Given the buyer has 100 saved carts
  When the buyer attempts to save another cart
  Then the additional cart is not saved and the saved cart count remains 100
  # Evidence: Saved cart count remains 100 and the additional cart is absent; behavior beyond 100 inferred from documented limit ; Platform limit, owner decision OQ-04: not tested  Verification: NOT RUN
```

### US-026-AC-04 — Negative — Block saved carts for a guest shopper
```gherkin
@US-026-AC-04 @negative @opt-cap047-06
Scenario: Block saved carts for a guest shopper
  Given a guest shopper is not authenticated
  When the guest shopper attempts to use saved cart actions
  Then saved cart actions are unavailable to the guest
  # Evidence: Guest session cannot access saved cart actions; guest restriction from capability limits, not excerpts  Verification: NOT RUN
```


---

# US-027 — Add multiple products with Quick Order

- Stage: Cart & checkout
- Capabilities: CAP-048 — Quick order entry
- Screens: SCR-019
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to enter stock keeping unit (SKU) values or product lines on the Quick Order page and add multiple products to the cart, so that I can build a large order faster.

## Scope
Enter SKUs or product lines on the Quick Order page and add multiple products to the cart.

## Out of scope
Component availability and exact org setup; SKU entry behavior outside the configured Quick Order page; pricing and entitlement outcomes.

## Acceptance criteria

### US-027-AC-01 — Positive — Add multiple products from Quick Order
```gherkin
@US-027-AC-01 @positive @opt-cap048-01
Scenario: Add multiple products from Quick Order
  Given the Quick Order page and Quick Order component are configured
  And the buyer is authenticated
  When the buyer enters stock keeping unit (SKU) values on the Quick Order page and adds the lines to the cart
  Then the matching products are added to the cart
  # Evidence: Cart lines for the entered SKUs  Verification: NOT RUN
```

### US-027-AC-02 — Failure — Show Quick Order error state for an invalid stock keeping unit (SKU)
```gherkin
@US-027-AC-02 @failure @opt-cap048-01 @opt-cap048-04
Scenario: Show Quick Order error state for an invalid stock keeping unit (SKU)
  Given the Quick Order page is available
  When the buyer submits a SKU line that cannot be resolved
  Then the Quick Order page shows an error state and the unresolved line is not added to the cart
  # Evidence: Quick Order error state and cart lines exclude the unresolved SKU; error state from screen keyStates, not in excerpts  Verification: NOT RUN
```


---

# US-028 — Save and reuse order templates

- Stage: Cart & checkout
- Capabilities: CAP-049 — Save and reuse order templates
- Screens: SCR-021; SCR-022
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to save products or a cart as an order template and add it back to a cart, so that I can repeat common orders.

## Scope
Save products or carts as order templates and add templates back to a cart from the Order Templates list and detail pages.

## Out of scope
Template data model and object implementation; store releases before Winter 27; target org verification of template behavior.

## Acceptance criteria

### US-028-AC-01 — Positive — Save a cart as an order template
```gherkin
@US-028-AC-01 @positive @opt-cap049-01 @opt-cap049-02
Scenario: Save a cart as an order template
  Given the store supports order templates
  And Product Detail Purchase Options and Cart Detail settings are configured
  When the buyer saves a cart as an order template
  Then the order template appears on the Order Templates list page
  # Evidence: Order Templates list entry for the saved template  Verification: NOT RUN
```

### US-028-AC-02 — Positive — Add an order template back to the cart
```gherkin
@US-028-AC-02 @positive @opt-cap049-01
Scenario: Add an order template back to the cart
  Given the buyer has a saved order template
  When the buyer adds the order template to the cart
  Then the template products are added to the cart
  # Evidence: Cart lines matching the order template products  Verification: NOT RUN
```

### US-028-AC-03 — Positive — Show empty Order Templates list
```gherkin
@US-028-AC-03 @positive @opt-cap049-01 @opt-cap049-06
Scenario: Show empty Order Templates list
  Given the buyer has no saved order templates
  When the buyer opens the Order Templates list page
  Then the Order Templates list page shows the empty state
  # Evidence: Empty state on the Order Templates list page; empty state from screen keyStates, not in excerpts  Verification: NOT RUN
```

### US-028-AC-04 — Negative — Guest shopper cannot use order templates
```gherkin
@US-028-AC-04 @negative @opt-cap049-01
Scenario: Guest shopper cannot use order templates
  Given a guest shopper is not authenticated
  When the guest shopper opens the Order Templates list page
  Then order templates are not available to the guest
  # Evidence: Guest session has no order template access; guest restriction inferred from buyer wording  Verification: NOT RUN
```


---

# US-029 — Configure shipping profiles, rates and split shipment

- Stage: Cart & checkout
- Capabilities: CAP-033 — Configure shipping methods and split shipment
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to configure shipping profiles, zones, rates and carrier methods and enable split shipment, so that buyers can receive orders through configured delivery methods.

## Scope
Configure native shipping profiles, zones, rates and carrier methods and enable split shipment across delivery addresses.

## Out of scope
Live carrier rates and carrier availability; shipping setup for digital or subscription products in split shipments; external shipping provider configuration.

## Acceptance criteria

### US-029-AC-01 — Positive — Configure a shipping profile, zone and rate
```gherkin
@US-029-AC-01 @positive @opt-cap033-01 @opt-cap033-02 @opt-cap033-03
Scenario: Configure a shipping profile, zone and rate
  Given shipping providers or native shipping setup exist
  And locations and shipping profiles are available
  When the administrator configures a shipping zone and rate in the shipping profile
  Then the shipping profile stores the zone and rate for checkout
  # Evidence: Shipping profile, zone and rate configuration records  Verification: NOT RUN
```

### US-029-AC-02 — Positive — Enable split shipment for delivery addresses
```gherkin
@US-029-AC-02 @positive @opt-cap033-01 @opt-cap033-04
Scenario: Enable split shipment for delivery addresses
  Given the store uses current checkout components
  And shipping to multiple addresses is enabled
  When a registered buyer opens checkout
  Then the Shipping Address component shows the Ship to Multiple Addresses button
  # Evidence: Split Shipment page shows delivery address assignments  Verification: NOT RUN
```

### US-029-AC-03 — Negative — Exclude unsupported products from split shipment
```gherkin
@US-029-AC-03 @negative @opt-cap033-01 @opt-cap033-05
Scenario: Exclude unsupported products from split shipment
  Given shipping to multiple addresses is enabled
  And the cart contains a subscription product
  When the buyer opens the Split Shipment page
  Then the subscription product cannot be split across delivery addresses
  # Evidence: Split Shipment page leaves the unsupported product unassigned; SRC-082 states no support, storefront response inferred  Verification: NOT RUN
```

### US-029-AC-04 — Negative — Address validation fails without ship to countries
```gherkin
@US-029-AC-04 @negative @opt-cap033-02
Scenario: Address validation fails without ship to countries
  Given native shipping is set up
  And no ship to countries are selected
  When a buyer enters a delivery address at checkout
  Then address validation fails
  # Evidence: Checkout address validation failure  Verification: NOT RUN
```


---

# US-030 — Maintain order summaries after checkout

- Stage: Order capture
- Capabilities: CAP-027 — Create and manage order summaries after checkout
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to maintain order, order summary and order product summary records after checkout, so that later order changes reflect the current order state.

## Scope
Create and maintain order, order summary and order product summary records after checkout and reflect later order changes.

## Out of scope
Order Management installation, licensing and flow activation; order summaries appearing immediately after the order is placed; external system reconciliation.

## Acceptance criteria

### US-030-AC-01 — Positive — Create order summary records after checkout
```gherkin
@US-030-AC-01 @positive @opt-cap027-01 @opt-cap027-02 @opt-cap027-03
Scenario: Create order summary records after checkout
  Given the Create Order Summary flow is active
  And checkout order creation is configured
  When an order is activated
  Then an order summary is created for the order
  # Evidence: OrderSummary record for the order; order product summaries not in excerpts  Verification: NOT RUN
```

### US-030-AC-02 — Negative — Do not create an order summary for an unactivated order
```gherkin
@US-030-AC-02 @negative @opt-cap027-01
Scenario: Do not create an order summary for an unactivated order
  Given the Create Order Summary flow is active
  And an order exists that is not activated
  When the order is saved without activation
  Then no order summary is created
  # Evidence: No OrderSummary for the unactivated order  Verification: NOT RUN
```


---

# US-031 — Review order history and reorder items

- Stage: Order capture
- Capabilities: CAP-028 — Review order history and reorder items
- Screens: SCR-027; SCR-028
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to view previous orders, order details and product summaries, and start a new order from a previous one, so that I can track and review my purchases.

## Scope
View previous orders, order details and product summaries from My Account order pages and start a new order from a previous order.

## Out of scope
Order visibility outside the buyer sharing and account switching context; order data field configuration; internal order management processing.

## Acceptance criteria

### US-031-AC-01 — Positive — View previous orders in My Account
```gherkin
@US-031-AC-01 @positive @opt-cap028-01 @opt-cap028-02 @opt-cap028-03
Scenario: View previous orders in My Account
  Given the buyer has order records
  And Order List and Order Details components are on Experience Builder pages
  When the buyer opens the Orders page
  Then previous orders and their summaries are listed
  # Evidence: Orders page showing previous order rows  Verification: NOT RUN
```

### US-031-AC-02 — Positive — View order details
```gherkin
@US-031-AC-02 @positive @opt-cap028-01
Scenario: View order details
  Given the buyer has an order with delivery groups and product summaries
  When the buyer opens the order detail page
  Then the order amounts, status and products are shown
  # Evidence: Order Details page with amounts, status and products  Verification: NOT RUN
```

### US-031-AC-03 — Positive — Show empty order history state
```gherkin
@US-031-AC-03 @positive @opt-cap028-01 @opt-cap028-09
Scenario: Show empty order history state
  Given the buyer has no previous orders
  When the buyer opens the Orders page
  Then the Orders page shows the empty state
  # Evidence: Empty state on the Orders page; empty state from screen keyStates, not in excerpts  Verification: NOT RUN
```

### US-031-AC-04 — Positive — Reorder items from a previous order
```gherkin
@US-031-AC-04 @positive @opt-cap028-13
Scenario: Reorder items from a previous order
  Given the buyer is signed in and opens the Order List page
  And Reorder Button component is configured
  When the buyer starts a new order from a previous order
  Then a new order is started based on a previous order
  # Evidence: Reorder Button starts a new order based on a previous order  Verification: NOT RUN
```

### US-031-AC-05 — Positive — Buyer manager sees orders placed for a managed account
```gherkin
@US-031-AC-05 @positive @opt-cap028-01
Scenario: Buyer manager sees orders placed for a managed account
  Given a buyer manager has switched to an external managed account
  And an order was placed for that account
  When the buyer manager opens the Orders page in that account context
  Then the order placed for the managed account is listed in its order history
  # Evidence: Order List page in the managed account context  Verification: NOT RUN
```


---

# US-033 — View and manage subscription products and terms

- Stage: Order capture
- Capabilities: CAP-030 — Manage subscription products
- Screens: SCR-030
- Persona: Buyer
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to view and manage subscription products and terms in the storefront subscription area, so that I can see the subscription products associated with my account.

## Scope
View and manage subscription products and terms from the Subscriptions page and Subscription Card component.

## Out of scope
Subscription data model and object implementation; licensing and lifecycle setup; subscription pricing configuration.

## Acceptance criteria

### US-033-AC-01 — Positive — View subscription products and terms
```gherkin
@US-033-AC-01 @positive @opt-cap030-01 @opt-cap030-02 @opt-cap030-03
Scenario: View subscription products and terms
  Given Salesforce Pricing and Revenue Cloud setup is available as applicable
  And the Subscriptions page and Subscription Card component are configured
  When the buyer opens the Subscriptions page
  Then the buyer subscription products and terms are shown
  # Evidence: Subscriptions page and Subscription Card showing products and terms  Verification: NOT RUN
```

### US-033-AC-02 — Positive — View subscription history
```gherkin
@US-033-AC-02 @positive @opt-cap030-01
Scenario: View subscription history
  Given the buyer has a subscription with an amendment
  When the buyer opens the subscription history
  Then the timeline shows the amendment
  # Evidence: Subscription history timeline shows the amendment  Verification: NOT RUN
```

### US-033-AC-03 — Positive — Show empty Subscriptions page
```gherkin
@US-033-AC-03 @positive @opt-cap030-01 @opt-cap030-09
Scenario: Show empty Subscriptions page
  Given the buyer has no subscription products
  When the buyer opens the Subscriptions page
  Then the Subscriptions page shows the empty state
  # Evidence: Empty state on the Subscriptions page; empty state from screen keyStates, not in excerpts  Verification: NOT RUN
```

### US-033-AC-04 — Positive — Cancel an active subscription
```gherkin
@US-033-AC-04 @positive @opt-cap030-01
Scenario: Cancel an active subscription
  Given the buyer has an active subscription
  When the buyer cancels the subscription from the subscriptions page
  Then the subscription history shows the cancellation
  # Evidence: Subscription history timeline shows the cancellation  Verification: NOT RUN
```


---

# US-034 — Route ordered products to inventory and create fulfillment work

- Stage: Fulfillment & shipping
- Capabilities: CAP-031 — Create fulfillment orders and allocate inventory
- Screens: —
- Persona: Inventory
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As an inventory operations specialist, I want to route ordered products to inventory locations and create fulfillment work for assigned lines, so that each ordered line is assigned to a location for fulfillment.

## Scope
Route ordered products to inventory locations and create fulfillment work for lines assigned to a location.

## Out of scope
Order Management and Omnichannel Inventory installation and licensing; routing algorithm tuning; target org configuration verification.

## Acceptance criteria

### US-034-AC-01 — Positive — Route an ordered line to a location and reserve inventory
```gherkin
@US-034-AC-01 @positive @opt-cap031-01 @opt-cap031-02 @opt-cap031-03
Scenario: Route an ordered line to a location and reserve inventory
  Given Order Management and inventory configuration is available as applicable
  And routing and fulfillment flows are configured
  And inventory exists at a location
  When the ordered line is routed to the location
  Then a fulfillment order is created for the location and delivery method
  # Evidence: Fulfillment order record for the location and delivery method  Verification: NOT RUN
```

### US-034-AC-02 — Positive — Assign fulfillment work to the routed location
```gherkin
@US-034-AC-02 @positive @opt-cap031-01
Scenario: Assign fulfillment work to the routed location
  Given fulfillment work exists for an ordered line
  When the inventory specialist opens the fulfillment work
  Then the work shows the assigned inventory location and line
  # Evidence: Fulfillment work record with assigned location and line  Verification: NOT RUN
```


---

# US-036 — Calculate estimated tax in cart and checkout

- Stage: Tax
- Capabilities: CAP-034 — Calculate tax in cart and checkout
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to calculate estimated tax on cart lines using native tax policies or a configured tax service, so that buyers see estimated tax during cart and checkout.

## Scope
Calculate estimated tax on cart lines during cart and checkout using tax policies or a configured tax service.

## Out of scope
Tax advice and jurisdiction rules; external tax provider setup; final tax reconciliation after order placement.

## Acceptance criteria

### US-036-AC-01 — Positive — Calculate estimated tax on cart lines
```gherkin
@US-036-AC-01 @positive @opt-cap034-01 @opt-cap034-02 @opt-cap034-03 @opt-cap034-04
Scenario: Calculate estimated tax on cart lines
  Given products are assigned tax policies
  And a tax engine or tax service is configured
  And checkout calculators are configured
  When the buyer enters a delivery address at checkout
  Then the tax calculator runs and tax is shown for the cart lines
  # Evidence: Cart and checkout tax estimate for the buyer cart  Verification: NOT RUN
```

### US-036-AC-02 — Positive — Recalculate tax after selecting a shipping method
```gherkin
@US-036-AC-02 @positive @opt-cap034-01 @opt-cap034-06
Scenario: Recalculate tax after selecting a shipping method
  Given the buyer has entered a delivery address
  When the buyer selects a shipping method
  Then tax is recalculated
  # Evidence: Tax is recalculated after shipping method selection  Verification: NOT RUN
```

### US-036-AC-03 — Negative — Show checkout validation state when tax calculation fails
```gherkin
@US-036-AC-03 @negative @opt-cap034-01
Scenario: Show checkout validation state when tax calculation fails
  Given checkout calculators are configured
  And the tax service does not return a tax result
  When the buyer continues through checkout
  Then checkout status returns a calculator failure
  # Evidence: Checkout validation error state and missing tax result  Verification: NOT RUN
```


---

# US-037 — Record tax on orders, fulfillment and returns

- Stage: Tax
- Capabilities: CAP-035 — Record tax on orders, fulfillment and returns
- Screens: —
- Persona: Finance
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a finance operations specialist, I want to store tax amounts on order and fulfillment lines and keep order tax summaries updated, so that the order tax record reflects current tax amounts.

## Scope
Store tax amounts on order lines and fulfillment lines and update current order tax summaries.

## Out of scope
External tax provider reconciliation; tax corrections policy; tax accounting conclusions.

## Acceptance criteria

### US-037-AC-01 — Positive — Store tax on order lines
```gherkin
@US-037-AC-01 @positive @opt-cap035-01 @opt-cap035-02 @opt-cap035-03
Scenario: Store tax on order lines
  Given Order Management flows are configured
  And tax calculation results exist for the order
  When the order is processed
  Then tax amounts are stored on the order lines
  # Evidence: Order line tax amounts and order tax summary; order line tax storage inferred  Verification: NOT RUN
```

### US-037-AC-02 — Positive — Create fulfillment order item taxes
```gherkin
@US-037-AC-02 @positive @opt-cap035-01 @opt-cap035-04
Scenario: Create fulfillment order item taxes
  Given an order has tax amounts
  And fulfillment processing is configured
  When fulfillment order lines are created
  Then fulfillment order item tax records are created for the lines
  # Evidence: Fulfillment order item tax records for the lines  Verification: NOT RUN
```

### US-037-AC-03 — Positive — Record a tax transaction after order summary creation
```gherkin
@US-037-AC-03 @positive @opt-cap035-07
Scenario: Record a tax transaction after order summary creation
  Given the Create Tax Transaction flow is activated
  And an order summary is created
  When the Create Tax Transaction flow runs
  Then a tax transaction is recorded for the order
  # Evidence: Tax transaction recorded after order summary creation  Verification: NOT RUN
```

### US-037-AC-04 — Positive — Record a tax reversal when an item is returned or canceled
```gherkin
@US-037-AC-04 @positive @opt-cap035-07
Scenario: Record a tax reversal when an item is returned or canceled
  Given the Record Tax Reversals flow is activated
  And an order item is returned or canceled
  And order events are enabled
  When the Record Tax Reversals flow runs
  Then a tax reversal is sent to the external tax system
  # Evidence: Tax reversal recorded in the external tax system; external system result not verified  Verification: NOT RUN
```


---

# US-038 — Cancel eligible order items before shipment

- Stage: Cancel or return
- Capabilities: CAP-036 — Cancel order items before fulfillment
- Screens: —
- Persona: Service
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a customer service agent, I want to cancel eligible order items before shipment and see the resulting order summary change, so that I can correct an order before it is fulfilled.

## Scope
Cancel eligible order items before shipment and record the resulting order summary changes.

## Out of scope
Cancel fees policy; fulfillment timing; returns of delivered items; Order Management flow configuration.

## Acceptance criteria

### US-038-AC-01 — Positive — Cancel an eligible item before shipment
```gherkin
@US-038-AC-01 @positive @opt-cap036-01 @opt-cap036-02 @opt-cap036-03
Scenario: Cancel an eligible item before shipment
  Given Order Management cancel flows and eligibility rules are configured
  And an order item is not yet shipped
  When the service agent cancels the eligible order item
  Then the item is canceled, a change order is created and the order summary totals are updated
  # Evidence: Canceled order item status and updated order summary  Verification: NOT RUN
```

### US-038-AC-02 — Positive — Cancel all eligible items
```gherkin
@US-038-AC-02 @positive @opt-cap036-01
Scenario: Cancel all eligible items
  Given an order summary has several eligible items
  When the agent runs Cancel All
  Then all eligible items are canceled
  # Evidence: All eligible order items canceled and order summary updated  Verification: NOT RUN
```

### US-038-AC-03 — Negative — Allocated or fulfilled item is not listed for cancel
```gherkin
@US-038-AC-03 @negative @opt-cap036-04
Scenario: Allocated or fulfilled item is not listed for cancel
  Given an order item is allocated or fulfilled
  When the agent runs the Cancel Item flow for the order summary
  Then the item is not listed for cancellation
  # Evidence: Cancel Item flow eligible items list excludes the allocated or fulfilled item  Verification: NOT RUN
```


---

# US-039 — Create and manage return orders for delivered products

- Stage: Cancel or return
- Capabilities: CAP-037 — Create and manage return orders
- Screens: —
- Persona: Service
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a customer service agent, I want to create return orders for delivered products, with optional fees, so that returned products and adjustments are tracked against the order.

## Scope
Create return orders after fulfillment through the Return Item or return merchandise authorization (RMA) flows, with optional return fees, and record received and rejected quantities when closing a managed RMA return.

## Out of scope
Return authorization policy; refund handoff and finance reconciliation; credit memo creation.

## Acceptance criteria

### US-039-AC-01 — Positive — Create a return order for a delivered product
```gherkin
@US-039-AC-01 @positive @opt-cap037-01 @opt-cap037-02 @opt-cap037-03
Scenario: Create a return order for a delivered product
  Given Order Management returns flows are configured
  And return eligibility and return order configuration exist
  And an order product is delivered
  When the service specialist creates a return order for the delivered product
  Then a return order is created for the delivered product
  # Evidence: Return order record for the delivered product  Verification: NOT RUN
```

### US-039-AC-02 — Positive — Add a return fee to a return order
```gherkin
@US-039-AC-02 @positive @opt-cap037-06
Scenario: Add a return fee to a return order
  Given a fee product and fee process are set up
  And a return order is being created
  When the agent specifies a return fee for an item
  Then a return order line item of type Fee is created
  # Evidence: Return order line item of type Fee for the specified fee product  Verification: NOT RUN
```

### US-039-AC-03 — Negative — No refund before a return merchandise authorization (RMA) return is closed
```gherkin
@US-039-AC-03 @negative @opt-cap037-04
Scenario: No refund before a return merchandise authorization (RMA) return is closed
  Given an RMA return order exists and is not Closed
  When the return order is saved with items not yet returned
  Then no refund is processed
  # Evidence: No refund processed for the open RMA return  Verification: NOT RUN
```

### US-039-AC-04 — Positive — Record received and rejected items and close a managed return merchandise authorization (RMA) return
```gherkin
@US-039-AC-04 @positive @opt-cap037-05 @opt-cap037-07
Scenario: Record received and rejected items and close a managed return merchandise authorization (RMA) return
  Given an activated managed RMA return order exists
  And returned items are received
  When the agent closes the return order with expected, received and rejected quantities
  Then item quantities and financial information are updated and a refund is processed
  # Evidence: Return order line item quantities and updated order financials  Verification: NOT RUN
```


---

# US-042 — Configure payment gateways and methods at checkout

- Stage: Payments & refunds
- Capabilities: CAP-040 — Configure payment methods at checkout
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to configure payment gateways and payment methods so buyers can choose a payment method at checkout, so that authorized buyers can pay using enabled methods.

## Scope
Configure payment gateways and payment methods and expose enabled methods to buyers at checkout.

## Out of scope
Payment provider credentials and PCI compliance; provider specific 3D Secure behavior; payment method availability without gateway configuration.

## Acceptance criteria

### US-042-AC-01 — Positive — Configure a payment gateway and method
```gherkin
@US-042-AC-01 @positive @opt-cap040-01 @opt-cap040-02 @opt-cap040-03 @opt-cap040-04
Scenario: Configure a payment gateway and method
  Given a payment provider account exists
  And checkout page components are configured
  And Salesforce Payments or a third party payment service setup exists
  When the administrator selects Alternate Provider and a gateway in Settings, Checkout, Payments
  Then checkout uses that gateway
  # Evidence: Payment gateway configuration and enabled payment method record  Verification: NOT RUN
```

### US-042-AC-02 — Positive — Show enabled payment methods to the buyer
```gherkin
@US-042-AC-02 @positive @opt-cap040-01
Scenario: Show enabled payment methods to the buyer
  Given a payment method is enabled for the store
  When the buyer reaches the payment step at checkout
  Then the enabled payment method is shown for selection
  # Evidence: Payment method shown on the Checkout page  Verification: NOT RUN
```

### US-042-AC-03 — Negative — Do not show a disabled payment method
```gherkin
@US-042-AC-03 @negative @opt-cap040-01
Scenario: Do not show a disabled payment method
  Given a payment provider or payment method is not enabled for the store
  When the buyer views payment methods at checkout
  Then the disabled payment method is not shown
  # Evidence: Checkout payment options exclude the disabled method; hiding a disabled method inferred from SRC-101  Verification: NOT RUN
```


---

# US-043 — Accept payments and ensure funds and refunds

- Stage: Payments & refunds
- Capabilities: CAP-041 — Authorize, capture and refund payments
- Screens: —
- Persona: Finance
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a finance operations specialist, I want to accept tokenized payments at checkout and ensure funds for invoices and refunds for credit memos, so that the order payment summary reflects the captured and refunded amounts.

## Scope
Accept tokenized payments at checkout through Salesforce Payments or a payment adapter; invalidate payment when the cart changes; ensure funds for invoices and ensure refunds for credit memos or excess funds.

## Out of scope
Capture timing policy; partial refund policy; payment provider settlement; gateway credentials.

## Acceptance criteria

### US-043-AC-01 — Positive — Accept a tokenized payment
```gherkin
@US-043-AC-01 @positive @opt-cap041-01 @opt-cap041-02 @opt-cap041-03 @opt-cap041-04
Scenario: Accept a tokenized payment
  Given checkout payment processing is configured
  And a gateway is configured
  And Order Management payment flows are configured
  When the buyer submits a tokenized payment
  Then the payment is accepted for the checkout
  # Evidence: Payment accepted for the checkout  Verification: NOT RUN
```

### US-043-AC-03 — Negative — Invalidate payment when the cart changes
```gherkin
@US-043-AC-03 @negative @opt-cap041-01
Scenario: Invalidate payment when the cart changes
  Given a payment is set after the billing address
  When the buyer changes the cart
  Then the payment is invalidated and the billing address is cleared
  # Evidence: Payment invalidated and billing address cleared  Verification: NOT RUN
```

### US-043-AC-04 — Positive — Ensure funds for an invoice
```gherkin
@US-043-AC-04 @positive @opt-cap041-08
Scenario: Ensure funds for an invoice
  Given an invoice exists
  And an Order Management flow is configured with the Ensure Funds Async action
  When the Ensure Funds Async action runs for the invoice
  Then funds are applied to the invoice
  # Evidence: Invoice shows applied funds; background operation status  Verification: NOT RUN
```

### US-043-AC-05 — Positive — Ensure refunds for a credit memo or excess funds
```gherkin
@US-043-AC-05 @positive @opt-cap041-08
Scenario: Ensure refunds for a credit memo or excess funds
  Given a credit memo or excess funds exists
  And an Order Management flow is configured with the Ensure Refunds Async action
  When the Ensure Refunds Async action runs
  Then a refund request is sent to the payment provider
  # Evidence: Background operation status and refund request record  Verification: NOT RUN
```


---

# US-044 — Handle pending and failed payments

- Stage: Payments & refunds
- Capabilities: CAP-042 — Process asynchronous payments and failures
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to handle pending payment states, check payment status while a payment is pending, and record gateway errors during checkout, so that pending and failed payments are visible and recorded for operations.

## Scope
Handle pending payment states, check payment status while a payment is pending, and record gateway errors during checkout.

## Out of scope
Operational monitoring and reconciliation procedures; cleanup of payments left without an order; gateway provider behavior.

## Acceptance criteria

### US-044-AC-01 — Positive — Check a pending payment status
```gherkin
@US-044-AC-01 @positive @opt-cap042-01 @opt-cap042-02 @opt-cap042-03
Scenario: Check a pending payment status
  Given asynchronous checkout and payment processing are configured
  And polling or event handling is configured
  When the payment processing status is pending
  Then checkout status returns 202 while processing and 200 when complete
  # Evidence: Checkout pending payment state and status polling record  Verification: NOT RUN
```

### US-044-AC-02 — Positive — Record a gateway error during checkout
```gherkin
@US-044-AC-02 @positive @opt-cap042-01 @opt-cap042-04
Scenario: Record a gateway error during checkout
  Given a gateway is configured for checkout
  When the payment gateway returns an error
  Then the payment failure state is recorded on the checkout
  # Evidence: Recorded payment failure state and checkout error response; gateway error handling not in excerpts  Verification: NOT RUN
```


---

# US-045 — Create a case for a buyer issue after an order

- Stage: Service & warranty
- Capabilities: CAP-043 — Manage post-order cases for buyer issues
- Screens: —
- Persona: Service
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a customer service agent, I want to record buyer issues after an order in cases linked to the buyer account and contact, so that service can investigate and resolve the buyer issue.

## Scope
Record buyer issues after an order in cases linked to the buyer account and contact, and close solved cases with optional contact notification.

## Out of scope
Service Cloud licensing and case process configuration; entitlement policy setup; buyer portal case experience.

## Acceptance criteria

### US-045-AC-01 — Positive — Create a case for a damaged product
```gherkin
@US-045-AC-01 @positive @opt-cap043-01 @opt-cap043-02 @opt-cap043-03 @opt-cap043-04
Scenario: Create a case for a damaged product
  Given Salesforce Service setup is available
  And case assignment and buyer access are configured
  And order data is available to service users
  When the service specialist creates a case for a damaged product reported by a buyer
  Then the case is linked to the buyer account and contact
  # Evidence: Case record linked to the buyer account and contact  Verification: NOT RUN
```

### US-045-AC-02 — Positive — View case context for the buyer issue
```gherkin
@US-045-AC-02 @positive @opt-cap043-01
Scenario: View case context for the buyer issue
  Given a case exists for a buyer issue after an order
  When the service specialist opens the case
  Then the case shows the buyer account and contact
  # Evidence: Case page shows the buyer account and contact  Verification: NOT RUN
```

### US-045-AC-03 — Positive — Close a solved case and notify the contact
```gherkin
@US-045-AC-03 @positive @opt-cap043-07
Scenario: Close a solved case and notify the contact
  Given a solved case has a contact
  And a case close template is configured
  When the service agent closes the case and selects Notify contact on case close
  Then the case is closed and an email is sent to the contact
  # Evidence: Closed case and sent case close email  Verification: NOT RUN
```


---

# US-046 — Determine support coverage from assets, warranties and entitlements

- Stage: Service & warranty
- Capabilities: CAP-044 — Track assets, warranties and service entitlements
- Screens: —
- Persona: Service
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a customer service agent, I want to associate purchased assets with warranty terms and service entitlements to determine support coverage, so that I can tell whether a buyer asset is covered for support.

## Scope
Associate purchased assets with warranty terms and customer service entitlements to determine support coverage.

## Out of scope
Manufacturing Cloud Warranty Lifecycle Management licensing and enablement; Service Cloud entitlement configuration; supplier recovery and supplier claim decisions.

## Acceptance criteria

### US-046-AC-01 — Positive — Associate a purchased asset with a warranty term
```gherkin
@US-046-AC-01 @positive @opt-cap044-01 @opt-cap044-02 @opt-cap044-03
Scenario: Associate a purchased asset with a warranty term
  Given assets and warranty terms are configured
  And product to warranty links exist
  And a buyer asset exists
  When the service specialist associates the asset with a warranty term
  Then an asset warranty record links the asset to the warranty term
  # Evidence: AssetWarranty record linking the asset to the warranty term  Verification: NOT RUN
```

### US-046-AC-02 — Positive — Determine support coverage for an asset
```gherkin
@US-046-AC-02 @positive @opt-cap044-01
Scenario: Determine support coverage for an asset
  Given an entitlement is based on the asset
  When the agent opens the asset's entitlement
  Then the support the account is eligible for is shown
  # Evidence: Entitlement record showing eligible support for the account  Verification: NOT RUN
```

### US-046-AC-03 — Permission — Deny warranty term creation without permission
```gherkin
@US-046-AC-03 @permission @opt-cap044-01
Scenario: Deny warranty term creation without permission
  Given a user lacks the Warranty Lifecycle Management permission set
  When the user creates a warranty term
  Then the warranty term is not created
  # Evidence: No WarrantyTerm record created by the unauthorized user  Verification: NOT RUN
```


---

# US-047 — Track order operations that run in the background and record process exceptions

- Stage: Operations & audit
- Capabilities: CAP-045 — Monitor asynchronous order processing and exceptions
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce operations administrator, I want to track order and integration operations that run in the background and record process exceptions for failed or stalled transactions, so that failed or stalled order processing can be investigated.

## Scope
Track order and integration operations that run in the background and record process exceptions for failed or stalled transactions.

## Out of scope
Alerting setup; integration specific failure modes; automatic fixes beyond the Retrigger Place Order flow.

## Acceptance criteria

### US-047-AC-01 — Positive — Record a process exception for a failed asynchronous order operation
```gherkin
@US-047-AC-01 @positive @opt-cap045-01 @opt-cap045-02 @opt-cap045-03
Scenario: Record a process exception for a failed asynchronous order operation
  Given the store processes orders asynchronously
  And the admin has access to the Process Exception object
  When an order placement fails
  Then a PlaceOrderFailed process exception is recorded
  # Evidence: Process exception record of type PlaceOrderFailed  Verification: NOT RUN
```

### US-047-AC-02 — Positive — Retrigger a failed order placement
```gherkin
@US-047-AC-02 @positive @opt-cap045-01 @opt-cap045-04
Scenario: Retrigger a failed order placement
  Given a PlaceOrderFailed exception exists
  And the Retrigger Place Order flow is active
  When the admin retriggers the order placement
  Then order placement runs again for the order
  # Evidence: Retrigger Place Order flow run for the exception  Verification: NOT RUN
```

### US-047-AC-03 — Positive — Release reserved items when an order fails
```gherkin
@US-047-AC-03 @positive @opt-cap045-01
Scenario: Release reserved items when an order fails
  Given order failure management is on
  When an order fails
  Then reserved items and coupon redemptions are released
  # Evidence: Inventory reservation and coupon redemption released for the failed order  Verification: NOT RUN
```

### US-047-AC-04 — Positive — Create a process exception for a processing issue not identified automatically
```gherkin
@US-047-AC-04 @positive @opt-cap045-07
Scenario: Create a process exception for a processing issue not identified automatically
  Given a processing issue exists that is not identified by order management processing logic
  And the operations administrator has access to Process Exceptions
  When the operations administrator creates a process exception and associates it with the order summary
  Then the process exception is saved and assigned to the creator or another owner
  # Evidence: Saved Process Exception record with owner and order summary  Verification: NOT RUN
```


---

# US-035 — Create shipments and present shipment status

- Stage: Fulfillment & shipping
- Capabilities: CAP-032 — Manage shipments and delivery tracking
- Screens: —
- Persona: Inventory
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an inventory operations specialist, I want to create shipments and shipment items from fulfillment work and present shipment status to buyers, so that buyers can follow delivery progress.

## Scope
Create shipments and shipment items from fulfillment work and present shipment status progress with the Shipment Tracking component.

## Out of scope
Carrier integration setup; multiple carrier behavior; live tracking events without target org verification.

## Acceptance criteria

### US-035-AC-01 — Positive — Create a shipment from fulfillment work
```gherkin
@US-035-AC-01 @positive @opt-cap032-01 @opt-cap032-02 @opt-cap032-03
Scenario: Create a shipment from fulfillment work
  Given a fulfillment order with fulfilled items exists
  And shipping carriers and delivery methods are configured
  When the inventory specialist creates the shipment for the fulfillment order
  Then a Shipment record and ShipmentItem records are created for the fulfilled order items
  # Evidence: Shipment and ShipmentItem records linked to the fulfillment order  Verification: NOT RUN
```

### US-035-AC-02 — Positive — Present shipment status progress
```gherkin
@US-035-AC-02 @positive @opt-cap032-01 @opt-cap032-04
Scenario: Present shipment status progress
  Given a shipment exists
  And the Shipment Tracking component is configured on the storefront page
  When the buyer views the shipment tracking component
  Then the tracker shows shipment status progress
  # Evidence: Shipment Tracking component showing status progress  Verification: NOT RUN
```

### US-035-AC-03 — Boundary — Limit tracking tracker to documented status count
```gherkin
@US-035-AC-03 @boundary @opt-cap032-01 @opt-cap032-06
Scenario: Limit tracking tracker to documented status count
  Given a shipment exists
  And the Shipment Tracking component is configured with more than five statuses
  When the buyer views the shipment tracking tracker
  Then the tracker shows five statuses
  # Evidence: Shipment Tracking component shows five statuses  Verification: NOT RUN
```


---

# US-040 — Generate invoices from fulfillment orders

- Stage: Invoices & credits
- Capabilities: CAP-038 — Generate invoices and invoice lines
- Screens: —
- Persona: Finance
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a finance operations specialist, I want to create invoices with invoice lines that record amounts owed for a fulfillment order, so that amounts owed for products, services and fees are recorded.

## Scope
Create invoices from fulfillment orders with invoice lines recording amounts owed for products, services or fees.

## Out of scope
External finance system invoicing; tax detail reconciliation; payment collection; invoice generation policy.

## Acceptance criteria

### US-040-AC-01 — Positive — Generate an invoice from a fulfillment order
```gherkin
@US-040-AC-01 @positive @opt-cap038-01 @opt-cap038-02 @opt-cap038-03
Scenario: Generate an invoice from a fulfillment order
  Given a fulfillment order exists without an invoice
  And the Create an Invoice from Fulfillment Order flow action is configured
  When the flow action runs for the fulfillment order
  Then an invoice is created and the action returns the invoice record ID
  # Evidence: Invoice record for the fulfillment order and returned invoice ID  Verification: NOT RUN
```

### US-040-AC-02 — Positive — Record amounts owed on invoice lines
```gherkin
@US-040-AC-02 @positive @opt-cap038-01
Scenario: Record amounts owed on invoice lines
  Given an invoice exists for a fulfillment order with product, service or fee amounts
  When the finance specialist opens the invoice's lines
  Then each invoice line represents a portion of the invoice amount and records charge and tax amounts
  # Evidence: Invoice Line records with charge and tax amounts  Verification: NOT RUN
```

### US-040-AC-03 — Negative — Do not create another invoice when one exists
```gherkin
@US-040-AC-03 @negative @opt-cap038-01 @opt-cap038-04
Scenario: Do not create another invoice when one exists
  Given a fulfillment order already has an invoice
  When the Create an Invoice from Fulfillment Order flow action runs for the fulfillment order
  Then no additional invoice is created for that fulfillment order
  # Evidence: No duplicate invoice for the fulfillment order; duplicate prevention inferred from the action's scope  Verification: NOT RUN
```


---

# US-048 — Audit order and setup changes with events and logs

- Stage: Operations & audit
- Capabilities: CAP-046 — Audit order and setup changes with events and logs
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce operations administrator, I want to use change data capture events, order summary status events, change objects and the Setup Audit Trail to monitor and audit operational changes, so that I can investigate order and setup changes and support operational monitoring.

## Scope
Use change data capture events, order summary status events, change objects and the Setup Audit Trail for operational monitoring and audit.

## Out of scope
Process exceptions; analytics data model and retention configuration; using change events as business records; external analytics implementation.

## Acceptance criteria

### US-048-AC-01 — Positive — Receive a change event when an OrderSummary record changes
```gherkin
@US-048-AC-01 @positive @opt-cap046-01 @opt-cap046-02
Scenario: Receive a change event when an OrderSummary record changes
  Given Change Data Capture change events are enabled for OrderSummary
  And a subscriber is configured
  When an OrderSummary record is created, updated, deleted or undeleted
  Then a change event containing record change data is published to the subscriber
  # Evidence: Change event received by the subscriber  Verification: NOT RUN
```

### US-048-AC-02 — Positive — Notify subscribers when an order summary status changes
```gherkin
@US-048-AC-02 @positive @opt-cap046-01 @opt-cap046-02
Scenario: Notify subscribers when an order summary status changes
  Given an OrderSummary exists
  And a flow, Apex trigger or Pub/Sub API subscriber is configured
  When the OrderSummary status changes
  Then an OrderSumStatusChangedEvent notifies the subscriber with previous and new status values
  # Evidence: OrderSumStatusChangedEvent received by the subscriber  Verification: NOT RUN
```

### US-048-AC-03 — Positive — Review setup changes in Setup Audit Trail
```gherkin
@US-048-AC-03 @positive @opt-cap046-01 @opt-cap046-04
Scenario: Review setup changes in Setup Audit Trail
  Given the administrator has View Setup and Configuration permission
  When the administrator opens View Setup Audit Trail
  Then recent setup changes show date, user and change details and past 180 days can be downloaded
  # Evidence: Setup Audit Trail list and downloaded setup history  Verification: NOT RUN
```

### US-048-AC-04 — Positive — Record substantive order changes as change orders
```gherkin
@US-048-AC-04 @positive @opt-cap046-01 @opt-cap046-03
Scenario: Record substantive order changes as change orders
  Given an order summary exists
  When an item on the order summary is canceled
  Then a change order records the financial change and updates the order summary values
  # Evidence: Change order record and updated order summary  Verification: NOT RUN
```


---

# US-041 — Issue credit memos for managed returns and view credit details

- Stage: Invoices & credits
- Capabilities: CAP-039 — Issue credit memos and apply credits
- Screens: —
- Persona: Finance
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a finance operations specialist, I want to have credit memos generated for closed managed return merchandise authorization (RMA) returns and view their details and line items, so that the credit and refund for returned items are recorded against the order.

## Scope
Generate credit memos when a managed RMA return order closes and view credit memo details, amount available for allocation and line items.

## Out of scope
External finance system refund reconciliation; payment application policy; finance policy for adjustments.

## Acceptance criteria

### US-041-AC-01 — Positive — Generate a credit memo when a managed return merchandise authorization (RMA) return closes
```gherkin
@US-041-AC-01 @positive @opt-cap039-01 @opt-cap039-02 @opt-cap039-03
Scenario: Generate a credit memo when a managed return merchandise authorization (RMA) return closes
  Given a managed RMA return order is activated
  And Order Management returns flows are configured
  When the managed return order closes
  Then a change order is created, a credit memo is generated and a refund is initiated
  # Evidence: Credit memo, change order and updated order financials  Verification: NOT RUN
```

### US-041-AC-02 — Positive — View a credit memo and its line items
```gherkin
@US-041-AC-02 @positive @opt-cap039-01
Scenario: View a credit memo and its line items
  Given a credit memo exists for a processed return
  When the finance specialist opens the credit memo from the order summary or Credit Memo list and opens the Related tab
  Then credit memo details and line items are shown
  # Evidence: Credit Memo Details tab and Related tab line items  Verification: NOT RUN
```

### US-041-AC-03 — Positive — Show the credit memo amount available for allocation
```gherkin
@US-041-AC-03 @positive @opt-cap039-01 @opt-cap039-04
Scenario: Show the credit memo amount available for allocation
  Given a credit memo exists for an invoice
  When the finance specialist opens the credit memo
  Then the credit memo balance shows the amount available for allocation
  # Evidence: Credit memo balance field; allocation wording from capability text  Verification: NOT RUN
```

### US-041-AC-04 — Negative — No credit memo before the return closes
```gherkin
@US-041-AC-04 @negative @opt-cap039-01 @opt-cap039-05
Scenario: No credit memo before the return closes
  Given a managed return merchandise authorization (RMA) return order is not closed
  When the return order is saved with items not yet returned
  Then no credit memo or refund is created
  # Evidence: No credit memo or refund for the open return order  Verification: NOT RUN
```


---

# US-049 — Exchange an order item before or after fulfillment

- Stage: Cancel or return
- Capabilities: CAP-050 — Exchange order items before or after fulfillment
- Screens: —
- Persona: Service
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a customer service agent, I want to exchange an order item for a replacement before fulfillment or after fulfillment with a return merchandise authorization (RMA) return, so that the buyer receives a replacement product with any price difference handled.

## Scope
Exchange an order item through an even exchange before fulfillment or an RMA exchange after fulfillment.

## Out of scope
Exchange authorization policy; buyer facing Lightning Web Runtime (LWR) entry; carrier logistics; finance reconciliation.

## Acceptance criteria

### US-049-AC-01 — Positive — Process an even exchange before fulfillment
```gherkin
@US-049-AC-01 @positive @opt-cap050-01 @opt-cap050-02 @opt-cap050-03 @opt-cap050-04 @opt-cap050-05
Scenario: Process an even exchange before fulfillment
  Given an order item is eligible for a same value exchange before fulfillment
  And the Even Exchange flow is configured
  When the service agent submits an even exchange for the item
  Then the original order items are canceled and the replacement items are added
  # Evidence: Original items canceled and replacement items added  Verification: NOT RUN
```

### US-049-AC-02 — Positive — Process an uneven exchange after fulfillment with a return merchandise authorization (RMA) return
```gherkin
@US-049-AC-02 @positive @opt-cap050-01 @opt-cap050-06
Scenario: Process an uneven exchange after fulfillment with a return merchandise authorization (RMA) return
  Given an order item has been fulfilled
  And the Exchanges with RMA flow is configured
  When the service agent places an exchange with an RMA return
  Then a return order is created and funds for the replacement become available after it closes
  # Evidence: Return order and new order with refund or additional funds  Verification: NOT RUN
```

### US-049-AC-03 — Negative — Even exchange unavailable after fulfillment
```gherkin
@US-049-AC-03 @negative @opt-cap050-01 @opt-cap050-05
Scenario: Even exchange unavailable after fulfillment
  Given the order item has already been fulfilled
  And the requested replacement has a different value
  When the service agent attempts an even exchange
  Then the even exchange is not available and an exchange with a return merchandise authorization (RMA) return is required
  # Evidence: Even Exchange unavailable; RMA exchange path required  Verification: NOT RUN
```

### US-049-AC-04 — Boundary — Limit items in one even exchange
```gherkin
@US-049-AC-04 @boundary @opt-cap050-01 @opt-cap050-04
Scenario: Limit items in one even exchange
  Given more than five items are selected for one even exchange
  When the service agent attempts to exchange the items together
  Then only five items can be exchanged at one time
  # Evidence: Exchange Items selection limited to five items  Verification: NOT RUN
```


---

# US-050 — Reship missing or lost order items

- Stage: Cancel or return
- Capabilities: CAP-051 — Reship missing or lost order items
- Screens: —
- Persona: Service
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a customer service agent, I want to create a reship fulfillment order for missing or lost order items at no additional cost, so that the buyer receives replacement items for the missing or lost shipment.

## Scope
Create a reship fulfillment order for eligible missing or lost order items.

## Out of scope
Reship eligibility policy; buyer facing Lightning Web Runtime (LWR) entry; carrier claim handling; finance reconciliation.

## Acceptance criteria

### US-050-AC-01 — Positive — Create a reship fulfillment order
```gherkin
@US-050-AC-01 @positive @opt-cap051-01 @opt-cap051-02 @opt-cap051-03
Scenario: Create a reship fulfillment order
  Given a fulfilled order summary has missing or lost eligible items
  And the Reship Order flow is configured
  When the service agent completes the Reship Order flow for the items
  Then a reship fulfillment order is created for the selected items
  # Evidence: Reship fulfillment order for selected items  Verification: NOT RUN
```

### US-050-AC-02 — Positive — Ship reshipped items at no additional cost
```gherkin
@US-050-AC-02 @positive @opt-cap051-01
Scenario: Ship reshipped items at no additional cost
  Given a reship fulfillment order has been created
  When the reship fulfillment order is fulfilled
  Then the items are shipped at no additional cost to the buyer
  # Evidence: Reship fulfillment order shipped without additional charge  Verification: NOT RUN
```

### US-050-AC-03 — Negative — Ineligible items are not listed for reshipment
```gherkin
@US-050-AC-03 @negative @opt-cap051-01 @opt-cap051-04
Scenario: Ineligible items are not listed for reshipment
  Given an order item is not eligible for reshipment
  When the service agent opens Create Reship Order
  Then the ineligible item is not listed
  # Evidence: Create Reship Order lists eligible items only  Verification: NOT RUN
```


---

# US-051 — Apply a discount to an order item after the order is placed

- Stage: Service & warranty
- Capabilities: CAP-052 — Apply post-order discounts and price adjustments
- Screens: —
- Persona: Service
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a customer service agent, I want to apply an amount or percentage discount to one or more eligible order items after checkout, so that the order summary reflects the adjusted amount owed.

## Scope
Apply an amount or percentage discount to eligible order items through the Discount flow and record the resulting change orders and updated order summary totals.

## Out of scope
Buyer initiated discounts; cart promotions; who can approve discounts; external finance reconciliation.

## Acceptance criteria

### US-051-AC-01 — Positive — Apply an amount discount to an eligible order item
```gherkin
@US-051-AC-01 @positive @opt-cap052-01 @opt-cap052-02 @opt-cap052-03
Scenario: Apply an amount discount to an eligible order item
  Given an order summary has eligible items
  And the Discount flow is configured
  When the service agent enters an amount discount and submits the discount
  Then the entered amount is applied as the discount to the item
  # Evidence: Order item discount amount and updated totals  Verification: NOT RUN
```

### US-051-AC-02 — Positive — Update order summary totals through change orders
```gherkin
@US-051-AC-02 @positive @opt-cap052-01 @opt-cap052-04
Scenario: Update order summary totals through change orders
  Given eligible items are before allocation or after fulfillment
  When the service agent submits the discount
  Then a change order is created for the discounted items and order summary totals are updated
  # Evidence: Change order and updated order summary totals  Verification: NOT RUN
```

### US-051-AC-03 — Negative — Ineligible items are not listed for discount
```gherkin
@US-051-AC-03 @negative @opt-cap052-01
Scenario: Ineligible items are not listed for discount
  Given an order item is not eligible for a discount
  When the service agent opens the Discount Items page
  Then the ineligible item is not listed
  # Evidence: Discount Items lists eligible items only  Verification: NOT RUN
```


---

# US-052 — Place an assisted order and generate a payment link

- Stage: Service & warranty
- Capabilities: CAP-053 — Place assisted orders on behalf of a buyer
- Screens: —
- Persona: Service
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a customer service agent, I want to place an order on behalf of a buyer and generate a payment link for the amount owed, so that the buyer receives a link to pay for the assisted order.

## Scope
Create an order on behalf of a B2B buyer with the Order on Behalf Of flow and generate a payment link for payment.

## Out of scope
Buyer self service checkout; payment processor settlement; finance reconciliation; storefront Lightning Web Runtime (LWR) entry.

## Acceptance criteria

### US-052-AC-01 — Positive — Place an order on behalf of a B2B buyer
```gherkin
@US-052-AC-01 @positive @opt-cap053-01 @opt-cap053-02 @opt-cap053-03 @opt-cap053-04
Scenario: Place an order on behalf of a B2B buyer
  Given the Order on Behalf Of flow is configured
  And a buyer account and buyer context exist
  When the service agent completes the Order on Behalf Of flow for the buyer
  Then an order is created on behalf of the buyer
  # Evidence: Order created for the buyer from the assisted order flow  Verification: NOT RUN
```

### US-052-AC-02 — Positive — Generate a payment link for the amount owed
```gherkin
@US-052-AC-02 @positive @opt-cap053-01 @opt-cap053-05
Scenario: Generate a payment link for the amount owed
  Given Payments is configured for payment links
  And an amount is owed by the buyer
  When the service agent runs the Generate Payment Link flow with a predefined amount
  Then a payment link is generated with the chosen expiry setting
  # Evidence: Generated payment link for the amount owed  Verification: NOT RUN
```

### US-052-AC-03 — Negative — Unsupported store features are unavailable in assisted ordering
```gherkin
@US-052-AC-03 @negative @opt-cap053-01 @opt-cap053-07
Scenario: Unsupported store features are unavailable in assisted ordering
  Given the assisted order would include multiple payment types or multiple delivery groups
  When the service agent opens the Order on Behalf Of flow
  Then multiple payment types and multiple delivery groups are not offered
  # Evidence: Order on Behalf Of flow excludes unsupported store features  Verification: NOT RUN
```

### US-052-AC-04 — Positive — Select a buyer owner for a B2B assisted order
```gherkin
@US-052-AC-04 @positive @opt-cap053-01 @opt-cap053-06
Scenario: Select a buyer owner for a B2B assisted order
  Given a B2B order is being placed on behalf of a buyer
  And the buyer has a related buyer account
  When the service agent places the B2B order
  Then the selected buyer is the order owner
  # Evidence: Buyer selected as order owner on the assisted order  Verification: NOT RUN
```


---

# US-053 — Choose shipping address and delivery method at checkout

- Stage: Cart & checkout
- Capabilities: CAP-033 — Configure shipping methods and split shipment
- Screens: —
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to choose a shipping address and delivery method at checkout, so that I can control where and how my order is delivered.

## Scope
Enter or select a shipping address and choose an available delivery method at checkout, with delivery cost shown before order submission.

## Out of scope
Shipping profile, zone and rate setup (US-029); split shipment across multiple addresses; carrier live rates.

## Acceptance criteria

### US-053-AC-01 — Positive — Choose shipping address and delivery method
```gherkin
@US-053-AC-01 @positive @opt-cap033-01 @opt-cap033-02
Scenario: Choose shipping address and delivery method
  Given the buyer has a valid cart
  And shipping profiles and delivery methods are configured
  When the buyer enters a shipping address and selects an available delivery method at checkout
  Then the selected delivery method is shown with its delivery cost and the checkout total updates
  # Evidence: Checkout page shows selected shipping address, delivery method and delivery cost  Verification: NOT RUN
```

### US-053-AC-02 — Positive — Show available delivery methods
```gherkin
@US-053-AC-02 @positive @opt-cap033-01 @opt-cap033-02
Scenario: Show available delivery methods
  Given the buyer has entered a shipping address
  When the buyer opens the delivery method choices at checkout
  Then configured delivery methods available for the address and cart are shown
  # Evidence: Checkout page lists available delivery methods for the address  Verification: NOT RUN
```


---

# US-054 — Pay by card at checkout

- Stage: Payments & refunds
- Capabilities: CAP-041 — Authorize, capture and refund payments
- Screens: —
- Persona: Buyer
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to pay for my order by card at checkout, so that I can complete my purchase with a card payment.

## Scope
Submit card payment details at checkout and have the payment accepted for the order.

## Out of scope
Payment gateway configuration; refunds and excess funds handling; stored payment method administration.

## Acceptance criteria

### US-054-AC-01 — Positive — Pay by card at checkout
```gherkin
@US-054-AC-01 @positive @opt-cap041-01 @opt-cap041-02 @opt-cap041-03
Scenario: Pay by card at checkout
  Given checkout payment processing is configured
  And a card gateway is configured
  When the buyer submits card payment details at checkout
  Then the card payment is accepted for the checkout
  # Evidence: Checkout payment acceptance state  Verification: NOT RUN
```

### US-054-AC-02 — Positive — Show card payment option at checkout
```gherkin
@US-054-AC-02 @positive @opt-cap041-01 @opt-cap041-02
Scenario: Show card payment option at checkout
  Given a card payment method is enabled for the store
  When the buyer reaches the payment step at checkout
  Then the card payment option is shown for selection
  # Evidence: Checkout page shows card payment option  Verification: NOT RUN
```


---

# US-055 — Seller reviews and approves a buyer quote

- Stage: Quotes
- Capabilities: CAP-025 — Review and manage buyer quotes
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to review a buyer quote and approve it, so that the buyer can see the approved status and proceed with the quoted items.

## Scope
Review a buyer quote and its line items, update pricing or status as needed, and approve the quote so the buyer sees the approved status in the store.

## Out of scope
Quote request creation (US-023); quote acceptance and cart conversion (US-025); contract authoring.

## Acceptance criteria

### US-055-AC-01 — Positive — Seller approves a buyer quote
```gherkin
@US-055-AC-01 @positive @opt-cap025-01 @opt-cap025-03
Scenario: Seller approves a buyer quote
  Given a buyer has submitted a quote
  When the seller reviews the quote and updates its status to Approved
  Then the quote is approved and the buyer sees the approved status in the store
  # Evidence: Quote status Approved and buyer-visible status update  Verification: NOT RUN
```

### US-055-AC-02 — Positive — Seller reviews quote details
```gherkin
@US-055-AC-02 @positive @opt-cap025-01 @opt-cap025-02
Scenario: Seller reviews quote details
  Given a buyer quote exists
  When the seller opens the quote for review
  Then quote details and line items are shown to the seller
  # Evidence: Quote details and line items visible to seller  Verification: NOT RUN
```


---

# US-056 — Buyer starts a return from order history

- Stage: Cancel or return
- Capabilities: CAP-037 — Create and manage return orders
- Screens: —
- Persona: Buyer
- Route: Extension
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Candidate · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to start a return for eligible items from my order history, so that I can return delivered products without contacting support.

## Scope
Start a self service return for eligible items from the buyer order history; the store validates the return before a refund is issued.

## Out of scope
Return receipt and inspection; refund settlement; return label provider setup; buyer facing Lightning Web Runtime (LWR) component design.

## Acceptance criteria

### US-056-AC-01 — Positive — Buyer starts a return from order history
```gherkin
@US-056-AC-01 @positive @opt-cap037-01 @opt-cap037-02
Scenario: Buyer starts a return from order history
  Given the buyer has a delivered order in order history
  And self service returns are enabled
  When the buyer selects eligible items to return and submits the return request
  Then a return request is created and awaits store validation
  # Evidence: Return request created from the buyer order  Verification: NOT RUN
```

### US-056-AC-02 — Positive — Store validates return before refund
```gherkin
@US-056-AC-02 @positive @opt-cap037-04
Scenario: Store validates return before refund
  Given a buyer submitted return request exists
  When the store validates the return
  Then the refund is issued only after the return is validated
  # Evidence: Store validation record before refund  Verification: NOT RUN
```


---

# US-058 — Install Commerce Analytics dashboards and reports

- Stage: Operations & audit
- Capabilities: CAP-054 — Install Commerce Analytics dashboards and reports
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce operations administrator, I want to install the Commerce Analytics dashboards and reports from Commerce Setup Assistant, so that I can open the standard dashboards from the store Insights menu and review store performance.

## Scope
Install Dashboards from Commerce Setup Assistant Additional Setup; refresh to check installation status; open Business Overview Dashboard from store Insights; select All time range and open a report in Report Viewer to customize it.

## Out of scope
Custom analytics builds; CRM Analytics apps; Tableau; data model or report definitions not described on the cited pages.

## Acceptance criteria

### US-058-AC-01 — Positive — Install Commerce Analytics dashboards
```gherkin
@US-058-AC-01 @positive @opt-cap054-01 @opt-cap054-02 @opt-cap054-03
Scenario: Install Commerce Analytics dashboards
  Given an administrator opens Commerce Setup Assistant
  And the Salesforce Commerce Setup tile is visible
  When the administrator opens Additional Setup under Dashboards and Reports and clicks Install Dashboards
  Then Commerce Analytics dashboard installation starts and its status can be checked by refreshing the page
  # Evidence: Commerce Setup Assistant Additional Setup and dashboards installation status  Verification: NOT RUN
```

### US-058-AC-02 — Positive — Open the Business Overview dashboard
```gherkin
@US-058-AC-02 @positive @opt-cap054-01 @opt-cap054-04
Scenario: Open the Business Overview dashboard
  Given Commerce Analytics dashboards are installed
  And the store home page is available
  When the administrator opens Insights and selects Business Overview Dashboard
  Then the Business Overview Dashboard opens and its Time Range menu offers All to apply to the dashboard reports
  # Evidence: Store Insights menu and Business Overview Dashboard Time Range control  Verification: NOT RUN
```

### US-058-AC-03 — Positive — Open a dashboard report in Report Viewer
```gherkin
@US-058-AC-03 @positive @opt-cap054-01 @opt-cap054-05
Scenario: Open a dashboard report in Report Viewer
  Given the Business Overview Dashboard is open
  When the administrator clicks a dashboard report
  Then the report opens in Report Viewer where the administrator can change the chart type or add filters
  # Evidence: Report Viewer opened from a dashboard report  Verification: NOT RUN
```


---

# US-059 — Review business, order and promotion dashboards

- Stage: Operations & audit
- Capabilities: CAP-055 — Interpret Commerce Analytics business, order and promotion dashboards
- Screens: —
- Persona: Admin
- Route: OOTB
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce operations administrator, I want to use the standard Commerce Analytics business overview, order and promotion dashboards, so that I can monitor store metrics, order volume, fulfillment efficiency, returns, refunds and promotional effectiveness.

## Scope
Use the standard Business Overview Dashboard for key store metrics and the Commerce Orders and Commerce Promotions dashboards for order volume, fulfillment efficiency, returns, refunds and promotional effectiveness.

## Out of scope
Custom analytics builds; CRM Analytics apps; Tableau; creating new reports beyond opening a preconfigured report in Report Viewer.

## Acceptance criteria

### US-059-AC-01 — Positive — Review order operations in Commerce Orders Dashboard
```gherkin
@US-059-AC-01 @positive @opt-cap055-01 @opt-cap055-02
Scenario: Review order operations in Commerce Orders Dashboard
  Given the Commerce Orders Dashboard is available
  When the administrator opens the Commerce Orders Dashboard
  Then the dashboard shows order volume, fulfillment efficiency, returns and refunds
  # Evidence: Commerce Orders Dashboard  Verification: NOT RUN
```

### US-059-AC-02 — Positive — Review promotional effectiveness
```gherkin
@US-059-AC-02 @positive @opt-cap055-01 @opt-cap055-03
Scenario: Review promotional effectiveness
  Given the Commerce Promotions Dashboard is available
  When the administrator opens the Commerce Promotions Dashboard
  Then the dashboard shows promotional effectiveness alongside the other preconfigured Commerce Analytics dashboards
  # Evidence: Commerce Promotions Dashboard  Verification: NOT RUN
```


---

# US-060 — Review revenue, payments and finance dashboards

- Stage: Operations & audit
- Capabilities: CAP-056 — Interpret revenue, payments and finance dashboards
- Screens: —
- Persona: Finance
- Route: OOTB
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a finance operations analyst, I want to review the standard Commerce Analytics payments and finance dashboards, so that I can monitor payment processing and overall financial well being.

## Scope
Use the Commerce Analytics Commerce Payments and Commerce Finance dashboards to monitor payment processing, revenue and financial well being.

## Out of scope
Custom finance reconciliation; external finance systems; custom analytics builds; Tableau or CRM Analytics apps.

## Acceptance criteria

### US-060-AC-01 — Positive — Open Commerce Payments dashboard
```gherkin
@US-060-AC-01 @positive @opt-cap056-01 @opt-cap056-02
Scenario: Open Commerce Payments dashboard
  Given Commerce Analytics dashboards are installed
  And the finance persona can access the store dashboards
  When the finance user opens the Commerce Payments dashboard
  Then the dashboard shows payment processing information for the store
  # Evidence: Commerce Payments Dashboard  Verification: NOT RUN
```

### US-060-AC-02 — Positive — Review financial well being in Commerce Finance dashboard
```gherkin
@US-060-AC-02 @positive @opt-cap056-01 @opt-cap056-03
Scenario: Review financial well being in Commerce Finance dashboard
  Given the Commerce Finance Dashboard is available
  When the finance user opens the Commerce Finance Dashboard
  Then the Commerce Finance Dashboard shows the store's overall financial well being
  # Evidence: Commerce Finance Dashboard  Verification: NOT RUN
```


---

# US-061 — Set up Data 360 for B2B Commerce and install Intelligence Analytics

- Stage: Operations & audit
- Capabilities: CAP-057 — Set up Data 360 for B2B Commerce and install Intelligence Analytics
- Screens: —
- Persona: Admin
- Route: License-gated
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce operations administrator, I want to set up Data 360 for B2B Commerce, connect store data and install Intelligence Analytics, so that I can open the Data 360 powered Intelligence Analytics dashboards for the store.

## Scope
Connect store data in Experience Builder and share site data with Data Cloud using the same data space as Commerce Setup Assistant; run Data 360 setup prerequisites and permission sets in Commerce Setup Assistant; assign the store to a data space; install Intelligence Analytics and publish the site.

## Out of scope
Data 360 connector configuration beyond the cited steps; custom data streams; Omnichannel Inventory connector setup beyond the optional step; Commerce Personalization; custom analytics builds.

## Acceptance criteria

### US-061-AC-01 — Positive — Connect store engagement data in Experience Builder
```gherkin
@US-061-AC-01 @positive @opt-cap057-01 @opt-cap057-02
Scenario: Connect store engagement data in Experience Builder
  Given an active B2B store site exists
  And Data 360 is available for the org
  When the administrator opens Builder Settings Integrations, selects Add to Site on the Data 360 card and turns on Share site data with Data Cloud
  Then the site is configured to share site data with Data Cloud for the selected data space
  # Evidence: Experience Builder Data 360 integration settings  Verification: NOT RUN
```

### US-061-AC-02 — Positive — Complete Data 360 prerequisites in Commerce Setup Assistant
```gherkin
@US-061-AC-02 @positive @opt-cap057-01 @opt-cap057-03
Scenario: Complete Data 360 prerequisites in Commerce Setup Assistant
  Given the administrator opens Commerce Setup Assistant and enables Commerce and Order Management features
  When the administrator clicks Set Up for Data 360 Connections and completes setup
  Then Data 360 setup completes and the Data 360 Admin, Commerce Intelligence Admin and Einstein Analytics Admin permission sets are assigned to the logged in user
  # Evidence: Commerce Setup Assistant Data 360 prerequisites and assigned permission sets  Verification: NOT RUN
```

### US-061-AC-03 — Positive — Assign the store to a data space
```gherkin
@US-061-AC-03 @positive @opt-cap057-01 @opt-cap057-04
Scenario: Assign the store to a data space
  Given Data 360 setup is complete
  And a store exists in Commerce Setup Assistant
  When the administrator selects a data space and assigns the store
  Then the store is assigned to the data space and the same data space is available to Experience Builder and Commerce Setup Assistant
  # Evidence: Store data space assignment  Verification: NOT RUN
```

### US-061-AC-04 — Positive — Install Intelligence Analytics dashboards
```gherkin
@US-061-AC-04 @positive @opt-cap057-01 @opt-cap057-05
Scenario: Install Intelligence Analytics dashboards
  Given Data 360 features are deployed for the assigned data space
  When the administrator clicks Install next to Install Intelligence Analytics and refreshes until installation completes
  Then View Intelligence Analytics becomes available and opens the Intelligence Analytics dashboards
  # Evidence: Install Intelligence Analytics status and View Intelligence Analytics link  Verification: NOT RUN
```


---

# US-062 — View Advanced Insights Overview and Shopper Intelligence dashboards

- Stage: Operations & audit
- Capabilities: CAP-058 — View Advanced Insights Overview and Shopper Intelligence dashboards
- Screens: —
- Persona: Admin
- Route: License-gated
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce operations administrator, I want to view the Data 360 powered Advanced Insights Overview and Shopper Intelligence dashboards, so that I can act on store performance insights and understand active, at risk and churned customer behavior.

## Scope
Review trends, calculated insights, goals, recommended actions and key performance indicators by store in Advanced Insights Overview; review active, at risk and churned customers and first time and repeat purchase behavior in Shopper Intelligence.

## Out of scope
Custom calculated insights; editing dashboard configuration; customer level personalization; custom analytics builds.

## Acceptance criteria

### US-062-AC-01 — Positive — View Advanced Insights Overview insights
```gherkin
@US-062-AC-01 @positive @opt-cap058-01 @opt-cap058-02
Scenario: View Advanced Insights Overview insights
  Given Data 360 for B2B Commerce is configured
  And Intelligence Analytics dashboards are installed
  When the administrator opens the Advanced Insights Overview dashboard
  Then the dashboard shows trends, calculated insights tied to goals and recommended actions plus real time visualizations of key performance indicators by store
  # Evidence: Advanced Insights Overview dashboard  Verification: NOT RUN
```

### US-062-AC-02 — Positive — Review Shopper Intelligence segments
```gherkin
@US-062-AC-02 @positive @opt-cap058-01 @opt-cap058-03
Scenario: Review Shopper Intelligence segments
  Given Intelligence Analytics dashboards are installed
  And shopper data is available from connected stores
  When the administrator opens the Shopper Intelligence Analytics Dashboard for B2B Stores
  Then the dashboard shows behavior for active, at risk and churned customers plus first time and repeat purchase behavior
  # Evidence: Shopper Intelligence Analytics Dashboard for B2B Stores  Verification: NOT RUN
```


---

# US-063 — View Inventory, Product and Search Intelligence dashboards

- Stage: Operations & audit
- Capabilities: CAP-059 — View Inventory, Product and Search Intelligence dashboards
- Screens: —
- Persona: Admin
- Route: License-gated
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce operations administrator, I want to view the Data 360 powered Inventory, Product and Search Intelligence dashboards, so that I can review inventory health, product and category performance, product searches and storefront search behavior.

## Scope
Use Inventory Intelligence for inventory levels, orders and units sold across locations and location groups; Product Intelligence for top selling categories and regions, low selling products, product searches and products bought together; Search Intelligence for search terms with no results, click through rates and search trends.

## Out of scope
Configuring Omnichannel Inventory beyond the setup prerequisite; custom data streams; changing search ranking; custom analytics builds.

## Acceptance criteria

### US-063-AC-01 — Positive — Review inventory performance
```gherkin
@US-063-AC-01 @positive @opt-cap059-01 @opt-cap059-02
Scenario: Review inventory performance
  Given Data 360 for B2B Commerce is configured
  And Salesforce Omnichannel Inventory is connected for the dashboard
  When the administrator opens the Inventory Intelligence Analytics Dashboard
  Then the dashboard shows inventory levels and orders across locations and location groups plus units sold
  # Evidence: Inventory Intelligence Analytics Dashboard  Verification: NOT RUN
```

### US-063-AC-02 — Positive — Review product and category performance
```gherkin
@US-063-AC-02 @positive @opt-cap059-01 @opt-cap059-03
Scenario: Review product and category performance
  Given Intelligence Analytics dashboards are installed
  And product data is available
  When the administrator opens the Product Intelligence Analytics Dashboard
  Then the dashboard shows top selling categories across regions, low selling products, product searches and frequently bought together products
  # Evidence: Product Intelligence Analytics Dashboard  Verification: NOT RUN
```

### US-063-AC-03 — Positive — Review storefront search performance
```gherkin
@US-063-AC-03 @positive @opt-cap059-01 @opt-cap059-04
Scenario: Review storefront search performance
  Given Intelligence Analytics dashboards are installed
  And storefront engagement data is shared with Data 360
  When the administrator opens the Search Intelligence Analytics Dashboard for B2B Stores
  Then the dashboard shows search terms that return no results, click through rates and search trends over time
  # Evidence: Search Intelligence Analytics Dashboard for B2B Stores  Verification: NOT RUN
```


---

# US-064 — Discover products with the Guided Shopping Agent

- Stage: Store & catalog
- Capabilities: CAP-060 — Discover products with the guided shopping agent
- Screens: —
- Persona: Buyer
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to ask the Guided Shopping Agent to find products and view product details in a conversational messaging channel, so that I can discover permitted products without leaving the conversation.

## Scope
Ask the Guided Shopping Agent in a B2B store about products, receive product results and view product details in the messaging channel.

## Out of scope
Substitute product step; reorder, order status and case creation through the agent; custom branding for the Commerce Product Details subagent; agent data masking is disabled; usage consumes Einstein Requests and possibly Data 360 credits.

## Acceptance criteria

### US-064-AC-01 — Positive — Ask the Guided Shopping Agent for products
```gherkin
@US-064-AC-01 @positive @opt-cap-060-01
Scenario: Ask the Guided Shopping Agent for products
  Given a B2B store has the Guided Shopping Agent configured
  And the messaging channel is available
  When the buyer asks the Guided Shopping Agent to find products
  Then the agent returns product information in the conversation
  # Evidence: Guided Shopping Agent conversation showing product results  Verification: NOT RUN
```

### US-064-AC-02 — Positive — View product details in the conversation
```gherkin
@US-064-AC-02 @positive @opt-cap-060-01
Scenario: View product details in the conversation
  Given a buyer is in a product discovery conversation with the Guided Shopping Agent
  And the buyer is identified
  When the buyer asks to open a product
  Then the agent shows the product details in the conversation
  # Evidence: Guided Shopping Agent conversation showing product details  Verification: NOT RUN
```

### US-064-AC-03 — Positive — Use guided shopping in the messaging channel
```gherkin
@US-064-AC-03 @positive @opt-cap-060-01
Scenario: Use guided shopping in the messaging channel
  Given the messaging channel is configured
  And the store domain is added as a trusted site
  When the buyer starts a conversation with the Guided Shopping Agent
  Then the conversation runs in the messaging channel
  # Evidence: Messaging channel conversation with the Guided Shopping Agent  Verification: NOT RUN
```


---

# US-065 — Enable Commerce Einstein and show product recommendations

- Stage: Store & catalog
- Capabilities: CAP-088 — Enable Commerce Einstein for storefront personalization; CAP-089 — Show product recommendations on B2B store pages
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to enable Commerce Einstein and add product recommendations to B2B store pages, so that buyers see recommendations from the configured source on store pages.

## Scope
Enable Commerce Einstein for storefront personalization, turn on storefront activity tracking and semantic search, and add a Carousel component with the Product Recommendations data source to B2B store pages.

## Out of scope
Recommendation quality or availability when shopper activity data is insufficient; custom recommender models; documented timing and data limits apply: deployment can take up to 24 hours, catalog changes are sent to Commerce Einstein every 7 days by default, manual reindexing can take up to 24 hours, the default Hide Fewer Than value is 1, and storefront activity tracking uses cookies and session storage; Einstein data use beyond the cited page.

## Acceptance criteria

### US-065-AC-01 — Positive — Turn on storefront activity tracking and semantic search
```gherkin
@US-065-AC-01 @positive @opt-cap-088-01 @opt-cap-089-01
Scenario: Turn on storefront activity tracking and semantic search
  Given Commerce Einstein is enabled
  And the Content Security Policy trusted site for the Commerce Einstein domain is added
  And shopper cookies and session storage are allowed
  When the administrator turns on storefront activity tracking and semantic search
  Then storefront activity tracking and semantic search are enabled
  # Evidence: Commerce Einstein settings showing storefront activity tracking and semantic search enabled  Verification: NOT RUN
```

### US-065-AC-02 — Positive — Add product recommendations to a store page
```gherkin
@US-065-AC-02 @positive @opt-cap-088-01 @opt-cap-089-01
Scenario: Add product recommendations to a store page
  Given Commerce Einstein is enabled
  And Experience Builder, Carousel and Product Card components are available
  And the store is published
  When the administrator adds a Carousel component with the Product Recommendations data source and selects the source and recommender
  Then the store page shows product recommendations from the selected source
  # Evidence: Store page showing the recommendations Carousel  Verification: NOT RUN
```

### US-065-AC-03 — Boundary — Apply the minimum product count
```gherkin
@US-065-AC-03 @boundary @opt-cap-089-01
Scenario: Apply the minimum product count
  Given a Carousel component uses the Product Recommendations data source
  And the Hide Fewer Than value is left at the default value of 1
  When fewer than 1 product qualifies for recommendations
  Then recommendations may not appear or may show fallback recommendations
  # Evidence: Store page recommendations Carousel state  Verification: NOT RUN
```

### US-065-AC-04 — Boundary — Respect catalog change timing
```gherkin
@US-065-AC-04 @boundary @opt-cap-088-01
Scenario: Respect catalog change timing
  Given Commerce Einstein is enabled
  When catalog changes are made and a manual reindex is requested
  Then catalog changes are sent to Commerce Einstein every 7 days by default
  And manual reindexing can take up to 24 hours
  # Evidence: Commerce Einstein catalog sync and reindex status  Verification: NOT RUN
```


---

# US-066 — Reorder a past order with the Guided Shopping Agent

- Stage: Cart & checkout
- Capabilities: CAP-061 — Reorder past orders into the cart with the guided shopping agent
- Screens: —
- Persona: Buyer
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to ask the Guided Shopping Agent to reorder a past order into the cart, so that I can review the cart and continue through standard checkout.

## Scope
Ask the Guided Shopping Agent to reorder a previous order; the agent adds the previous order products to the cart and presents a cart URL (uniform resource locator) for the buyer to review and check out through standard checkout.

## Out of scope
Placing the order through the agent; products that are not simple products; qualification rules and localization on Lightning web components; Einstein Requests and Data 360 credit consumption.

## Acceptance criteria

### US-066-AC-01 — Positive — Reorder a previous order into the cart
```gherkin
@US-066-AC-01 @positive @opt-cap-061-01
Scenario: Reorder a previous order into the cart
  Given the buyer is identified through the Commerce Customer Verification subagent
  And a previous order exists
  And the Commerce Order and Commerce Cart Management subagents are available
  And the standard Add Order to Cart action is available
  When the buyer asks the Guided Shopping Agent to reorder the previous order
  Then the agent adds the previous order products to the cart
  And the agent presents a cart URL (uniform resource locator)
  # Evidence: Cart showing the added products and the cart URL (uniform resource locator) in the conversation  Verification: NOT RUN
```

### US-066-AC-02 — Positive — Return the cart without placing the order
```gherkin
@US-066-AC-02 @positive @opt-cap-061-01
Scenario: Return the cart without placing the order
  Given the Guided Shopping Agent has added products from a previous order to the cart
  When the agent responds to the reorder request
  Then the agent presents the cart URL (uniform resource locator) so the buyer can review the cart and continue through standard checkout
  And the agent does not place an order
  # Evidence: Agent response with cart URL (uniform resource locator) and no order created  Verification: NOT RUN
```

### US-066-AC-03 — Negative — Reject a product that is not a simple product
```gherkin
@US-066-AC-03 @negative @opt-cap-061-01
Scenario: Reject a product that is not a simple product
  Given a previous order contains a product that is not a simple product
  When the buyer asks the Guided Shopping Agent to reorder the previous order
  Then the Commerce Cart Management subagent does not add that product to the cart
  # Evidence: Cart missing the non-simple product  Verification: NOT RUN
```


---

# US-067 — Look up order status with the Guided Shopping Agent

- Stage: Order capture
- Capabilities: CAP-062 — Look up order status with the guided shopping agent
- Screens: —
- Persona: Buyer
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to ask the Guided Shopping Agent for the status of an existing order, so that I can check order status without leaving the conversation.

## Scope
Ask the Guided Shopping Agent to look up an existing order; the agent returns order status and an order URL (uniform resource locator).

## Out of scope
Shipment details, which remain on the existing order page; citation step; order changes; Einstein Requests and Data 360 credit consumption.

## Acceptance criteria

### US-067-AC-01 — Positive — Look up an existing order
```gherkin
@US-067-AC-01 @positive @opt-cap-062-01
Scenario: Look up an existing order
  Given the buyer is identified
  And an existing order exists
  And the Commerce Order subagent is configured with the store URL (uniform resource locator) and order summary URL
  And the standard Look Up Order Summary for Commerce action is available
  When the buyer asks the Guided Shopping Agent for the status of the order
  Then the agent returns the order status
  And the agent returns an order URL
  # Evidence: Agent response showing order status and order URL  Verification: NOT RUN
```

### US-067-AC-02 — Positive — Open the order from the returned URL
```gherkin
@US-067-AC-02 @positive @opt-cap-062-01
Scenario: Open the order from the returned URL
  Given the agent returned an order URL (uniform resource locator) for an existing order
  When the buyer opens the order URL
  Then the order summary page opens for that order
  # Evidence: Order summary page opened from the agent response  Verification: NOT RUN
```


---

# US-068 — Report an order problem through a confirmed agent action

- Stage: Service & warranty
- Capabilities: CAP-066 — Create custom agent actions with Flow, Apex or prompts; CAP-070 — Require user confirmation before agent actions change records; CAP-043 — Manage post-order cases for buyer issues
- Screens: —
- Persona: Buyer
- Route: Build workflow
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a hospital buyer, I want to report an order problem in the agent conversation and create a case after I confirm, so that the issue is recorded against my account and order for follow-up.

## Scope
Report a post-order issue such as a damaged product to an agent; a custom agent action that uses a flow creates a case linked to the buyer and order context after the buyer confirms.

## Out of scope
What the buyer sees after the case is created, including whether a case number is returned (named gap, DEC-020); entitlement policy and Service Cloud case process setup; custom actions created in an agent version are not available in the asset library.

## Acceptance criteria

### US-068-AC-01 — Positive — Configure a custom action that creates a case
```gherkin
@US-068-AC-01 @positive @opt-cap-066-01 @opt-cap-070-01 @opt-cap-043-01
Scenario: Configure a custom action that creates a case
  Given the agent is in draft state
  And a flow that creates a case is available
  And the user has Manage AI Agents and Manage Flow permissions
  When the administrator creates a custom agent action using the flow and enables Require user confirmation
  Then the custom agent action is available in the agent with user confirmation required
  # Evidence: Agent action settings showing Require user confirmation  Verification: NOT RUN
```

### US-068-AC-02 — Positive — Ask for confirmation before creating the case
```gherkin
@US-068-AC-02 @positive @opt-cap-066-01 @opt-cap-070-01 @opt-cap-043-01
Scenario: Ask for confirmation before creating the case
  Given the custom action for case creation has Require user confirmation enabled
  When the buyer reports a damaged product and the agent proposes to create a case
  Then the agent asks the buyer to confirm before the case is created
  And the case is not created before confirmation
  # Evidence: Confirmation prompt in the agent conversation and no case before confirmation  Verification: NOT RUN
```

### US-068-AC-03 — Positive — Create the order linked case after confirmation
```gherkin
@US-068-AC-03 @positive @opt-cap-066-01 @opt-cap-070-01 @opt-cap-043-01
Scenario: Create the order linked case after confirmation
  Given the buyer reports a post-order issue
  And Service setup, case assignment and buyer access are configured
  And order data is available
  And the buyer confirms the action
  When the custom agent action runs
  Then a case is created
  And the case is linked to the buyer and the order context
  # Evidence: Case record linked to the buyer and order created after confirmation  Verification: NOT RUN
```


---

# US-069 — Ingest ERP and store data and unify accounts in Data 360

- Stage: Operations & audit
- Capabilities: CAP-075 — Connect and ingest data into Data 360; CAP-077 — Model and customize data with Data 360 DMOs; CAP-078 — Unify profiles with Data 360 identity resolution
- Screens: —
- Persona: Account rep
- Route: Build integration
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an account rep, I want to have ERP and store data ingested into Data 360 and accounts unified, so that I can review account health from unified account data.

## Scope
Connect enterprise resource planning (ERP) and store data sources to Data 360, map data streams to data lake objects and data model objects, and run identity resolution to generate unified account profiles.

## Out of scope
Data 360 credits consumed by ingestion, data streams and identity resolution; unified profiles are not golden records and do not pick winning values or override source data; connector availability and refresh behavior vary; data model object (DMO) category and relationship restrictions. Identity resolution rulesets process as frequently as every 60 minutes to 24 hours depending on the data source.

## Acceptance criteria

### US-069-AC-01 — Positive — Connect ERP and store data sources
```gherkin
@US-069-AC-01 @positive @opt-cap-075-01 @opt-cap-077-01 @opt-cap-078-01
Scenario: Connect ERP and store data sources
  Given the org is entitled to Data 360
  And enterprise resource planning (ERP) and store data sources are configured
  And a data space exists
  When the administrator connects the ERP and store data sources and maps the data streams to data lake objects and data model objects
  Then the data streams ingest ERP and store source data into data lake objects
  # Evidence: Data streams and data lake objects showing ingested ERP and store data  Verification: NOT RUN
```

### US-069-AC-02 — Positive — Map account data to a data model object
```gherkin
@US-069-AC-02 @positive @opt-cap-075-01 @opt-cap-077-01 @opt-cap-078-01
Scenario: Map account data to a data model object
  Given data lake objects and data streams exist for account data
  When the administrator maps data lake object fields to a data model object and relates it to related data model objects
  Then the account data is organized in the data model object for segmentation and activation
  # Evidence: Data model object mapping and relationships showing account data  Verification: NOT RUN
```

### US-069-AC-03 — Positive — Unify accounts with identity resolution
```gherkin
@US-069-AC-03 @positive @opt-cap-075-01 @opt-cap-077-01 @opt-cap-078-01
Scenario: Unify accounts with identity resolution
  Given source profile data exists
  And data model objects exist
  And an identity resolution ruleset exists
  And a unified profile data space exists
  When the identity resolution ruleset runs
  Then unified profiles are generated across the source records for the accounts
  # Evidence: Unified profile records for the accounts  Verification: NOT RUN
```


---

# US-070 — Review an account brief and recommended next steps

- Stage: Operations & audit
- Capabilities: CAP-090 — Generate account briefs and interaction summaries with Agentforce Account Management
- Screens: —
- Persona: Account rep
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an account rep, I want to read an account brief with interaction summaries and recommended next steps, so that I am prepared for account meetings and follow-up.

## Scope
Research an account with Agentforce Account Management, create an account brief, summarize recent calls, emails and notes, and recommend next steps.

## Out of scope
Separately named talking points feature is not described on the cited page; account field update suggestions; Slack notifications for account field updates are not available; add-on license availability varies.

## Acceptance criteria

### US-070-AC-01 — Positive — Create an account brief
```gherkin
@US-070-AC-01 @positive @opt-cap-090-01
Scenario: Create an account brief
  Given Agentforce Account Management is available with the required add-on for the user
  And internal data such as opportunities, service cases, contacts and account plans is available
  When the account rep requests an account brief for the account
  Then an account brief is created for the account
  # Evidence: Account brief shown for the account  Verification: NOT RUN
```

### US-070-AC-02 — Positive — Summarize recent interactions
```gherkin
@US-070-AC-02 @positive @opt-cap-090-01
Scenario: Summarize recent interactions
  Given recent calls, emails and notes exist for the account
  When the account rep requests a summary of recent interactions
  Then the summary includes recent calls, emails and notes
  # Evidence: Interaction summary for the account  Verification: NOT RUN
```

### US-070-AC-03 — Positive — Show recommended next steps
```gherkin
@US-070-AC-03 @positive @opt-cap-090-01
Scenario: Show recommended next steps
  Given an account brief exists
  When the account rep views the account brief
  Then recommended next steps are shown
  # Evidence: Next steps shown with the account brief  Verification: NOT RUN
```


---

# US-071 — Track reorder cadence with a calculated insight

- Stage: Operations & audit
- Capabilities: CAP-079 — Define calculated, streaming and real-time insights
- Screens: —
- Persona: Admin
- Route: Build workflow
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an operations administrator, I want to track account reorder cadence as a calculated insight, so that I can see reorder timing across accounts from Data 360 data.

## Scope
Define a calculated insight for reorder cadence on Data 360 data and use the resulting multidimensional metric for analysis.

## Out of scope
Exact reorder cadence metric definition and recompute behavior (named gap); streaming insights in segmentation and activation; real-time insight data graph setup; excess Data 360 credit consumption.

## Acceptance criteria

### US-071-AC-01 — Positive — Define a reorder cadence calculated insight
```gherkin
@US-071-AC-01 @positive @opt-cap-079-01
Scenario: Define a reorder cadence calculated insight
  Given Data 360 data and data model objects exist
  And calculated insight authoring is available
  When the operations administrator defines a calculated insight for reorder cadence using the visual builder or SQL (Structured Query Language)
  Then the calculated insight calculates the reorder cadence metric on the Data 360 data
  # Evidence: Calculated insight definition showing the reorder cadence metric  Verification: NOT RUN
```

### US-071-AC-02 — Positive — Use the calculated insight as a metric
```gherkin
@US-071-AC-02 @positive @opt-cap-079-01
Scenario: Use the calculated insight as a metric
  Given the reorder cadence calculated insight is defined
  When the operations administrator uses the insight for analysis
  Then the multidimensional metric is available for analysis, segmentation and activation
  # Evidence: Calculated insight available in analysis, segmentation and activation  Verification: NOT RUN
```

### US-071-AC-03 — Boundary — Limit streaming insights in segmentation and activation
```gherkin
@US-071-AC-03 @boundary @opt-cap-079-01
Scenario: Limit streaming insights in segmentation and activation
  Given a streaming insight is defined
  When the operations administrator tries to use the streaming insight in segmentation or activation
  Then the streaming insight is not supported in segmentation and activation
  # Evidence: Streaming insight unavailable in segmentation and activation  Verification: NOT RUN
```


---

# US-072 — Review territory exceptions in a Tableau Next dashboard

- Stage: Operations & audit
- Capabilities: CAP-086 — Build Tableau Next analytics on Data 360
- Screens: —
- Persona: Sales manager
- Route: License-gated
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a sales manager, I want to review territory exceptions in a Tableau Next dashboard built on Data 360, so that I can review exceptions across my territory each week.

## Scope
Build Tableau Next workspaces, visualizations and dashboards on Data 360 with Tableau Semantics as the semantic layer, and ask questions with conversational analytics.

## Out of scope
Weekly digest delivery (dropped); license and setup verification; Data 360 credit consumption; preview sandbox release version rules; semantic model authoring beyond the cited page.

## Acceptance criteria

### US-072-AC-01 — Positive — Open a Tableau Next dashboard on Data 360
```gherkin
@US-072-AC-01 @positive @opt-cap-086-01
Scenario: Open a Tableau Next dashboard on Data 360
  Given Tableau Next, Tableau Semantics and Data 360 are licensed and set up
  And semantic models exist
  And the Tableau Next Platform Analyst permission set is assigned
  When the sales manager opens a Tableau Next dashboard built on Data 360
  Then the dashboard shows visualizations from the Data 360 data
  # Evidence: Tableau Next dashboard showing Data 360 visualizations  Verification: NOT RUN
```

### US-072-AC-02 — Positive — Ask a question with conversational analytics
```gherkin
@US-072-AC-02 @positive @opt-cap-086-01
Scenario: Ask a question with conversational analytics
  Given a Tableau Next workspace and Data 360 data are available
  When the sales manager asks a question with conversational analytics
  Then a conversational analytics response is returned
  # Evidence: Conversational analytics response in Tableau Next  Verification: NOT RUN
```

### US-072-AC-03 — Boundary — Deploy Tableau Next assets in dependency order
```gherkin
@US-072-AC-03 @boundary @opt-cap-086-01
Scenario: Deploy Tableau Next assets in dependency order
  Given a DevOps data kit contains semantic models, workspaces, visualizations and dashboards
  When the Data Cloud Architect deploys the data kit
  Then the assets deploy in the order semantic models, workspaces, visualizations and dashboards
  # Evidence: Data kit deployment results showing Tableau Next asset order  Verification: NOT RUN
```

### US-072-AC-04 — Failure — Fail when the publishing sequence is not updated
```gherkin
@US-072-AC-04 @failure @opt-cap-086-01
Scenario: Fail when the publishing sequence is not updated
  Given the publishing sequence for a data kit is not updated
  When the data kit deploys Tableau Next assets
  Then the deployment fails
  # Evidence: Data kit deployment failure state  Verification: NOT RUN
```


---

# US-073 — Flag accounts with a predictive model

- Stage: Operations & audit
- Capabilities: CAP-081 — Create, connect and activate predictive models; CAP-082 — Consume predictions, prescriptions and top predictors
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an operations administrator, I want to see accounts flagged by a Data 360 predictive model for a predicted reorder, so that I can follow up on accounts that may be ready to reorder.

## Scope
Create and activate a predictive model in Data 360 and consume predictions for accounts on demand, in batches or in streams.

## Out of scope
Who owns the reorder prediction threshold and what counts as past due (named gap, DEC-021); model monitoring and accuracy; prediction write-back to Data 360; Data 360 credits consumed by inference.

## Acceptance criteria

### US-073-AC-01 — Positive — Create a predictive model
```gherkin
@US-073-AC-01 @positive @opt-cap-081-01 @opt-cap-082-01
Scenario: Create a predictive model
  Given Data 360 is available
  And training data exists
  And AI Models is available
  When the operations administrator creates a predictive model using clicks or a template for forecasting
  Then the predictive model is created in Data 360
  # Evidence: Predictive model in Data 360  Verification: NOT RUN
```

### US-073-AC-02 — Positive — Activate the predictive model
```gherkin
@US-073-AC-02 @positive @opt-cap-081-01 @opt-cap-082-01
Scenario: Activate the predictive model
  Given a predictive model exists in Data 360
  When the operations administrator activates the model
  Then the model is active for inference
  # Evidence: Activated predictive model state  Verification: NOT RUN
```

### US-073-AC-03 — Positive — Consume predictions for accounts
```gherkin
@US-073-AC-03 @positive @opt-cap-081-01 @opt-cap-082-01
Scenario: Consume predictions for accounts
  Given the predictive model is activated
  And Flow, Apex or REST access is available
  And model permissions are present
  When the operations administrator gets predictions for accounts in a batch or on demand
  Then predictions are returned for the accounts
  # Evidence: Prediction output for the accounts  Verification: NOT RUN
```

### US-073-AC-04 — Boundary — Consume Data 360 credits for inference
```gherkin
@US-073-AC-04 @boundary @opt-cap-081-01 @opt-cap-082-01
Scenario: Consume Data 360 credits for inference
  Given predictions are consumed from an activated model
  When inference runs
  Then inference usage consumes Data 360 credits
  # Evidence: Data 360 usage showing inference credit consumption  Verification: NOT RUN
```


---

# US-074 — Start a flow when Data 360 data meets a condition

- Stage: Operations & audit
- Capabilities: CAP-083 — Trigger flows from Data 360 data changes
- Screens: —
- Persona: Admin
- Route: Build workflow
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an operations administrator, I want to have a Data 360 triggered flow start when an account record meets the start conditions, so that the reorder follow-up can begin when Data 360 data changes.

## Scope
Create a Data Cloud-triggered flow that runs when a new or changed record in a mapped DMO or calculated insight object meets the start conditions.

## Out of scope
Existing records are ignored and the flow does not run on flow activation or data model object (DMO) mapping; non-accelerated external objects cannot trigger; delays from data volume, flow complexity or refresh schedule; prediction threshold and past due definition (DEC-021).

## Acceptance criteria

### US-074-AC-01 — Positive — Trigger the flow on a qualifying record change
```gherkin
@US-074-AC-01 @positive @opt-cap-083-01
Scenario: Trigger the flow on a qualifying record change
  Given a data model object is mapped as part of a data stream
  And a calculated insight object exists
  And the flow has start conditions
  And the user has the required Flow and Data 360 permissions
  When a new or changed record meets the start conditions
  Then the Data Cloud-triggered flow runs
  # Evidence: Flow run record showing the triggered execution  Verification: NOT RUN
```

### US-074-AC-02 — Positive — Trigger from a data stream refresh
```gherkin
@US-074-AC-02 @positive @opt-cap-083-01
Scenario: Trigger from a data stream refresh
  Given a data stream refresh, connector or Ingestion API (application programming interface) load runs
  When the load produces a qualifying record change
  Then the triggered flow runs
  # Evidence: Flow run record after a qualifying load  Verification: NOT RUN
```

### US-074-AC-03 — Boundary — Ignore existing records
```gherkin
@US-074-AC-03 @boundary @opt-cap-083-01
Scenario: Ignore existing records
  Given records exist before flow activation or before the data model object is mapped
  When the flow is activated or the data model object is mapped
  Then the flow does not run for the existing records
  # Evidence: No flow run for existing records after activation or mapping  Verification: NOT RUN
```

### US-074-AC-04 — Negative — Do not trigger from non-accelerated external objects
```gherkin
@US-074-AC-04 @negative @opt-cap-083-01
Scenario: Do not trigger from non-accelerated external objects
  Given a non-accelerated external object is selected as the start object
  When the start conditions are met
  Then the flow does not trigger
  # Evidence: No flow run from the non-accelerated external object  Verification: NOT RUN
```


---

# US-075 — Draft a follow-up note with a prompt template

- Stage: Operations & audit
- Capabilities: CAP-074 — Create and ground prompt templates in Prompt Builder; CAP-061 — Reorder past orders into the cart with the guided shopping agent; CAP-066 — Create custom agent actions with Flow, Apex or prompts
- Screens: —
- Persona: Admin
- Route: Build workflow
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an operations administrator, I want to have a prompt template draft a follow-up note and cart for review, so that I can confirm the follow-up before anything changes.

## Scope
Create a prompt template in Prompt Builder grounded with customer relationship management (CRM) and Data 360 data, use a template-triggered prompt flow to retrieve Data 360 objects, and reference the prompt template from a custom agent action.

## Out of scope
Named gap: the cited pages do not describe an agent drafting a follow-up note and cart for a rep from a predicted reorder, including any cart URL (uniform resource locator) for rep review; the buyer initiated reorder flow; qualification rules, localization and non-simple products; data graph limitations.

## Acceptance criteria

### US-075-AC-01 — Positive — Create a grounded prompt template
```gherkin
@US-075-AC-01 @positive @opt-cap-074-01 @opt-cap-061-01 @opt-cap-066-01
Scenario: Create a grounded prompt template
  Given Prompt Builder is available with a supported add-on
  And the user has Prompt Template Manager or Customize Application permission
  When the operations administrator creates a prompt template grounded with customer relationship management (CRM) merge fields and Data 360 data model objects
  Then the prompt template is created with the grounded inputs
  # Evidence: Prompt template in Prompt Builder showing grounded inputs  Verification: NOT RUN
```

### US-075-AC-02 — Positive — Retrieve Data 360 data with a template-triggered prompt flow
```gherkin
@US-075-AC-02 @positive @opt-cap-074-01 @opt-cap-061-01 @opt-cap-066-01
Scenario: Retrieve Data 360 data with a template-triggered prompt flow
  Given a prompt template has a template-triggered prompt flow
  And flow inputs match the prompt template inputs
  And Data Cloud permission for retrievers is present
  When the prompt template runs
  Then the flow retrieves Data 360 objects and adds prompt instructions
  # Evidence: Prompt template run output showing Data 360 data  Verification: NOT RUN
```

### US-075-AC-03 — Positive — Reference the prompt template from a custom agent action
```gherkin
@US-075-AC-03 @positive @opt-cap-074-01 @opt-cap-061-01 @opt-cap-066-01
Scenario: Reference the prompt template from a custom agent action
  Given the agent is in draft state
  And the prompt template exists
  And the custom agent action uses the prompt template as the reference action
  And at least one output is used
  When the custom agent action runs
  Then the action returns the prompt template response
  # Evidence: Agent action response generated from the prompt template  Verification: NOT RUN
```


---

# US-076 — Confirm before an agent changes a record

- Stage: Operations & audit
- Capabilities: CAP-070 — Require user confirmation before agent actions change records
- Screens: —
- Persona: Account rep
- Route: Configurable
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an account rep, I want to confirm before an agent action changes a record, so that nothing changes without my approval.

## Scope
Enable Require user confirmation on a custom agent action that makes a change to a record so the rep confirms before the change executes.

## Out of scope
Agent actions that do not change a record; approval workflow setup; behavior verification in the target org.

## Acceptance criteria

### US-076-AC-01 — Positive — Prompt for confirmation before a record change
```gherkin
@US-076-AC-01 @positive @opt-cap-070-01
Scenario: Prompt for confirmation before a record change
  Given a custom agent action makes a change to a record
  And Require user confirmation is enabled in the action settings
  When the agent proposes the record change to the account rep
  Then the account rep is asked to confirm before the change executes
  # Evidence: Confirmation prompt in the agent conversation  Verification: NOT RUN
```

### US-076-AC-02 — Positive — Execute the record change after confirmation
```gherkin
@US-076-AC-02 @positive @opt-cap-070-01
Scenario: Execute the record change after confirmation
  Given the account rep is asked to confirm a record change
  When the account rep confirms
  Then the record change executes
  # Evidence: Record changed after confirmation  Verification: NOT RUN
```

### US-076-AC-03 — Positive — Keep the record unchanged until confirmation
```gherkin
@US-076-AC-03 @positive @opt-cap-070-01
Scenario: Keep the record unchanged until confirmation
  Given the action requires user confirmation and the confirmation is pending
  When the account rep has not confirmed
  Then the record change does not execute
  # Evidence: Record unchanged while confirmation is pending  Verification: NOT RUN
```


---

# US-077 — Send and ingest follow-up outcomes for measurement

- Stage: Operations & audit
- Capabilities: CAP-075 — Connect and ingest data into Data 360; CAP-084 — Send Data 360 events to targets with data actions
- Screens: —
- Persona: Admin
- Route: Build integration
- Requirement source: DEC-006
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an operations administrator, I want to have my reorder follow-up outcome recorded and sent for measurement, so that the reorder prediction can be measured from Data 360 data.

## Scope
Ingest follow-up outcome records into Data 360 and use a data action to monitor data model object (DMO) or calculated insight object changes and send events to a Salesforce Platform Event, Marketing Cloud Engagement, Webhook or Amazon Kinesis target.

## Out of scope
Named gap: the end to end write-back of the confirmed rep outcome to Data 360 for measurement is not described in the cited sources; delivery allocation limits; targets created by an integration user are read-only and cannot be edited, disabled or deleted; data action and streaming credit consumption.

## Acceptance criteria

### US-077-AC-01 — Positive — Send an event with a data action
```gherkin
@US-077-AC-01 @positive @opt-cap-075-01 @opt-cap-084-01
Scenario: Send an event with a data action
  Given a data action target exists for a Salesforce Platform Event, Marketing Cloud Engagement, Webhook or Amazon Kinesis target
  And data action conditions are defined
  When a monitored data model object or calculated insight object changes and meets the conditions
  Then a data action sends an event to the target
  # Evidence: Event received at the data action target  Verification: NOT RUN
```

### US-077-AC-02 — Positive — Ingest follow-up outcome records into Data 360
```gherkin
@US-077-AC-02 @positive @opt-cap-075-01 @opt-cap-084-01
Scenario: Ingest follow-up outcome records into Data 360
  Given a data source for follow-up outcomes is configured
  And data streams are mapped to data lake objects and data model objects
  When the data stream ingests the outcome records
  Then the outcome records are ingested into Data 360
  # Evidence: Data lake object records showing follow-up outcomes  Verification: NOT RUN
```

### US-077-AC-03 — Boundary — Read-only data action targets
```gherkin
@US-077-AC-03 @boundary @opt-cap-075-01 @opt-cap-084-01
Scenario: Read-only data action targets
  Given a data action target was created by an integration user
  When the administrator tries to edit, disable or delete the target
  Then the target is read-only and cannot be changed
  # Evidence: Data action target read-only state  Verification: NOT RUN
```

### US-077-AC-04 — Boundary — Consume Data 360 credits for data actions
```gherkin
@US-077-AC-04 @boundary @opt-cap-075-01 @opt-cap-084-01
Scenario: Consume Data 360 credits for data actions
  Given data actions and streaming are used
  When events are sent from Data 360
  Then data actions and streaming usage consume Data 360 credits
  # Evidence: Data 360 usage showing data action credit consumption  Verification: NOT RUN
```


---

# US-078 — Create a Guided Shopping Agent for a B2B store

- Stage: Operations & audit
- Capabilities: CAP-063 — Create a guided shopping agent for a B2B store
- Screens: —
- Persona: Admin
- Route: License-gated
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to create a Guided Shopping Agent for a B2B store from the standard template, so that buyers can use guided shopping in the store messaging channel.

## Scope
Create a B2B guided shopping agent from the Agentforce for Guided Shopping - B2B template with its standard subagents and configure its messaging channel, store URLs and trusted site.

## Out of scope
Agent data masking is disabled for agents; Commerce Product Details subagent does not support custom branding; Commerce Cart Management subagent supports only simple products; qualification rules and localization on Lightning web components are not supported; entitlement verification.

## Acceptance criteria

### US-078-AC-01 — Positive — Create an agent from the B2B template
```gherkin
@US-078-AC-01 @positive @opt-cap-063-01
Scenario: Create an agent from the B2B template
  Given Agentforce Studio is available
  And the Agentforce for Guided Shopping - B2B template is available
  And a user is selected for the agent
  When the administrator creates the Guided Shopping Agent from the template
  Then the agent is created with the template standard subagents
  # Evidence: Agent created from the B2B template with standard subagents  Verification: NOT RUN
```

### US-078-AC-02 — Positive — Configure the messaging channel, store URLs and trusted site
```gherkin
@US-078-AC-02 @positive @opt-cap-063-01
Scenario: Configure the messaging channel, store URLs and trusted site
  Given Messaging Settings is enabled with an Enhanced Chat channel
  And the webstore ID (identifier) and store URL (uniform resource locator) are available
  And the store domain is added as a trusted site
  When the administrator configures the messaging channel, store URLs and trusted site
  Then the Guided Shopping Agent uses the store context in the messaging channel
  # Evidence: Agent channel, store URL (uniform resource locator) and trusted site configuration  Verification: NOT RUN
```


---

# US-079 — Author subagents and control Agent Script transitions

- Stage: Operations & audit
- Capabilities: CAP-064 — Author subagents with instructions and actions; CAP-065 — Control Agent Script flow and subagent transitions
- Screens: —
- Persona: Admin
- Route: Build workflow
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to author subagents and control Agent Script flow and transitions, so that agent conversations follow the configured instructions and subagent flow.

## Scope
Define subagents with a name, description, reasoning instructions, reasoning actions and agent actions, and control Agent Script execution through the start_agent router, subagent reasoning, one-way transitions and before_reasoning or after_reasoning blocks.

## Out of scope
Agent topics renamed subagents beginning April 2026 with no change in functionality; unavailable subagents and actions due to org configuration or licenses; transitions discard the previous subagent prompt and after_reasoning does not run when a subagent transitions away; before_reasoning and after_reasoning are not supported with all subagent model configurations.

## Acceptance criteria

### US-079-AC-01 — Positive — Define a subagent with instructions and actions
```gherkin
@US-079-AC-01 @positive @opt-cap-064-01 @opt-cap-065-01
Scenario: Define a subagent with instructions and actions
  Given an agent exists in Agentforce Studio or Builder
  And the subagent is added or customized
  And reasoning actions and agent actions are configured
  When the administrator defines the subagent name, description, reasoning instructions, reasoning actions and agent actions
  Then the subagent is available
  And its reasoning instructions resolve top to bottom before reasoning
  # Evidence: Subagent definition showing name, instructions and actions  Verification: NOT RUN
```

### US-079-AC-02 — Positive — Run a one-way transition between subagents
```gherkin
@US-079-AC-02 @positive @opt-cap-064-01 @opt-cap-065-01
Scenario: Run a one-way transition between subagents
  Given an Agent Script agent uses the start_agent router and configured subagents
  When the conversation transitions from one subagent to another
  Then the transition is one-way
  And the previous subagent prompt is discarded
  # Evidence: Agent Script session showing a one-way transition  Verification: NOT RUN
```

### US-079-AC-03 — Boundary — Skip after_reasoning when a subagent transitions away
```gherkin
@US-079-AC-03 @boundary @opt-cap-064-01 @opt-cap-065-01
Scenario: Skip after_reasoning when a subagent transitions away
  Given a subagent has an after_reasoning block
  When the subagent transitions to another subagent
  Then after_reasoning does not run
  # Evidence: Agent Script trace showing after_reasoning skipped  Verification: NOT RUN
```

### US-079-AC-04 — Boundary — Unsupported reasoning blocks by model configuration
```gherkin
@US-079-AC-04 @boundary @opt-cap-064-01 @opt-cap-065-01
Scenario: Unsupported reasoning blocks by model configuration
  Given a subagent model configuration does not support before_reasoning or after_reasoning
  When the administrator configures the block
  Then the block is not supported for that configuration
  # Evidence: Agent Script configuration validation  Verification: NOT RUN
```


---

# US-080 — Connect custom agent actions to external services

- Stage: Operations & audit
- Capabilities: CAP-067 — Connect agent actions to external services or MuleSoft APIs
- Screens: —
- Persona: Admin
- Route: Build integration
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to connect a custom agent action to an external service or MuleSoft application programming interface (API), so that agents can call external functionality and return the response as action outputs.

## Scope
Create a custom agent action that calls an external service or MuleSoft API (application programming interface) and expose the response as action inputs and outputs.

## Out of scope
Access depends on permissions, field-level security and sharing of the referenced functionality; external service and MuleSoft API availability and security boundaries require target-org verification.

## Acceptance criteria

### US-080-AC-01 — Positive — Call an external service from a custom agent action
```gherkin
@US-080-AC-01 @positive @opt-cap-067-01
Scenario: Call an external service from a custom agent action
  Given a custom agent action exists
  And an external service is configured
  And the agent is in draft state
  And the user has Manage AI Agents permission
  When the administrator configures the action to call the external service and defines inputs and outputs
  Then the action calls the external service
  And the response is exposed as action outputs
  # Evidence: Agent action response from the external service  Verification: NOT RUN
```

### US-080-AC-02 — Positive — Call a MuleSoft application programming interface (API) from a custom agent action
```gherkin
@US-080-AC-02 @positive @opt-cap-067-01
Scenario: Call a MuleSoft application programming interface (API) from a custom agent action
  Given a custom agent action exists
  And a MuleSoft API is configured
  And the agent is in draft state
  When the administrator configures the action to call the MuleSoft API and defines inputs and outputs
  Then the action calls the MuleSoft API
  And the response is exposed as action outputs
  # Evidence: Agent action response from the MuleSoft API  Verification: NOT RUN
```

### US-080-AC-03 — Permission — Apply permissions and sharing to the custom action
```gherkin
@US-080-AC-03 @permission @opt-cap-067-01
Scenario: Apply permissions and sharing to the custom action
  Given the referenced external service or MuleSoft API (application programming interface) access depends on permissions, field-level security and sharing
  When a user without access to the referenced functionality uses the action
  Then access to the custom action is denied
  # Evidence: Custom action unavailable to a user without access  Verification: NOT RUN
```


---

# US-081 — Enhance agent action responses with custom user interface and citations

- Stage: Operations & audit
- Capabilities: CAP-068 — Enhance agent action responses with custom UI and citations
- Screens: —
- Persona: Admin
- Route: Build workflow
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to extend custom agent action responses with custom user interface (UI), Lightning types, global copy and Apex citations, so that buyers see richer action responses with cited sources.

## Scope
Extend custom agent actions with custom Lightning Web Components, Lightning types, global copy and Apex citations for knowledge articles, PDF data and external URLs.

## Out of scope
application programming interface (API)-based action OpenAPI document and API catalog deployment beyond the cited actions; action availability and security boundaries require org verification; custom user interface (UI) and citation behavior depend on the target org; citations show source URLs (uniform resource locators) when configured even if the domain is not in trusted URLs.

## Acceptance criteria

### US-081-AC-01 — Positive — Extend an action with custom user interface components
```gherkin
@US-081-AC-01 @positive @opt-cap-068-01
Scenario: Extend an action with custom user interface components
  Given a custom agent action exists
  And Apex classes and metadata exist
  And Agentforce Builder is available
  When the administrator extends the action with a custom Lightning Web Component, Lightning type or global copy
  Then the action response shows the custom UI content
  # Evidence: Agent action showing custom Lightning Web Component content  Verification: NOT RUN
```

### US-081-AC-02 — Positive — Cite knowledge articles, Portable Document Format (PDF) data or external uniform resource locators (URLs)
```gherkin
@US-081-AC-02 @positive @opt-cap-068-01
Scenario: Cite knowledge articles, Portable Document Format (PDF) data or external uniform resource locators (URLs)
  Given a custom agent action is configured with Apex citations for knowledge articles, PDF data or external URLs
  When the action returns a response with citations
  Then the response shows citations with source URLs
  # Evidence: Agent response showing citation source URLs  Verification: NOT RUN
```

### US-081-AC-03 — Boundary — Show citation uniform resource locators (URLs) outside trusted URLs
```gherkin
@US-081-AC-03 @boundary @opt-cap-068-01
Scenario: Show citation uniform resource locators (URLs) outside trusted URLs
  Given a citation source URL has a domain that is not in trusted URLs
  When the action returns the citation in an agent response
  Then the source URL is shown in the agent response
  # Evidence: Citation source URL shown for a domain not in trusted URLs  Verification: NOT RUN
```


---

# US-082 — Use standard agent actions

- Stage: Operations & audit
- Capabilities: CAP-069 — Use standard agent actions
- Screens: —
- Persona: Admin
- Route: OOTB
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to use the standard agent action catalog including B2B Commerce actions, so that agents can use standard actions such as Add Order to Cart and Look Up Order Summary for Commerce.

## Scope
Use standard agent actions included with agents, including Agentforce Platform actions and B2B Commerce actions such as Add Order to Cart and Look Up Order Summary for Commerce.

## Out of scope
Some standard actions are beta; some require additional licenses, permissions or per-user add-on subscriptions that are not technically enforced yet but will be; presence in documentation does not prove enablement in the target org; using standard actions consumes Einstein Requests if enabled and used.

## Acceptance criteria

### US-082-AC-01 — Positive — Open the standard action catalog
```gherkin
@US-082-AC-01 @positive @opt-cap-069-01
Scenario: Open the standard action catalog
  Given the user has permission to access Agentforce
  And add-on licenses or permissions for B2B Commerce standard actions are present
  When the administrator opens the standard action catalog in the agent
  Then Add Order to Cart and Look Up Order Summary for Commerce are available as standard actions
  # Evidence: Standard action catalog showing Add Order to Cart and Look Up Order Summary for Commerce  Verification: NOT RUN
```

### US-082-AC-02 — Positive — Use a standard action in the agent
```gherkin
@US-082-AC-02 @positive @opt-cap-069-01
Scenario: Use a standard action in the agent
  Given a standard action is available in the agent
  When the agent uses the standard action and Einstein Requests are enabled and used
  Then the standard action is used
  And Einstein Requests are consumed
  # Evidence: Agent session showing standard action use and Einstein Request consumption  Verification: NOT RUN
```


---

# US-083 — Apply Einstein Trust Layer and Agentforce guardrails

- Stage: Operations & audit
- Capabilities: CAP-071 — Apply Einstein Trust Layer and Agentforce guardrails
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to apply Einstein Trust Layer and Agentforce guardrails to agent conversations, so that agent interactions follow configured trust, safety and access controls.

## Scope
Use Einstein Trust Layer and Agentforce guardrails for zero-data retention, dynamic grounding, prompt defense, toxicity detection, audit and feedback, instruction adherence, trusted URLs and Salesforce access controls.

## Out of scope
Pattern-based and field-based data masking is disabled for agents and for prompt templates invoked through agent actions; unapproved URLs (uniform resource locators) are replaced with URL_Redacted; pattern-based detection cannot guarantee complete accuracy; Trust Layer services and configuration depend on enabled generative AI features and org settings.

## Acceptance criteria

### US-083-AC-01 — Positive — Apply Trust Layer protections to agent requests
```gherkin
@US-083-AC-01 @positive @opt-cap-071-01
Scenario: Apply Trust Layer protections to agent requests
  Given generative artificial intelligence (AI) features are enabled
  And Einstein Trust Layer setup is complete
  And org settings for guardrails and trusted URLs are configured
  And the user has appropriate Agentforce permissions
  When an agent processes a request
  Then zero-data retention, dynamic grounding, prompt defense, toxicity detection, audit and feedback, instruction adherence, trusted URLs and Salesforce access controls apply
  # Evidence: Einstein Trust Layer audit record for the agent request  Verification: NOT RUN
```

### US-083-AC-02 — Boundary — Keep data masking disabled for agents
```gherkin
@US-083-AC-02 @boundary @opt-cap-071-01
Scenario: Keep data masking disabled for agents
  Given an agent handles a request that pattern-based or field-based masking would otherwise match
  When the agent sends the prompt to the language model
  Then pattern-based and field-based data masking is disabled for the agent
  And the data is not masked by those methods
  # Evidence: Agent request not masked by pattern-based or field-based masking  Verification: NOT RUN
```

### US-083-AC-03 — Boundary — Keep data masking disabled for prompt templates in agent actions
```gherkin
@US-083-AC-03 @boundary @opt-cap-071-01
Scenario: Keep data masking disabled for prompt templates in agent actions
  Given a prompt template is invoked through an agent action
  When the prompt template sends a prompt
  Then pattern-based and field-based data masking is disabled for the prompt template
  # Evidence: Prompt template invocation without pattern-based or field-based masking  Verification: NOT RUN
```

### US-083-AC-04 — Boundary — Replace unapproved uniform resource locators (URLs) with URL_Redacted
```gherkin
@US-083-AC-04 @boundary @opt-cap-071-01
Scenario: Replace unapproved uniform resource locators (URLs) with URL_Redacted
  Given an agent response includes a URL that is not in trusted URLs
  When the response is returned
  Then the URL is replaced with URL_Redacted
  # Evidence: Agent response showing URL_Redacted  Verification: NOT RUN
```


---

# US-084 — Test agents and prompt templates in Agentforce Testing Center

- Stage: Operations & audit
- Capabilities: CAP-072 — Test agents and prompt templates in Agentforce Testing Center
- Screens: —
- Persona: Admin
- Route: License-gated
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to run batch tests of agents and prompt templates in Agentforce Testing Center, so that I can check response accuracy, recognition and quality before release.

## Scope
Run batch tests of agents and prompt templates for response accuracy, subagent and action recognition, knowledge retrieval and quality metrics such as completeness, coherence, conciseness, latency and instruction adherence.

## Out of scope
Testing agents can modify customer relationship management (CRM) data, so Testing Center should be used only in a sandbox environment; availability depends on edition and add-on licenses; reported tools and metrics depend on enabled features and permissions in the target org.

## Acceptance criteria

### US-084-AC-01 — Positive — Run a batch test of an agent
```gherkin
@US-084-AC-01 @positive @opt-cap-072-01
Scenario: Run a batch test of an agent
  Given Testing Center access is available in Agentforce Studio or Setup
  And test scenarios are generated or uploaded
  When the administrator runs a batch test of the agent
  Then the test results show response accuracy, subagent and action recognition and knowledge retrieval
  # Evidence: Testing Center batch test results  Verification: NOT RUN
```

### US-084-AC-02 — Positive — Review quality metrics
```gherkin
@US-084-AC-02 @positive @opt-cap-072-01
Scenario: Review quality metrics
  Given a batch test has run
  When the administrator opens the test results
  Then quality metrics include completeness, coherence, conciseness, latency and instruction adherence
  # Evidence: Quality metrics shown in Testing Center results  Verification: NOT RUN
```


---

# US-085 — Monitor agent performance with Agentforce Observability

- Stage: Operations & audit
- Capabilities: CAP-073 — Monitor agent performance with Agentforce Observability
- Screens: —
- Persona: Admin
- Route: License-gated
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to monitor agent performance with Agentforce Observability, so that I can review agent sessions, analytics and health alerts after release.

## Scope
Use Agent Analytics, session tracing, intent clustering and tagging, session and intent views and Agent Health alerts to monitor agent performance.

## Out of scope
Availability depends on edition and add-on licenses; Session Tracing must be enabled before other observability tools have data; reported tools and metrics depend on enabled features and permissions in the target org; observability uses the Analytics Foundation data model.

## Acceptance criteria

### US-085-AC-01 — Positive — Enable Session Tracing and review agent sessions
```gherkin
@US-085-AC-01 @positive @opt-cap-073-01
Scenario: Enable Session Tracing and review agent sessions
  Given Agentforce Observability is available
  And Session Tracing is enabled from Setup
  When the administrator opens the session and intent views
  Then the views show agent session data
  # Evidence: Observability session and intent views  Verification: NOT RUN
```

### US-085-AC-02 — Positive — Review Agent Analytics and Agent Health
```gherkin
@US-085-AC-02 @positive @opt-cap-073-01
Scenario: Review Agent Analytics and Agent Health
  Given Session Tracing is enabled and observability data exists
  When the administrator opens Agent Analytics, intent clustering and tagging and Agent Health alerts
  Then agent performance analytics, intent clusters and tags and health alerts are shown
  # Evidence: Agent Analytics dashboard and Agent Health alerts  Verification: NOT RUN
```

### US-085-AC-03 — Boundary — Require Session Tracing before other tools have data
```gherkin
@US-085-AC-03 @boundary @opt-cap-073-01
Scenario: Require Session Tracing before other tools have data
  Given Session Tracing is not enabled
  When the administrator opens other observability tools
  Then those observability tools do not have data
  # Evidence: Observability tools without data before Session Tracing is enabled  Verification: NOT RUN
```


---

# US-086 — Query Data 360 with APIs and SDKs

- Stage: Operations & audit
- Capabilities: CAP-076 — Integrate and query Data 360 with APIs and SDKs
- Screens: —
- Persona: Admin
- Route: Build integration
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an operations administrator, I want to integrate and query Data 360 with application programming interfaces (APIs) and software development kits (SDKs), so that I can access profiles, calculated insights, identity resolution rulesets, data source records and metadata.

## Scope
Use the Data 360 API (application programming interface), Connect API and SDKs (software development kits) to integrate data, run queries and access profiles, calculated insights, identity resolution rulesets, data source records and metadata.

## Out of scope
Data 360 API is tenant specific and Connect API is part of the Salesforce Platform; API access, authentication and limits must be verified in the target org; Data 360 availability remains unverified; Connect API uses Apex classes for a subset of operations.

## Acceptance criteria

### US-086-AC-01 — Positive — Run a Data 360 application programming interface (API) query
```gherkin
@US-086-AC-01 @positive @opt-cap-076-01
Scenario: Run a Data 360 application programming interface (API) query
  Given a Data 360 tenant exists
  And API access is available
  When the operations administrator runs a query with the Data 360 API
  Then the query returns Data 360 results
  # Evidence: Data 360 API query response  Verification: NOT RUN
```

### US-086-AC-02 — Positive — Access profiles, insights, rulesets and metadata
```gherkin
@US-086-AC-02 @positive @opt-cap-076-01
Scenario: Access profiles, insights, rulesets and metadata
  Given Data 360 profiles, calculated insights, identity resolution rulesets and data source records exist
  And application programming interface (API) or software development kit (SDK) access is available
  When the operations administrator requests them through the Data 360 API or SDKs
  Then the API or SDK returns the requested profiles, calculated insights, rulesets, records or metadata
  # Evidence: API or SDK response for Data 360 objects  Verification: NOT RUN
```

### US-086-AC-03 — Positive — Use Connect API with Apex classes
```gherkin
@US-086-AC-03 @positive @opt-cap-076-01
Scenario: Use Connect API with Apex classes
  Given Connect API (application programming interface) access is available
  And Apex classes exist for a supported subset of operations
  When the operations administrator calls the Connect API for a supported operation
  Then the operation returns the Data 360 result
  # Evidence: Connect API response from Apex  Verification: NOT RUN
```


---

# US-087 — Create and activate Data 360 segments

- Stage: Operations & audit
- Capabilities: CAP-080 — Create and activate Data 360 segments
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an operations administrator, I want to create and activate Data 360 segments on data model objects, so that audiences can be published to activation targets.

## Scope
Create standard, real-time, waterfall and dynamic segments on data model objects and publish them to activation targets on a schedule or on demand.

## Out of scope
Composite keys require manual queries because Segment Canvas joins on a single field; real-time segments cannot use exclusion criteria or nested batch segments and do not support segment counts or manual publish; segmentation consumes Data 360 credits.

## Acceptance criteria

### US-087-AC-01 — Positive — Create and publish a standard segment
```gherkin
@US-087-AC-01 @positive @opt-cap-080-01
Scenario: Create and publish a standard segment
  Given data model objects exist
  And an activation target exists
  And permissions to create and publish segments are present
  When the operations administrator creates a standard segment on a data model object and publishes it
  Then the segment is published to the activation target on a schedule or on demand
  # Evidence: Segment published to the activation target  Verification: NOT RUN
```

### US-087-AC-02 — Positive — Create a waterfall or dynamic segment
```gherkin
@US-087-AC-02 @positive @opt-cap-080-01
Scenario: Create a waterfall or dynamic segment
  Given data model objects exist
  When the operations administrator creates a waterfall or dynamic segment
  Then the segment is created on the data model objects
  # Evidence: Waterfall or dynamic segment definition  Verification: NOT RUN
```

### US-087-AC-03 — Boundary — Limit real-time segment capabilities
```gherkin
@US-087-AC-03 @boundary @opt-cap-080-01
Scenario: Limit real-time segment capabilities
  Given a real-time segment is created
  When the operations administrator configures the segment
  Then exclusion criteria and nested batch segments cannot be used
  And segment counts and manual publish are not supported
  # Evidence: Real-time segment configuration limits  Verification: NOT RUN
```

### US-087-AC-04 — Boundary — Require manual queries for composite keys
```gherkin
@US-087-AC-04 @boundary @opt-cap-080-01
Scenario: Require manual queries for composite keys
  Given a segment uses data model objects with composite keys
  When the operations administrator builds the segment in Segment Canvas
  Then manual queries are required because Segment Canvas joins on a single field
  # Evidence: Segment Canvas manual query requirement  Verification: NOT RUN
```


---

# US-088 — Deploy Data 360 metadata with data kits

- Stage: Operations & audit
- Capabilities: CAP-085 — Package and deploy Data 360 metadata with data kits
- Screens: —
- Persona: Admin
- Route: Configurable
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an operations administrator, I want to package and deploy Data 360 metadata with data kits, so that data streams, batch data transforms, calculated insights and data graphs reach the target org.

## Scope
Package Data 360 metadata such as data streams, batch data transforms, calculated insights and data graphs in standard or DevOps data kits and deploy them to a target org data space.

## Out of scope
Deployment follows the publisher-defined order and stops on failure; source and target project, database, dataset, schema and table names must match or deployment fails; standard data kits deploy to any data space while DevOps data kits deploy only to the same data space; deployment must be verified in the target org.

## Acceptance criteria

### US-088-AC-01 — Positive — Deploy data kit components in publisher order
```gherkin
@US-088-AC-01 @positive @opt-cap-085-01
Scenario: Deploy data kit components in publisher order
  Given a managed package with a data kit is installed
  And the Data Cloud Architect permission set is assigned
  And the deployment sequence is defined in the publisher org
  When the operations administrator deploys the data kit components
  Then data streams, batch data transforms, calculated insights and data graphs deploy in the publisher-defined order
  # Evidence: Data kit deployment results showing component order  Verification: NOT RUN
```

### US-088-AC-02 — Failure — Stop deployment on failure
```gherkin
@US-088-AC-02 @failure @opt-cap-085-01
Scenario: Stop deployment on failure
  Given a data kit component deployment encounters a failure
  When the deployment reaches the failed component
  Then the deployment stops
  # Evidence: Data kit deployment halted at the failed component  Verification: NOT RUN
```

### US-088-AC-03 — Failure — Fail when project, database, dataset, schema or table names do not match
```gherkin
@US-088-AC-03 @failure @opt-cap-085-01
Scenario: Fail when project, database, dataset, schema or table names do not match
  Given the source and target project, database, dataset, schema or table names do not match
  When the operations administrator deploys the data kit
  Then deployment fails
  # Evidence: Data kit deployment failure state  Verification: NOT RUN
```

### US-088-AC-04 — Boundary — Respect data kit data space scope
```gherkin
@US-088-AC-04 @boundary @opt-cap-085-01
Scenario: Respect data kit data space scope
  Given a standard data kit or a DevOps data kit is available
  When the operations administrator deploys it to a target data space
  Then a standard data kit deploys to any data space
  And a DevOps data kit deploys only to the same data space
  # Evidence: Data kit deployment target data space  Verification: NOT RUN
```


---

# US-089 — Track Data 360 credit consumption

- Stage: Operations & audit
- Capabilities: CAP-087 — Track Data 360 credit consumption
- Screens: —
- Persona: Admin
- Route: License-gated
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As an operations administrator, I want to track Data 360 credit consumption in Digital Wallet, so that I can see how usage maps to Data Services credits or Flex Credits.

## Scope
Monitor Data 360 usage in Digital Wallet and map consumed usage types to Data Services credits or Flex Credits based on the org license and contract.

## Out of scope
Billing depends on the org license and contract; credits before and after February 24, 2026 use different models; Flex Credit multipliers and volume tiers are not verified; Data 360 Profiles licenses unmeter some usage types; actual rates must be confirmed in the contract.

## Acceptance criteria

### US-089-AC-01 — Positive — Review Data 360 usage in Digital Wallet
```gherkin
@US-089-AC-01 @positive @opt-cap-087-01
Scenario: Review Data 360 usage in Digital Wallet
  Given the org has a Data 360 license and contract
  And Digital Wallet access is available
  When the operations administrator opens the Data 360 consumption card in Digital Wallet
  Then Data 360 usage types are shown in Digital Wallet
  # Evidence: Digital Wallet Data 360 consumption card  Verification: NOT RUN
```

### US-089-AC-02 — Positive — Map usage to Data Services credits or Flex Credits
```gherkin
@US-089-AC-02 @positive @opt-cap-087-01
Scenario: Map usage to Data Services credits or Flex Credits
  Given the org has a Data 360 license and contract
  When the operations administrator reviews consumed usage types
  Then usage types map to Data Services credits or Flex Credits based on the license and contract
  # Evidence: Consumption card showing Data Services credits or Flex Credits mapping  Verification: NOT RUN
```

### US-089-AC-04 — Boundary — Leave some usage types unmetered with Profiles licenses
```gherkin
@US-089-AC-04 @boundary @opt-cap-087-01
Scenario: Leave some usage types unmetered with Profiles licenses
  Given the org has Data 360 Profiles licenses
  When the operations administrator reviews usage
  Then some usage types are unmetered
  # Evidence: Consumption card showing unmetered usage types  Verification: NOT RUN
```


---

# US-090 — Suggest and apply account field updates

- Stage: Operations & audit
- Capabilities: CAP-091 — Suggest and apply account field updates with Agentforce Account Management
- Screens: —
- Persona: Admin
- Route: License-gated
- Requirement source: DEC-004
- Applicability: Fictional example
- Evidence status: Documented · Verification: NOT RUN
- Status: DRAFT

## User story
As a commerce administrator, I want to let Agentforce Account Management suggest and apply account field updates, so that account text fields stay current from recent notes, calls and emails.

## Scope
Keep account text fields current from recent notes, calls and emails with automatic updates or suggestions that a user can accept, decline or edit in the Account Intelligence view.

## Out of scope
Notifications for account field updates are not available in Slack; admin setup is required for each field to update automatically or require review; behavior and permissions must be verified in the target org.

## Acceptance criteria

### US-090-AC-01 — Positive — Update an account field automatically
```gherkin
@US-090-AC-01 @positive @opt-cap-091-01
Scenario: Update an account field automatically
  Given the Agentforce Account Management add-on is available
  And the administrator set an account text field to update automatically
  When recent notes, calls or emails change the account text field value
  Then the account text field is updated automatically in the Account Intelligence view
  # Evidence: Account text field updated in the Account Intelligence view  Verification: NOT RUN
```

### US-090-AC-02 — Positive — Review a suggested field update
```gherkin
@US-090-AC-02 @positive @opt-cap-091-01
Scenario: Review a suggested field update
  Given the administrator set an account text field to require review
  When a field update is suggested from recent notes, calls or emails
  Then the user can accept, decline or edit the suggestion in the Account Intelligence view
  # Evidence: Field update suggestion in the Account Intelligence view  Verification: NOT RUN
```

### US-090-AC-03 — Positive — Apply an edited suggestion
```gherkin
@US-090-AC-03 @positive @opt-cap-091-01
Scenario: Apply an edited suggestion
  Given a field update suggestion is shown
  When the user accepts or edits the suggestion
  Then the account text field shows the accepted or edited value
  # Evidence: Account text field value after accepting or editing a suggestion  Verification: NOT RUN
```

### US-090-AC-04 — Boundary — No Slack notification for account field updates
```gherkin
@US-090-AC-04 @boundary @opt-cap-091-01
Scenario: No Slack notification for account field updates
  Given account field updates occur
  When the user checks for notifications
  Then notifications for account field updates are not available in Slack
  # Evidence: No account field update notification in Slack  Verification: NOT RUN
```


---

## Sources

- SRC-001 — Purchase Quantity Rules for a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_products_qr_intro.htm&language=en_US&type=5 (last checked 2026-12-26)
- SRC-002 — B2B Commerce Developer Guide — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-dev-guide.html (last checked 2026-12-26)
- SRC-003 — Standard B2B Checkout — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-how-standard-works.html (last checked 2026-12-26)
- SRC-004 — LWR Store Components — https://help.salesforce.com/s/articleView?id=sf.comm_components.htm&language=en_US&type=5 (last checked 2026-12-26)
- SRC-005 — Checkout Flow Setup — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-setup-checkout-flow.html (last checked 2026-12-26)
- SRC-006 — Salesforce B2B Commerce Overview — https://help.salesforce.com/s/articleView?id=commerce.comm_intro.htm&language=en_US&type=5 (last checked 2026-10-23)
- SRC-007 — Get Started with Salesforce Commerce — https://help.salesforce.com/s/articleView?id=commerce.comm_get_started.htm&language=en_US&type=5 (last checked 2026-10-23)
- SRC-008 — Commerce Resources — https://help.salesforce.com/s/articleView?id=commerce.comm_resources.htm&language=en_US&type=5 (last checked 2026-10-23)
- SRC-009 — B2B Commerce Developer Guide Overview — https://developer.salesforce.com/docs/commerce/salesforce-commerce/overview (last checked 2026-10-23)
- SRC-010 — Salesforce B2B Commerce Data Model — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-dev-data-model.html (last checked 2026-10-23)
- SRC-011 — Salesforce Pricing Data Model — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-pricing.html (last checked 2026-10-23)
- SRC-012 — Salesforce Product and Category APIs — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-product-category-apis.html (last checked 2026-10-23)
- SRC-013 — Salesforce Cart and Checkout APIs — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-cart-checkout.html (last checked 2026-10-23)
- SRC-014 — B2B and D2C Commerce Cart Data Model — https://developer.salesforce.com/docs/platform/data-models/guide/b2b-commerce-d2c-commerce-cart.html (last checked 2026-10-23)
- SRC-015 — B2B and D2C Commerce Inventory Data Model — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-inventory.html (last checked 2026-11-01)
- SRC-016 — Salesforce B2B Commerce Headless API Resources — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-storefront-apis-parent.html (last checked 2026-10-23)
- SRC-017 — Commerce Search Settings API — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-search-settings-apis.html (last checked 2026-11-01)
- SRC-018 — Commerce Wishlist APIs — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-wishlists-apis.html (last checked 2026-11-01)
- SRC-019 — Commerce Payment Component Options — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-payment-component-options.html (last checked 2026-11-01)
- SRC-020 — Checkout Implementation Overview — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-implement-overview.html (last checked 2026-11-01)
- SRC-021 — Checkout Calculators — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-calculators.html (last checked 2026-10-23)
- SRC-022 — Checkout Processing Status — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-poll-status.html (last checked 2026-10-23)
- SRC-023 — Payment Processing — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-process-payment.html (last checked 2026-10-23)
- SRC-024 — Place Order API — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-place-order.html (last checked 2026-10-23)
- SRC-025 — Guest Checkout for Headless Stores — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-set-up-guest-checkout-headless.html (last checked 2026-10-23)
- SRC-026 — B2B Commerce Entitlement Policies — https://help.salesforce.com/s/articleView?id=commerce.comm_entitlement_policies_intro.htm&language=en_US&type=5 (last checked 2026-10-23)
- SRC-027 — Buyer Groups, Entitlement Policies and Price Books — https://help.salesforce.com/s/articleView?id=commerce.comm_buyergroup_entitlements_pricebooks.htm&language=en_US&type=5 (last checked 2026-10-23)
- SRC-028 — Market Setup Considerations — https://help.salesforce.com/s/articleView?id=commerce.comm_market_considerations.htm&language=en_US&type=5 (last checked 2026-10-23)
- SRC-029 — Guided Promotion Creation — https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_template.htm&language=en_US&type=5 (last checked 2026-10-23)
- SRC-030 — B2B Commerce Self-Registration — https://help.salesforce.com/s/articleView?id=sf.comm_self_registration.htm&language=en_US&type=5 (last checked 2026-11-01)
- SRC-031 — Guest Browsing Configuration — https://help.salesforce.com/s/articleView?id=comm_config_guest_browsing.htm&language=en_US&type=5 (last checked 2026-11-01)
- SRC-032 — Permission Sets for Buyers, Buyer Managers, and Account Switchers for B2B Stores — https://help.salesforce.com/s/articleView?id=sf.commerce_buyer_and_buyer_mgr_perm_sets.htm&language=en_US&type=5 (last checked 2026-12-28)
- SRC-033 — Product Workspace in B2B Commerce — https://help.salesforce.com/s/articleView?id=b2b_comm_lex_product_workspace.htm&language=en_US&type=5 (last checked 2026-11-01)
- SRC-034 — Salesforce Order Management Developer Guide — https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-developer-guide-intro.html (last checked 2026-10-23)
- SRC-035 — Salesforce Order Management Flows Catalog — https://help.salesforce.com/s/articleView?id=sf.om_flows.htm&language=en_US&type=5 (last checked 2026-10-23)
- SRC-036 — Salesforce Order Management Objects — https://help.salesforce.com/s/articleView?id=sf.om_objects_used_by_order_management.htm&language=en_US&type=5 (last checked 2026-10-23)
- SRC-037 — Cancel Item Flow — https://help.salesforce.com/s/articleView?id=sf.om_cancel_order_items.htm&language=en_US&type=5 (last checked 2026-10-23)
- SRC-038 — Salesforce Order Management Invoices and Credit Memos — https://trailhead.salesforce.com/content/learn/modules/om-salesforce-order-management/om-streamline-order-fulfillment-payment (last checked 2026-10-23)
- SRC-039 — Salesforce Partner Onboarding — https://trailhead.salesforce.com/content/learn/modules/partner-relationship-management/automate-onboarding (last checked 2026-10-23)
- SRC-040 — B2B Commerce Storefront Experience: Product Details — https://trailhead.salesforce.com/content/learn/modules/salesforce-b2b-commerce-storefront-experience/add-product-details (last checked 2026-10-23)
- SRC-041 — Salesforce B2B Buying Experience and Commerce Features — https://trailhead.salesforce.com/content/learn/modules/b2b2c-commerce-basics/b2b2c-store (last checked 2026-10-23)
- SRC-042 — Salesforce Agentforce Custom Action Developer Guide — https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-actions.html (last checked 2026-12-29)
- SRC-043 — Agentforce Standard Action Reference — https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-044 — Agent Guided Shopping Implementation — https://help.salesforce.com/s/articleView?id=commerce.comm_agent_guided_shopping_implement.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-045 — Salesforce Data 360 Development Overview — https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-dev-overview.html (last checked 2026-12-29)
- SRC-046 — Headless 360 MCP Server — https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html (last checked 2026-12-29)
- SRC-047 — Salesforce B2B Commerce Partner Pocket Guide — https://cloud.mail.salesforce.com/b2bcommercepocketguide (last checked 2026-10-23)
- SRC-048 — PurchaseQuantityRule Standard Object Reference — https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-purchasequantityrule.html (last checked 2026-10-23)
- SRC-049 — Trailhead Apps — Commerce B2B Headless — https://github.com/trailheadapps/commerce-b2b-headless (last checked 2026-10-23)
- SRC-050 — Salesforce SF Skills — Commerce React Storefront — https://github.com/forcedotcom/sf-skills/tree/main/skills/commerce-react-storefront-create (last checked 2026-10-23)
- SRC-051 — Salesforce Agents Repository — https://github.com/forcedotcom/agents (last checked 2026-12-29)
- SRC-052 — Cucumber Gherkin Repository — https://github.com/cucumber/gherkin (last checked 2026-10-23)
- SRC-053 — bpmn-js Repository — https://github.com/bpmn-io/bpmn-js (last checked 2026-10-23)
- SRC-054 — OWASP Application Security Verification Standard — https://github.com/OWASP/ASVS (last checked 2026-10-23)
- SRC-055 — Cucumber Gherkin Reference — https://cucumber.io/docs/gherkin/reference/ (last checked 2026-10-23)
- SRC-056 — OWASP Authorization Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html (last checked 2026-10-23)
- SRC-057 — OWASP Access Control Guidance — https://devguide.owasp.org/en/04-design/02-web-app-checklist/07-access-controls/ (last checked 2026-10-23)
- SRC-058 — FDA Unique Device Identification (UDI) Basics — https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/udi-basics (last checked 2026-10-23)
- SRC-059 — FDA Medical Device Reporting and Complaint Handling — https://www.fda.gov/medical-devices/postmarket-requirements-devices/mandatory-reporting-requirements-manufacturers-importers-and-device-user-facilities (last checked 2026-10-23)
- SRC-060 — IIBA Business Analysis Core Concept Model — https://www.iiba.org/knowledgehub/business-analysis-core-concept-model/ (last checked 2026-10-23)
- SRC-061 — Scrum.org Product Owner Accountabilities — https://www.scrum.org/resources/what-product-owner (last checked 2026-10-23)
- SRC-062 — APQC Order-to-Cash Process — https://www.apqc.org/What-Is-Order-to-Cash (last checked 2026-10-23)
- SRC-063 — ASCM SCOR Digital Standard — https://www.ascm.org/corporate-solutions/standards-tools/scor-ds/ (last checked 2026-10-23)
- SRC-064 — OMG BPMN 2.0.2 Specification — https://www.omg.org/spec/BPMN/2.0.2/ (last checked 2026-10-23)
- SRC-065 — Baymard B2B Ecommerce UX Research — https://baymard.com/industries/b2b-ecommerce-ux (last checked 2026-10-23)
- SRC-066 — B2B Commerce on Lightning Quickstart (Salesforce official GitHub) — https://github.com/forcedotcom/b2b-commerce-on-lightning-quickstart (last checked 2026-12-27)
- SRC-067 — Salesforce Skills and Plugins Library (sf-skills) — https://github.com/forcedotcom/sf-skills (last checked 2026-12-29)
- SRC-068 — Commerce on Lightning Components — https://github.com/forcedotcom/commerce-on-lightning-components (last checked 2026-12-27)
- SRC-069 — Commerce on Lightning CLI Setup Plugin — https://github.com/forcedotcom/commerce-on-lightning (last checked 2026-12-27)
- SRC-070 — B2B Commerce Open Source Components — https://github.com/forcedotcom/b2b-commerce-open-source-components (last checked 2026-12-27)
- SRC-071 — Commerce Extensibility Framework Samples — https://github.com/forcedotcom/commerce-extensibility (last checked 2026-12-27)
- SRC-072 — Payments on Lightning Components — https://github.com/forcedotcom/payments-on-lightning-components (last checked 2026-12-27)
- SRC-073 — Salesforce Hosted MCP Servers Repository — https://github.com/forcedotcom/mcp-hosted (last checked 2026-12-27)
- SRC-074 — Commerce Object Model Guide (DataModel) — https://aispanda.github.io/B2B-Commerce/DataModel/ (last checked 2026-12-27)
- SRC-075 — Add a B2B Store to an Existing Experience Cloud Site — https://help.salesforce.com/s/articleView?id=commerce.comm_create_store_on_site.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-076 — Use Experience Builder to Design a Commerce Store — https://help.salesforce.com/s/articleView?id=commerce.comm_experience_builder.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-077 — Advanced Cart Management — https://help.salesforce.com/s/articleView?id=commerce.comm_customize_multicart.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-078 — Design the Cart Page in a B2B Commerce Store — https://help.salesforce.com/s/articleView?id=commerce.comm_cart_customize.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-079 — Website Design for the Checkout Page in a B2B Commerce Store — https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_customize.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-080 — Set Up Quotes in B2B Stores — https://help.salesforce.com/s/articleView?id=commerce.comm_setup_request_for_quote.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-081 — Order Templates in a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_b2b_ordertemplates.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-082 — Customize the Split Shipping Page in a B2B Commerce Store — https://help.salesforce.com/s/articleView?id=commerce.customize_split_shipping_for_commerce_stores.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-083 — Page Properties and Types in Experience Builder — https://help.salesforce.com/s/articleView?language=en_US&id=experience.community_builder_page_prop.htm&type=5 (last checked 2026-12-27)
- SRC-084 — Manage Guest Access to a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_config_guest_browsing.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-085 — Manage Access to a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_access.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-086 — Configure a Business Account as a Buyer for a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_accounts.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-087 — Add Accounts to a Buyer Group for a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_add_buyer_accounts_to_buyer_group.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-088 — Associate a Buyer Group with a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_groups.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-089 — Add Billing and Shipping Addresses for Buyer Accounts for a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_account_addresses.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-090 — Grant Buyers Access to External Accounts for a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_buy_on_behalf.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-091 — Request for Quote — https://help.salesforce.com/s/articleView?id=commerce.comm_request_for_quote.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-092 — Manage Quotes in a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_manage_quotes.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-093 — Set Up Tiered Pricing for a B2B Commerce Store — https://help.salesforce.com/s/articleView?id=commerce.comm_pas.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-094 — Contract-Based Pricing for B2B Stores — https://help.salesforce.com/s/articleView?id=commerce.comm_contract_based_pricing.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-095 — Set Up Salesforce Native Shipping for B2B Checkout — https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_native_shipping.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-096 — Add a Tax Calculation Service for Custom Checkout — https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_tax.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-097 — Manage Shipping Zones and Rates for a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_manage_shipping.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-098 — Manage Pending and Failed Orders in B2B Commerce — https://help.salesforce.com/s/articleView?id=commerce.comm_managependingandfailedorders.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-099 — Resolving Asynchronous Order Failures in B2B Stores — https://help.salesforce.com/s/articleView?id=commerce.comm_async_processing_overview.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-100 — Subscription Management in B2B Stores — https://help.salesforce.com/s/articleView?id=commerce.comm_arcsubscriptions.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-101 — Set Up Salesforce Payments for B2B Checkout — https://help.salesforce.com/s/articleView?id=commerce.payments_add_merch_acct.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-102 — Add a Third-Party Payments Service for B2B Checkout — https://help.salesforce.com/s/articleView?id=commerce.comm_payment_service_thirdparty.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-103 — Product Bundles and Sets for B2B Stores — https://help.salesforce.com/s/articleView?id=commerce.comm_product_sets_intro.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-104 — Configurable Products and Bundles for B2B Stores — https://help.salesforce.com/s/articleView?id=commerce.comm_product_configurator.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-105 — Asset Object Reference — https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm (last checked 2026-12-27)
- SRC-106 — Asset Warranty Object Reference — https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetwarranty.htm (last checked 2026-12-27)
- SRC-107 — Case Object Reference — https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm (last checked 2026-12-27)
- SRC-108 — Entitlement Object Reference — https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitlement.htm (last checked 2026-12-27)
- SRC-109 — Associated Objects List (Entitlement History and related objects) — https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html (last checked 2026-12-27)
- SRC-110 — Product Warranty Term Object Reference — https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productwarrantyterm.htm (last checked 2026-12-27)
- SRC-111 — Warranty Term Object Reference — https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_warrantyterm.htm (last checked 2026-12-27)
- SRC-112 — Set Up and Manage Entitlements and Milestones — https://help.salesforce.com/s/articleView?id=service.entitlements_parent_admin.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-113 — Workflow for Warranty Lifecycle Management — https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_workflow.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-114 — Create a Warranty Term — https://help.salesforce.com/s/articleView?id=ind.mfg_service_manage_product_warranties.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-115 — Manage the Asset Service Lifecycle in Manufacturing Cloud — https://help.salesforce.com/s/articleView?language=en_US&id=ind.mfg_asset_console_parent.htm&type=5 (last checked 2026-12-27)
- SRC-116 — Salesforce Commerce Tax APIs — https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-tax-apis.html (last checked 2026-12-27)
- SRC-117 — Return and Cancel Fee Processes — https://help.salesforce.com/s/articleView?id=commerce.om_return_fee_process.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-118 — Implement Salesforce Order Management: A Step-by-Step Guide — https://trailhead.salesforce.com/content/learn/modules/scom-order-management/scom-som-get-started (last checked 2026-12-27)
- SRC-119 — Shipment Object Reference — https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html (last checked 2026-12-27)
- SRC-120 — ShipmentItem Object Reference — https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipmentitem.html (last checked 2026-12-27)
- SRC-121 — Create Invoice from Fulfillment Order Action — https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_ref_elements_om_actions_create_invoice_from_fo.htm&type=5 (last checked 2026-12-27)
- SRC-122 — Invoice Fields — https://help.salesforce.com/s/articleView?id=commerce.om_invoice_fields.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-123 — Invoice Line Fields — https://help.salesforce.com/s/articleView?id=commerce.om_invoice_line_fields.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-124 — Credit Memo Fields — https://help.salesforce.com/s/articleView?id=commerce.om_credit_memo_fields.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-125 — View a Credit Memo — https://help.salesforce.com/s/articleView?id=commerce.om_view_a_credit_memo.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-126 — Managed and Unmanaged RMA Return Orders — https://help.salesforce.com/s/articleView?id=commerce.om_managed_unmanaged_return_orders.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-127 — Close a Managed RMA Return Order — https://help.salesforce.com/s/articleView?id=commerce.om_close_a_managed_rma_return_order.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-128 — Process an Exchange (Simple) — https://help.salesforce.com/s/articleView?id=commerce.om_exchange_order_items.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-129 — Exchanges with RMA Returns Overview — https://help.salesforce.com/s/articleView?id=commerce.om_exchanges_rma_overview.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-130 — Reship an Order Item — https://help.salesforce.com/s/articleView?id=commerce.om_reship_order_items.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-131 — Discount an Order Item — https://help.salesforce.com/s/articleView?id=commerce.om_discount_order_items.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-132 — Order on Behalf Of Overview — https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_overview_oobo.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-133 — Place an Order on Behalf of a Customer — https://help.salesforce.com/s/articleView?id=commerce.om_place_order_on_behalf_of_customer.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-134 — Generate a Pay Now Payment Link — https://help.salesforce.com/s/articleView?id=commerce.pay_now_generate_link.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-135 — Simplify Tax Transactions with Flows — https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_taxflows.htm&language=en_US&release=252&type=5 (last checked 2026-12-27)
- SRC-136 — Ensure Funds Async Action — https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_ref_elements_om_actions_ensure_funds_async.htm&type=5 (last checked 2026-12-27)
- SRC-137 — Ensure Refunds Async Action — https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_ref_elements_om_actions_ensure_refunds_async.htm&type=5 (last checked 2026-12-27)
- SRC-138 — Summary Objects and Change Objects — https://help.salesforce.com/s/articleView?id=commerce.om_summary_change_objects.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-139 — StandardObjectNameChangeEvent — https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.html (last checked 2026-12-27)
- SRC-140 — OrderSumStatusChangedEvent — https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-ordersumstatuschangedevent.html (last checked 2026-12-27)
- SRC-141 — Monitor Setup Changes with Setup Audit Trail — https://help.salesforce.com/s/articleView?id=sf.admin_monitorsetup.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-142 — Create a Process Exception — https://help.salesforce.com/s/articleView?id=commerce.om_create_a_process_exception.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-143 — Close Cases — https://help.salesforce.com/s/articleView?id=service.closing_cases.htm&language=en_US&type=5 (last checked 2026-12-27)
- SRC-144 — Order Self-Service — https://help.salesforce.com/s/articleView?id=commerce.om_order_self_service.htm&language=en_US&type=5 (last checked 2026-12-28)
- SRC-145 — Commerce Analytics Dashboards and Reports — https://help.salesforce.com/s/articleView?id=commerce.comm_analytics.htm&language=en_US&type=5 (last checked 2026-12-28)
- SRC-146 — Set Up Commerce Analytics Dashboards and Reports — https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_analytics.htm&language=en_US&type=5 (last checked 2026-12-28)
- SRC-147 — Intelligence Analytics Dashboards Powered by Data 360 — https://help.salesforce.com/s/articleView?language=en_US&id=commerce.comm_intelligence_dashboards.htm&type=5 (last checked 2026-12-29)
- SRC-148 — Data 360 for B2B Commerce — https://help.salesforce.com/s/articleView?id=commerce.comm_intelligence_intro.htm&type=5 (last checked 2026-12-29)
- SRC-149 — Set Up Data 360 for B2B Commerce — https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&type=5 (last checked 2026-12-29)
- SRC-150 — Agentforce for Guided Shopping for B2B Commerce — https://help.salesforce.com/s/articleView?id=commerce.comm_agent_guided_shopping.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-151 — Considerations for Agentforce Guided Shopping for B2B Commerce — https://help.salesforce.com/s/articleView?id=commerce.comm_agent_guided_shopping_considerations.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-152 — Create a Guided Shopping Agent for a B2B Store — https://help.salesforce.com/s/articleView?id=commerce.comm_agent_guided_shopping_create_agent.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-153 — Agentforce Account Management Overview — https://help.salesforce.com/s/articleView?id=sales.account_mgmt_overview.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-154 — Subagents — https://help.salesforce.com/s/articleView?id=ai.agent_topics.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-155 — How Subagent Instructions are Resolved to Build a Prompt — https://help.salesforce.com/s/articleView?id=ai.agent_topics_instructions_resolve.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-156 — Trust and Agentforce — https://help.salesforce.com/s/articleView?id=ai.copilot_trust.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-157 — Agent Script Flow of Control — https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-flow.html (last checked 2026-12-29)
- SRC-158 — Agent Script Reference: After Reasoning — https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-before-after-reasoning.html (last checked 2026-12-29)
- SRC-159 — Agent Script Pattern: Subagent Transitions — https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-transitions.html (last checked 2026-12-29)
- SRC-160 — Create a Custom Action — https://help.salesforce.com/s/articleView?id=ai.agent_actions_custom.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-161 — Agentforce Testing Center — https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-162 — About Agentforce Observability — https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_about.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-163 — Understand Agentforce Observability KPIs and Tools — https://help.salesforce.com/s/articleView?id=ai.agentforce_understand_observability_kpis_and_tools.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-164 — Prompt Builder Key Concepts — https://help.salesforce.com/s/articleView?id=ai.prompt_builder_key_concepts.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-165 — Ground Prompt Templates with Salesforce Resources — https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_template.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-166 — Ground with Flow Merge Fields — https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_flows.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-167 — Grounding with Data Graphs — https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_data_graphs.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-168 — Data Streams in Data 360 — https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-169 — Data Sources in Data 360 — https://help.salesforce.com/s/articleView?id=data.c360_a_connectors.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-170 — About Identity Resolution — https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-171 — Data Model Objects (DMOs) — https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-172 — Enhance Data with Insights — https://help.salesforce.com/s/articleView?id=data.c360_a_insights.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-173 — Create Segments in Data 360 — https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-174 — Data 360 Connectors and Integrations — https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-thirdparty-connectors.html (last checked 2026-12-29)
- SRC-175 — Create, Connect, and Activate Models — https://help.salesforce.com/s/articleView?id=data.c360_a_ai_create_connect_activate_models.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-176 — Get Predictions, Prescriptions, and Top Predictors — https://help.salesforce.com/s/articleView?id=data.c360_a_ai_utilize.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-177 — Trigger Flows with Data 360 Data — https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_data_cloud.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-178 — Data Actions in Data 360 — https://help.salesforce.com/s/articleView?id=data.c360_a_data_actions_cdp.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-179 — Data Action Targets in Data 360 — https://help.salesforce.com/s/articleView?id=data.c360_a_data_action_target_in_customer_data_platform.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-180 — Data Kits — https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-181 — Deploy Data Kit Components in Data 360 — https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-182 — Data to Decisions: Data 360 and Tableau Next — https://help.salesforce.com/s/articleView?id=data.c360_a_datacloud_tableaunext.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-183 — Deploy Tableau Next Assets in a Data Kit — https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_assets_datakit.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-184 — Einstein Trust Layer — https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-185 — Large Language Model Data Masking — https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-186 — Data Masking Limitations in Agentforce — https://help.salesforce.com/s/articleView?id=ai.agent_trust_data_masking.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-187 — Data Services Billable Usage Types for Data 360 — https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-188 — Flex Credits Billable Usage Types for Data 360 — https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-189 — Commerce Einstein — https://help.salesforce.com/s/articleView?id=commerce.comm_commerce_einstein.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-190 — Add Recommended Products to B2B Store Pages — https://help.salesforce.com/s/articleView?id=commerce.comm_add_recommended_products.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-191 — Product Recommendation Sources in B2B Stores — https://help.salesforce.com/s/articleView?id=commerce.comm_product_recommendation_sources.htm&language=en_US&type=5 (last checked 2026-12-29)
- SRC-192 — Einstein and Data Usage in B2B Commerce — https://help.salesforce.com/s/articleView?id=commerce.admin_einstein_features_data_usage_commerce.htm&language=en_US&type=5 (last checked 2026-12-29)

## Decisions

- DEC-001 — Use Cart & checkout as the first thin-slice stage for the fictional ABC Med worked example.
- DEC-002 — The DeliveryGuide is a reusable industry reference asset. ABC Med rows are fictional illustrative examples with synthetic data, not approved customer requirements.
- DEC-003 — Use Buyer access as the next DeliveryGuide capability slice for the reusable reference asset.
- DEC-004 — Complete the reusable DeliveryGuide capability catalogue across all buying-journey stages using official Salesforce documentation.
- DEC-005 — Use Buyer access as the second story slice for the fictional ABC Med worked example; stories are illustrative and unverified.
- DEC-006 — Draft fictional ABC Med example stories for all remaining buying-journey stages; stories are illustrative and unverified.
- DEC-007 — Bound the buying-journey coverage: B2C Concierge bots and external finance reconciliation are out of scope; standard guest checkout is in scope; guest Order Lookup is out of scope (owner, 2026-12-28); the Order Management journey scenarios are a coverage checklist mapped to stories, gaps or out-of-scope rather than one story each.
- DEC-008 — Is a B2B Commerce-enabled Salesforce org with buyer context and API access available for ABC Med verification?
- DEC-009 — Which hospital and clinic accounts order online, in which regions, and which workflows are in scope?
- DEC-010 — How are buyer organizations and users provisioned, and who can purchase, approve or delegate access?
- DEC-011 — Which systems and effective contract rules own catalogs, prices, pack sizes, eligibility and customer-specific terms?
- DEC-012 — Which systems are authoritative for orders, inventory, shipping, invoicing and cancellation, and which APIs are accessible?
- DEC-013 — For which products and markets are compatibility, UDI or lot/serial, recall or field-action and documentation workflows relevant?
- DEC-014 — When are buyer approvals, purchase orders, credit checks, payment authorization and RFQs required?
- DEC-015 — May the proof of concept inspect a real authorized buyer journey and use a B2B Commerce-enabled Salesforce org?
- DEC-016 — Which incoming product complaints need capture or forwarding from B2B commerce, and which quality systems perform intake, investigation and field action?
- DEC-017 — Which event systems and owners can produce reliable timestamps, source identifiers, channel tags and buyer-scoped joins for all KPIs, and which values are measurable in the proof of concept versus production only?
- DEC-018 — Which order channels qualify for portal self-service versus EDI-only, and who approves each KPI population, baseline, target, freshness threshold and reporting owner?
- DEC-019 — Which authoritative product, ERP, WMS and QMS records determine SKU and market authorization, labeling, lot or serial, expiry, quarantine or recall and quality-release status before publication, allocation and shipment?
- DEC-020 — What the buyer sees after an agent creates a case
- DEC-021 — Who owns the reorder prediction threshold and what counts as past due