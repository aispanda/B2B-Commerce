window.DELIVERY_GUIDE_DATA = {
  "meta": {
    "title": "ABC Med B2B Commerce Delivery Guide",
    "version": "0.1",
    "snapshotDate": "2026-12-27",
    "company": "ABC Med — fictional illustrative example",
    "release": "unverified",
    "counts": {
      "stages": 14,
      "personas": 7,
      "capabilities": 86,
      "stories": 88,
      "acceptanceCriteria": 281,
      "screens": 30,
      "dataEntities": 186,
      "decisions": 21,
      "sources": 192,
      "inScopeCapabilities": 86,
      "coveredCapabilities": 86,
      "gapCount": 0,
      "journeys": 21,
      "journeySteps": 130,
      "kpis": 16,
      "dashboards": 5,
      "buildSpecs": 61,
      "e2eScripts": 12
    },
    "sourceFileNames": [
      "acceptance-criteria.csv",
      "capabilities.csv",
      "dashboards.csv",
      "data-entities.csv",
      "decisions.csv",
      "external-screens.csv",
      "journey-steps.csv",
      "journeys.csv",
      "kpis.csv",
      "om-template-map.csv",
      "personas.csv",
      "sources.csv",
      "stages.csv",
      "stories.csv",
      "ui-copy.csv"
    ]
  },
  "stages": [
    {
      "id": "STG-ACCESS",
      "name": "Buyer access",
      "narrative": "An account is enabled as a buyer, placed in a buyer group and given entitlements that determine the store, products and prices it can see. Buyer administrators manage users and approval access.",
      "primaryPersonaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "capabilityIds": [
        "CAP-007",
        "CAP-008",
        "CAP-009",
        "CAP-010",
        "CAP-011",
        "CAP-012",
        "CAP-013"
      ],
      "storyIds": [
        "US-004",
        "US-005",
        "US-006",
        "US-007",
        "US-008",
        "US-009",
        "US-010",
        "US-011",
        "US-012"
      ],
      "screenIds": [
        "SCR-004",
        "SCR-005",
        "SCR-006",
        "SCR-007",
        "SCR-008",
        "SCR-009",
        "SCR-010",
        "SCR-011",
        "SCR-031"
      ],
      "dataEntityIds": [
        "J021",
        "J022",
        "J023",
        "J024",
        "J025",
        "J026",
        "J027",
        "J028",
        "J031",
        "J032",
        "J033",
        "J034",
        "J035",
        "J036",
        "J037",
        "J038",
        "J039",
        "J040",
        "J041",
        "J042"
      ]
    },
    {
      "id": "STG-CATALOG",
      "name": "Store & catalog",
      "narrative": "The supplier's B2B store presents a catalog of categories and products. Catalogs, categories, product data and purchase quantity rules determine what buyers can browse and how products may be ordered.",
      "primaryPersonaIds": [
        "PER-ADMIN",
        "PER-BUYER",
        "PER-INVENTORY"
      ],
      "capabilityIds": [
        "CAP-014",
        "CAP-015",
        "CAP-016",
        "CAP-017",
        "CAP-018",
        "CAP-060",
        "CAP-088",
        "CAP-089"
      ],
      "storyIds": [
        "US-013",
        "US-014",
        "US-015",
        "US-016",
        "US-017",
        "US-064",
        "US-065"
      ],
      "screenIds": [
        "SCR-012",
        "SCR-013",
        "SCR-014",
        "SCR-015",
        "SCR-016"
      ],
      "dataEntityIds": [
        "J011",
        "J012",
        "J013",
        "J014",
        "J015",
        "J016",
        "J017",
        "J018",
        "J019",
        "J020",
        "J030"
      ]
    },
    {
      "id": "STG-PRICING",
      "name": "Pricing",
      "narrative": "Contract prices come from price books assigned to the store or buyer group, with optional schedules and volume tiers. Entitlements and market setup determine the effective price for the buyer context.",
      "primaryPersonaIds": [
        "PER-ADMIN",
        "PER-BUYER"
      ],
      "capabilityIds": [
        "CAP-019",
        "CAP-020",
        "CAP-021"
      ],
      "storyIds": [
        "US-018",
        "US-019",
        "US-020"
      ],
      "screenIds": [],
      "dataEntityIds": [
        "J127",
        "J128",
        "J129",
        "J130",
        "J131",
        "J145",
        "J146",
        "J147",
        "J148",
        "J149"
      ]
    },
    {
      "id": "STG-PROMOTIONS",
      "name": "Promotions & coupons",
      "narrative": "Optional promotions and coupon codes can reduce eligible prices when buyer, product and threshold conditions are met. Discounts may carry from cart to order and fulfillment.",
      "primaryPersonaIds": [
        "PER-ADMIN",
        "PER-BUYER"
      ],
      "capabilityIds": [
        "CAP-022",
        "CAP-023"
      ],
      "storyIds": [
        "US-021",
        "US-022"
      ],
      "screenIds": [],
      "dataEntityIds": [
        "J132",
        "J133",
        "J134",
        "J135",
        "J136",
        "J137",
        "J138",
        "J139",
        "J140",
        "J141",
        "J142",
        "J143",
        "J144",
        "J150",
        "J151",
        "J152",
        "J153",
        "J154",
        "J155",
        "J156",
        "J157",
        "J158",
        "J159"
      ]
    },
    {
      "id": "STG-QUOTES",
      "name": "Quotes",
      "narrative": "An optional negotiated quote can precede an order for a large or standing purchase. A quote may contain product lines, pricing, documents and approval or negotiation state before conversion.",
      "primaryPersonaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "capabilityIds": [
        "CAP-024",
        "CAP-025",
        "CAP-026"
      ],
      "storyIds": [
        "US-023",
        "US-024",
        "US-025",
        "US-055"
      ],
      "screenIds": [
        "SCR-023",
        "SCR-024",
        "SCR-025",
        "SCR-026"
      ],
      "dataEntityIds": [
        "J161",
        "J162",
        "J163",
        "J164",
        "J165",
        "J166",
        "J167"
      ]
    },
    {
      "id": "STG-CART",
      "name": "Cart & checkout",
      "narrative": "A signed-in buyer prepares a cart, selects delivery, reviews calculated tax, shipping and totals, and submits checkout. Order confirmation and fulfillment follow separately.",
      "primaryPersonaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "capabilityIds": [
        "CAP-005",
        "CAP-006",
        "CAP-033",
        "CAP-047",
        "CAP-048",
        "CAP-049",
        "CAP-061"
      ],
      "storyIds": [
        "US-001",
        "US-002",
        "US-003",
        "US-026",
        "US-027",
        "US-028",
        "US-029",
        "US-053",
        "US-066"
      ],
      "screenIds": [
        "SCR-001",
        "SCR-002",
        "SCR-003",
        "SCR-017",
        "SCR-018",
        "SCR-019",
        "SCR-020",
        "SCR-021",
        "SCR-022"
      ],
      "dataEntityIds": [
        "J002",
        "J003",
        "J004",
        "J005",
        "J006",
        "J007",
        "J009",
        "J029"
      ]
    },
    {
      "id": "STG-ORDERCAPTURE",
      "name": "Order capture",
      "narrative": "Checkout creates the original order; Order Management maintains an order summary and product summaries representing the current state after later changes.",
      "primaryPersonaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "capabilityIds": [
        "CAP-027",
        "CAP-028",
        "CAP-030",
        "CAP-062"
      ],
      "storyIds": [
        "US-030",
        "US-031",
        "US-033",
        "US-067"
      ],
      "screenIds": [
        "SCR-027",
        "SCR-028",
        "SCR-030"
      ],
      "dataEntityIds": [
        "J089",
        "J090",
        "J091",
        "J092",
        "J095",
        "J096",
        "J097",
        "J098",
        "J102",
        "J103",
        "J104",
        "J105",
        "J108",
        "J109"
      ]
    },
    {
      "id": "STG-FULFILLMENT",
      "name": "Fulfillment & shipping",
      "narrative": "Fulfillment orders assign work to locations and contain product lines; shipments and shipment items describe goods sent to the buyer, potentially split across carriers or deliveries.",
      "primaryPersonaIds": [
        "PER-INVENTORY",
        "PER-ADMIN",
        "PER-BUYER"
      ],
      "capabilityIds": [
        "CAP-031",
        "CAP-032"
      ],
      "storyIds": [
        "US-034",
        "US-035"
      ],
      "screenIds": [],
      "dataEntityIds": [
        "J043",
        "J044",
        "J045",
        "J047",
        "J048",
        "J049",
        "J050",
        "J051",
        "J052",
        "J053",
        "J054",
        "J055",
        "J056",
        "J057",
        "J058",
        "J059",
        "J060",
        "J061",
        "J062",
        "J063",
        "J064",
        "J065",
        "J107",
        "J160"
      ]
    },
    {
      "id": "STG-TAX",
      "name": "Tax",
      "narrative": "Tax is estimated in the cart, recorded on order and fulfillment lines, and reduced on returns. Credit memo and invoice lines may also carry tax.",
      "primaryPersonaIds": [
        "PER-FINANCE",
        "PER-ADMIN",
        "PER-BUYER"
      ],
      "capabilityIds": [
        "CAP-034",
        "CAP-035"
      ],
      "storyIds": [
        "US-036",
        "US-037"
      ],
      "screenIds": [],
      "dataEntityIds": [
        "EXT01",
        "J008",
        "J046",
        "J099",
        "J100",
        "J101",
        "J171",
        "J182",
        "J183",
        "J184",
        "J185"
      ]
    },
    {
      "id": "STG-RETURNS",
      "name": "Cancel or return",
      "narrative": "Before shipment, quantities may be canceled; after delivery, buyers may return products. Returns create return orders and may lead to change orders or summary changes.",
      "primaryPersonaIds": [
        "PER-BUYER",
        "PER-SERVICE",
        "PER-INVENTORY"
      ],
      "capabilityIds": [
        "CAP-036",
        "CAP-037",
        "CAP-050",
        "CAP-051"
      ],
      "storyIds": [
        "US-038",
        "US-039",
        "US-049",
        "US-050",
        "US-056"
      ],
      "screenIds": [],
      "dataEntityIds": [
        "J001",
        "J106",
        "J168",
        "J169",
        "J170",
        "J172",
        "J173",
        "J174"
      ]
    },
    {
      "id": "STG-INVOICES",
      "name": "Invoices & credits",
      "narrative": "Invoices record amounts owed for orders; credit memos record credits such as returns. Payment application and settlement may be handled by finance or external systems.",
      "primaryPersonaIds": [
        "PER-FINANCE",
        "PER-ADMIN"
      ],
      "capabilityIds": [
        "CAP-038",
        "CAP-039"
      ],
      "storyIds": [
        "US-040",
        "US-041"
      ],
      "screenIds": [],
      "dataEntityIds": [
        "J066",
        "J067",
        "J068",
        "J069",
        "J070",
        "J071",
        "J072",
        "J073",
        "J074",
        "J075",
        "J076",
        "J077",
        "J078"
      ]
    },
    {
      "id": "STG-PAYMENTS",
      "name": "Payments & refunds",
      "narrative": "Payment methods are configured for checkout; payments may be authorized, captured and later refunded. Offline or invoiced terms may skip authorization.",
      "primaryPersonaIds": [
        "PER-BUYER",
        "PER-FINANCE",
        "PER-ADMIN"
      ],
      "capabilityIds": [
        "CAP-040",
        "CAP-041",
        "CAP-042"
      ],
      "storyIds": [
        "US-042",
        "US-043",
        "US-044",
        "US-054"
      ],
      "screenIds": [],
      "dataEntityIds": [
        "J010",
        "J093",
        "J094",
        "J110",
        "J111",
        "J112",
        "J113",
        "J114",
        "J115",
        "J116",
        "J117",
        "J118",
        "J119",
        "J120",
        "J121",
        "J122",
        "J123",
        "J124",
        "J125",
        "J126"
      ]
    },
    {
      "id": "STG-SERVICE",
      "name": "Service & warranty",
      "narrative": "Post-order cases can record issues such as damaged products; assets, warranties and service entitlements describe coverage and support eligibility.",
      "primaryPersonaIds": [
        "PER-SERVICE",
        "PER-BUYER"
      ],
      "capabilityIds": [
        "CAP-043",
        "CAP-044",
        "CAP-052",
        "CAP-053"
      ],
      "storyIds": [
        "US-045",
        "US-046",
        "US-051",
        "US-052",
        "US-068"
      ],
      "screenIds": [],
      "dataEntityIds": [
        "J175",
        "J176",
        "J177",
        "J178",
        "J179",
        "J180",
        "J181"
      ]
    },
    {
      "id": "STG-OPERATIONS",
      "name": "Operations & audit",
      "narrative": "Background jobs, events, logs and integrations record operational activity, exceptions and system changes. These are supporting records, not business transactions.",
      "primaryPersonaIds": [
        "PER-ADMIN",
        "PER-FINANCE",
        "PER-REP",
        "PER-MANAGER"
      ],
      "capabilityIds": [
        "CAP-045",
        "CAP-046",
        "CAP-054",
        "CAP-055",
        "CAP-056",
        "CAP-057",
        "CAP-058",
        "CAP-059",
        "CAP-063",
        "CAP-064",
        "CAP-065",
        "CAP-066",
        "CAP-067",
        "CAP-068",
        "CAP-069",
        "CAP-070",
        "CAP-071",
        "CAP-072",
        "CAP-073",
        "CAP-074",
        "CAP-075",
        "CAP-076",
        "CAP-077",
        "CAP-078",
        "CAP-079",
        "CAP-080",
        "CAP-081",
        "CAP-082",
        "CAP-083",
        "CAP-084",
        "CAP-085",
        "CAP-086",
        "CAP-087",
        "CAP-090",
        "CAP-091"
      ],
      "storyIds": [
        "US-047",
        "US-048",
        "US-058",
        "US-059",
        "US-060",
        "US-061",
        "US-062",
        "US-063",
        "US-069",
        "US-070",
        "US-071",
        "US-072",
        "US-073",
        "US-074",
        "US-075",
        "US-076",
        "US-077",
        "US-078",
        "US-079",
        "US-080",
        "US-081",
        "US-082",
        "US-083",
        "US-084",
        "US-085",
        "US-086",
        "US-087",
        "US-088",
        "US-089",
        "US-090"
      ],
      "screenIds": [],
      "dataEntityIds": [
        "J079",
        "J080",
        "J081",
        "J082",
        "J083",
        "J084",
        "J085",
        "J086",
        "J087",
        "J088"
      ]
    }
  ],
  "personas": [
    {
      "id": "PER-BUYER",
      "name": "Buyer",
      "role": "Authorized purchaser at a hospital, clinic or distributor account; browses the storefront, builds a cart, checks out and manages orders, returns and payment within their authority.",
      "goals": "Replenish hospital and clinic supplies accurately and quickly from permitted products and contract prices, using self-service ordering and clear order status.",
      "challenges": "Product eligibility, contract pricing, pack-size and approval complexity; order-status gaps and manual assistance slow repeat purchasing."
    },
    {
      "id": "PER-ADMIN",
      "name": "Admin",
      "role": "Umbrella administrative persona with role variants: buyer-side administrator/approver (users, roles, addresses, approvals, purchase limits) and manufacturer-side commerce/merchandising/integration operations owner (catalog, pricing, promotions, store settings, operations).",
      "goals": "Enable the right colleagues and buyer organizations, keep catalog, pricing and order operations accurate, and maintain secure integrations.",
      "challenges": "Delegated provisioning and entitlement coordination, contract-to-catalog synchronization, fragmented product data, exception handling and legacy IT complexity."
    },
    {
      "id": "PER-FINANCE",
      "name": "Finance",
      "role": "Finance, accounts payable, tax and billing operations persona: invoices, credits, refunds, settlement, reconciliation and tax policy/configuration.",
      "goals": "Apply approved financial rules and resolve billing, credit, invoice and payment exceptions without unauthorized adjustments.",
      "challenges": "Credit and invoice disputes interrupt ordering and manual reconciliation delays resolution."
    },
    {
      "id": "PER-INVENTORY",
      "name": "Inventory",
      "role": "Receiving, inventory, consignment and warehouse/fulfillment operations persona: stock availability, fulfillment, shipments, receiving, returns inspection and discrepancy handling.",
      "goals": "Maintain stock availability, receive correct quantities and keep fulfillment promises and exceptions transparent.",
      "challenges": "Limited shipment and backorder transparency, upstream supply dependencies and reconciliation of receipts and shortages."
    },
    {
      "id": "PER-SERVICE",
      "name": "Service",
      "role": "Customer service, order support, returns/RMA and warranty/service coordination persona: handles post-order issues, cases, returns support and service entitlements.",
      "goals": "Resolve ordinary service and return cases with evidenced outcomes, clear ownership and timely quality escalation.",
      "challenges": "Fragmented fulfillment and service histories, unclear handoffs and the need to separate routine returns from product-quality concerns."
    },
    {
      "id": "PER-REP",
      "name": "Account rep",
      "role": "Account representative for hospital and clinic accounts: manages account relationships, reviews account health, follows up on reorders and coordinates account follow-up.",
      "goals": "Keep hospital and clinic accounts healthy by spotting reorder needs early, reviewing account activity and following up before orders lapse.",
      "challenges": "Account data is spread across commerce and enterprise systems, reorder cadence is hard to see, and follow-up across many accounts is manual."
    },
    {
      "id": "PER-MANAGER",
      "name": "Sales manager",
      "role": "Sales manager for a territory: reviews account exceptions each week and coaches account reps on follow-up.",
      "goals": "Review territory exceptions each week so at risk accounts and reorder gaps receive attention.",
      "challenges": "Exceptions are spread across storefront, order and account data, consolidated views are limited, and reviewing many accounts is manual."
    }
  ],
  "capabilities": [
    {
      "id": "CAP-007",
      "name": "Enable buyer accounts",
      "primaryStageId": "STG-ACCESS",
      "route": "Configurable",
      "whatItDoes": "Enables a business account or person account as a buyer account and creates buyer users from contacts so authorized users can access the store.",
      "prerequisites": "B2B LWR store; buyer account record; contact enabled as a customer user; External Apps license or higher, profile and Buyer permission set",
      "limits": "Setup guidance only; disabling a buyer account removes its buyer group associations; role and permission behavior must be verified in the target org.",
      "relatedObjects": [
        "Account",
        "BuyerAccount",
        "Contact",
        "BuyerGroup"
      ],
      "sourceIds": [
        "SRC-032",
        "SRC-085",
        "SRC-086"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-004"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-008",
      "name": "Manage buyer group store access",
      "primaryStageId": "STG-ACCESS",
      "route": "Configurable",
      "whatItDoes": "Associates buyer groups with a store and adds accounts to buyer groups so store access, price books and entitlement policies apply to those buyers.",
      "prerequisites": "B2B store; account-based buyer groups; store association; entitlement policies and price books matching the buyer population.",
      "limits": "Unassigning accounts added by another user requires Modify All Data on Buyer Group; entitlement and pricing outcomes depend on store and market configuration.",
      "relatedObjects": [
        "BuyerGroup",
        "BuyerGroupMember",
        "WebStoreBuyerGroup",
        "CommerceEntitlementPolicy",
        "CommerceEntitlementBuyerGroup",
        "CommerceEntitlementProduct"
      ],
      "sourceIds": [
        "SRC-026",
        "SRC-027",
        "SRC-085",
        "SRC-087",
        "SRC-088"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-005"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-010",
      "name": "Guest browsing and guest checkout",
      "primaryStageId": "STG-ACCESS",
      "route": "Configurable",
      "whatItDoes": "Lets unauthenticated shoppers browse the store, build a cart and place an order with standard guest checkout; guest order lookup is not offered.",
      "prerequisites": "Guest access enabled for the store; guest buyer profile and buyer group entitlements; product field-level security for searchable fields; optional Preserve Guest Cart enabled.",
      "limits": "Guest visibility and checkout depend on store, market, entitlement and field security configuration; guest access is not available for every store template or product.",
      "relatedObjects": [
        "BuyerGroup",
        "WebCart"
      ],
      "sourceIds": [
        "SRC-084"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-010"
      ],
      "screenIds": [
        "SCR-012",
        "SCR-013"
      ]
    },
    {
      "id": "CAP-009",
      "name": "Buyer self-registration",
      "primaryStageId": "STG-ACCESS",
      "route": "Configurable",
      "whatItDoes": "Lets a store visitor create a buyer account from the Register page when self-registration is enabled and configured.",
      "prerequisites": "Self-Registration component on the Register page; site membership for customer profiles; enabled self-registration with profile, optional permission set group, account record type and optional default buyer groups.",
      "limits": "Requires published store and site membership setup; assigns up to 20 default buyer groups if configured; the visitor becomes an authenticated buyer only after registration and login.",
      "relatedObjects": [
        "Account",
        "BuyerAccount",
        "Contact",
        "BuyerGroup"
      ],
      "sourceIds": [
        "SRC-030",
        "SRC-083"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-009"
      ],
      "screenIds": [
        "SCR-005"
      ]
    },
    {
      "id": "CAP-012",
      "name": "Buyer login and password management",
      "primaryStageId": "STG-ACCESS",
      "route": "OOTB",
      "whatItDoes": "Provides standard Experience Builder login, forgot-password and change-password pages for storefront authentication.",
      "prerequisites": "Experience Cloud site with login pages configured and published; registered buyer user.",
      "limits": "Generic Experience Builder page behavior; exact login providers, password policy and redirects require target-org verification.",
      "relatedObjects": [
        "Contact"
      ],
      "sourceIds": [
        "SRC-083"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-011"
      ],
      "screenIds": [
        "SCR-004",
        "SCR-006",
        "SCR-007"
      ]
    },
    {
      "id": "CAP-011",
      "name": "Buyer profile and address self-service",
      "primaryStageId": "STG-ACCESS",
      "route": "Configurable",
      "whatItDoes": "Lets an authenticated buyer view profile details, change password, and manage saved billing and shipping addresses from My Account pages.",
      "prerequisites": "LWR store with My Account, Profile, Address List and Address Form pages; buyer account and contact; Contact Point Address records.",
      "limits": "Up to 2,000 contact point addresses per buyer account; LWR stores allow ISO codes only for country and state or province; page layout and menu options depend on Experience Builder configuration.",
      "relatedObjects": [
        "Account",
        "BuyerAccount",
        "Contact",
        "ContactPointAddress"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-076",
        "SRC-089"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-006",
        "US-007",
        "US-008"
      ],
      "screenIds": [
        "SCR-007",
        "SCR-008",
        "SCR-009",
        "SCR-010",
        "SCR-011"
      ]
    },
    {
      "id": "CAP-013",
      "name": "External account switching for buyer managers",
      "primaryStageId": "STG-ACCESS",
      "route": "License-gated",
      "whatItDoes": "Lets a designated buyer manager switch to an external managed account and buy on its behalf or manage its users according to granted privileges.",
      "prerequisites": "Buyer Manager permission set with system permissions or equivalent; Customer Community Plus or higher license; delegated external user administration for user management; buyer and external accounts in buyer groups assigned to the same store; Account Switcher profile menu item.",
      "limits": "Up to 200 external managed accounts per user; Account Switcher supports business accounts only; external account sharing and permissions must be configured and verified.",
      "relatedObjects": [
        "Account",
        "BuyerAccount",
        "Contact",
        "DelegatedAccount",
        "BuyerGroup"
      ],
      "sourceIds": [
        "SRC-032",
        "SRC-085",
        "SRC-090"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-012"
      ],
      "screenIds": [
        "SCR-031"
      ]
    },
    {
      "id": "CAP-014",
      "name": "Manage product catalog and categories",
      "primaryStageId": "STG-CATALOG",
      "route": "Configurable",
      "whatItDoes": "Organizes products in catalogs and category hierarchies and assigns them to the store so buyers can browse the assortment.",
      "prerequisites": "B2B LWR store; product records; catalogs and categories; store catalog assignment.",
      "limits": "Setup guidance only; category depth, product limits and entitlement filtering must be verified in the target org.",
      "relatedObjects": [
        "ProductCatalog",
        "ProductCategory",
        "ProductCategoryProduct",
        "Product2",
        "WebStore",
        "WebStoreCatalog"
      ],
      "sourceIds": [
        "SRC-010",
        "SRC-012",
        "SRC-033",
        "SRC-004"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-013"
      ],
      "screenIds": [
        "SCR-012",
        "SCR-013"
      ]
    },
    {
      "id": "CAP-015",
      "name": "Search and browse products",
      "primaryStageId": "STG-CATALOG",
      "route": "Configurable",
      "whatItDoes": "Lets buyers browse category and product list pages and search with filters, sorting and product cards.",
      "prerequisites": "Searchable product data; category assignments; Results and Search components; search index settings.",
      "limits": "Search index, facets and field security require setup and verification; the Results component supports up to 4 product fields.",
      "relatedObjects": [
        "Product2",
        "ProductCategory",
        "ProductCategoryProduct",
        "WebStore"
      ],
      "sourceIds": [
        "SRC-012",
        "SRC-017",
        "SRC-004",
        "SRC-076"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-014"
      ],
      "screenIds": [
        "SCR-012",
        "SCR-013",
        "SCR-014"
      ]
    },
    {
      "id": "CAP-016",
      "name": "View product details and variations",
      "primaryStageId": "STG-CATALOG",
      "route": "Configurable",
      "whatItDoes": "Shows product details, media, pricing, attachments and variation selection on the Product Detail page.",
      "prerequisites": "Product records; Product Detail page components; product media and attachments; variation attributes when used.",
      "limits": "Product media, variation attributes and pricing behavior depend on store configuration; configurable products are handled separately.",
      "relatedObjects": [
        "Product2",
        "ProductCategoryProduct"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-012"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-015"
      ],
      "screenIds": [
        "SCR-015"
      ]
    },
    {
      "id": "CAP-017",
      "name": "Sell product bundles, sets and configurable products",
      "primaryStageId": "STG-CATALOG",
      "route": "Configurable",
      "whatItDoes": "Presents product bundles, product sets and configurable products on storefront product pages.",
      "prerequisites": "Product bundle or set configuration; product models and attributes; Product Detail page components.",
      "limits": "Setup and runtime behavior for configurable and bundled products require target-org verification; component availability varies.",
      "relatedObjects": [
        "Product2",
        "ProductCategoryProduct"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-103",
        "SRC-104"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-016"
      ],
      "screenIds": [
        "SCR-015"
      ]
    },
    {
      "id": "CAP-018",
      "name": "Manage wishlists and saved lists",
      "primaryStageId": "STG-CATALOG",
      "route": "Configurable",
      "whatItDoes": "Lets buyers save products to wishlists and view or manage those lists from the My Lists page.",
      "prerequisites": "Wishlist feature configuration; List Badge and Wishlist components; My Lists page; authenticated buyer.",
      "limits": "Wishlist data model is not present in the captured DataModel snapshot; verify objects and availability before implementation.",
      "relatedObjects": [
        "Product2"
      ],
      "sourceIds": [
        "SRC-018",
        "SRC-004",
        "SRC-075"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-017"
      ],
      "screenIds": [
        "SCR-016"
      ]
    },
    {
      "id": "CAP-019",
      "name": "Apply price books and buyer-group pricing",
      "primaryStageId": "STG-PRICING",
      "route": "Configurable",
      "whatItDoes": "Assigns price books to stores and buyer groups and resolves the effective product price for the buyer context.",
      "prerequisites": "Products with price book entries; store and buyer-group price book assignments; market and currency setup.",
      "limits": "Pricing resolution depends on market, buyer group and entitlement configuration; actual effective prices require org verification.",
      "relatedObjects": [
        "Pricebook2",
        "PricebookEntry",
        "BuyerGroupPricebook",
        "WebStorePricebook",
        "BuyerGroup",
        "Product2"
      ],
      "sourceIds": [
        "SRC-010",
        "SRC-011",
        "SRC-027",
        "SRC-028"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-018"
      ],
      "screenIds": [
        "SCR-015"
      ]
    },
    {
      "id": "CAP-020",
      "name": "Configure tiered and volume pricing",
      "primaryStageId": "STG-PRICING",
      "route": "Configurable",
      "whatItDoes": "Applies tiered price adjustments based on quantity, configuration or product combinations.",
      "prerequisites": "Price book entries; price adjustment schedules and tiers; configured pricing procedure.",
      "limits": "Tier eligibility and calculation order require configuration and verification; not all products may support tiers.",
      "relatedObjects": [
        "PriceAdjustmentSchedule",
        "PriceAdjustmentTier",
        "PricebookEntry",
        "PricebookEntryAdjustment",
        "Product2"
      ],
      "sourceIds": [
        "SRC-011",
        "SRC-093"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-019"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-021",
      "name": "Apply contract and advanced pricing",
      "primaryStageId": "STG-PRICING",
      "route": "Configurable",
      "whatItDoes": "Supports contract-based and advanced pricing strategies for buyer-specific negotiated prices.",
      "prerequisites": "Applicable Commerce pricing entitlements; price books and pricing procedures; contracted products and buyers.",
      "limits": "Feature availability depends on Commerce pricing entitlements and configuration; verify in the target org.",
      "relatedObjects": [
        "Pricebook2",
        "PricebookEntry",
        "BuyerGroupPricebook",
        "WebStorePricebook",
        "PriceAdjustmentSchedule"
      ],
      "sourceIds": [
        "SRC-011",
        "SRC-094",
        "SRC-027"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-020"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-022",
      "name": "Create and apply promotions",
      "primaryStageId": "STG-PROMOTIONS",
      "route": "Configurable",
      "whatItDoes": "Creates promotions with eligibility rules, tiers and targets, and applies eligible discounts to storefront prices and carts.",
      "prerequisites": "Promotion segments and rules; products or categories to target; store and buyer group assignments.",
      "limits": "Promotion eligibility and stacking require configuration and testing; results depend on store, buyer group and cart context.",
      "relatedObjects": [
        "Promotion",
        "PromotionTier",
        "PromotionQualifier",
        "PromotionLineItemRule",
        "PromotionSegment",
        "PromotionSegmentBuyerGroup",
        "PromotionSegmentSalesStore",
        "PromotionTarget",
        "Product2"
      ],
      "sourceIds": [
        "SRC-029",
        "SRC-004",
        "SRC-003"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-021"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-023",
      "name": "Apply coupons and cart price adjustments",
      "primaryStageId": "STG-PROMOTIONS",
      "route": "Configurable",
      "whatItDoes": "Lets buyers enter coupon codes and shows applied promotions and cart price adjustments.",
      "prerequisites": "Manual promotion and coupon setup; Promotions component on Cart and Checkout pages.",
      "limits": "Coupons and promotions do not apply to carts containing quoted items; adjustment behavior requires store verification.",
      "relatedObjects": [
        "Coupon",
        "CouponCodeRedemption",
        "WebCartAdjustmentBasis",
        "WebCartAdjustmentGroup",
        "CartItemPriceAdjustment",
        "CartDeliveryGroupMethodAdj",
        "WebCart"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-021",
        "SRC-029",
        "SRC-091"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-022"
      ],
      "screenIds": [
        "SCR-001",
        "SCR-002"
      ]
    },
    {
      "id": "CAP-024",
      "name": "Submit a request for quote",
      "primaryStageId": "STG-QUOTES",
      "route": "Configurable",
      "whatItDoes": "Lets a buyer request a quote for products and quantities from the cart or product page with target pricing.",
      "prerequisites": "Quotes enabled in Quotes Settings; Request Quote component on Cart page; Request Quote for Product component on Product page.",
      "limits": "Promotions and coupons do not apply to carts containing quoted items; quote submission fields and status values require configuration.",
      "relatedObjects": [
        "Quote",
        "QuoteLineItem",
        "Product2",
        "WebCart"
      ],
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-023"
      ],
      "screenIds": [
        "SCR-001",
        "SCR-015",
        "SCR-026"
      ]
    },
    {
      "id": "CAP-025",
      "name": "Review and manage buyer quotes",
      "primaryStageId": "STG-QUOTES",
      "route": "Configurable",
      "whatItDoes": "Lets buyers and sellers review quote details, line items, notes, status and generated quote documents.",
      "prerequisites": "Quote object page layouts and Notes related list; Quote List, Quote Details and Quote Confirmation pages.",
      "limits": "Seller-side quote management occurs in Sales Cloud or Revenue Cloud; access and status visibility must be configured.",
      "relatedObjects": [
        "Quote",
        "QuoteLineItem",
        "QuoteDocument",
        "QuoteShare"
      ],
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-024",
        "US-055"
      ],
      "screenIds": [
        "SCR-023",
        "SCR-024",
        "SCR-025"
      ]
    },
    {
      "id": "CAP-026",
      "name": "Accept, renegotiate or decline a quote",
      "primaryStageId": "STG-QUOTES",
      "route": "Configurable",
      "whatItDoes": "Lets a buyer accept an approved quote and add quoted items to the cart, or request renegotiation or decline the quote.",
      "prerequisites": "Quote Summary Details page with Accept Quote and Buy, Copy Quote to Cart, and Renegotiate or Decline Quote components; approved quote status.",
      "limits": "Acceptance converts quoted items at approved prices; subscription and pricing behavior require configuration and verification.",
      "relatedObjects": [
        "Quote",
        "QuoteLineItem",
        "WebCart"
      ],
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-025"
      ],
      "screenIds": [
        "SCR-025"
      ]
    },
    {
      "id": "CAP-005",
      "name": "Prepare a valid shopping cart",
      "primaryStageId": "STG-CART",
      "route": "Configurable",
      "whatItDoes": "Applies one purchase quantity rule (minimum, maximum, increment) to a simple product or variation and shows quantity selection and cart lines.",
      "prerequisites": "B2B LWR store; standard quantity and cart components; purchase quantity rule enabled and assigned to the product.",
      "limits": "Illustrative values (minimum 5, maximum 50, increment 5) are synthetic. Excludes unit conversion, clinical limits and cross-order quotas; custom/headless cart enforcement needs separate verification.",
      "relatedObjects": [
        "PurchaseQuantityRule",
        "Product2",
        "WebCart",
        "CartItem"
      ],
      "sourceIds": [
        "SRC-001",
        "SRC-002",
        "SRC-004"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-001",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-001",
        "US-002"
      ],
      "screenIds": [
        "SCR-001",
        "SCR-015",
        "SCR-018"
      ]
    },
    {
      "id": "CAP-047",
      "name": "Manage saved carts and cart sharing",
      "primaryStageId": "STG-CART",
      "route": "Configurable",
      "whatItDoes": "Lets buyers create and manage multiple saved carts, share them with collaborators and import or export cart contents.",
      "prerequisites": "Advanced cart management enabled for the store; Cart List and Cart Detail pages; authenticated buyers.",
      "limits": "Requires feature enablement; guest shoppers cannot use saved carts; some configurable products and currency or locale constraints apply; up to 100 saved carts per buyer.",
      "relatedObjects": [
        "WebCart",
        "CartItem",
        "WebCartShare"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-077"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-026"
      ],
      "screenIds": [
        "SCR-017",
        "SCR-018"
      ]
    },
    {
      "id": "CAP-048",
      "name": "Quick order entry",
      "primaryStageId": "STG-CART",
      "route": "Configurable",
      "whatItDoes": "Lets buyers enter SKUs or product lines on the Quick Order page to add multiple products to the cart quickly.",
      "prerequisites": "Quick Order page and Quick Order component configured in Experience Builder.",
      "limits": "Component availability and SKU entry behavior depend on store configuration; exact org setup is unverified.",
      "relatedObjects": [
        "Product2",
        "WebCart",
        "CartItem"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-075"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-027"
      ],
      "screenIds": [
        "SCR-019"
      ]
    },
    {
      "id": "CAP-049",
      "name": "Save and reuse order templates",
      "primaryStageId": "STG-CART",
      "route": "Configurable",
      "whatItDoes": "Lets buyers save products or entire carts as order templates and add them back to a cart for repeat orders.",
      "prerequisites": "Order templates configured for the store; Product Detail Purchase Options and Cart Detail settings; Order Template list and detail pages.",
      "limits": "Behavior depends on Winter 27 or later store setup; template data model is not present in the DataModel snapshot; verify in the target org.",
      "relatedObjects": [
        "Product2",
        "WebCart",
        "CartItem"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-081"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-028"
      ],
      "screenIds": [
        "SCR-021",
        "SCR-022"
      ]
    },
    {
      "id": "CAP-033",
      "name": "Configure shipping methods and split shipment",
      "primaryStageId": "STG-CART",
      "route": "Configurable",
      "whatItDoes": "Configures native shipping profiles, zones, rates and carrier methods and supports split shipment across delivery addresses.",
      "prerequisites": "Shipping providers or native shipping setup; locations and shipping profiles; split shipping enabled where needed.",
      "limits": "Does not support digital or subscription products for split shipments; live rates and carrier availability require verification.",
      "relatedObjects": [
        "ShippingCarrier",
        "ShippingCarrierMethod",
        "LocationShippingCarrierMethod",
        "OrderDeliveryMethod",
        "ShippingConfigurationSet",
        "Location"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-082",
        "SRC-095",
        "SRC-097"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-029",
        "US-053"
      ],
      "screenIds": [
        "SCR-002",
        "SCR-020"
      ]
    },
    {
      "id": "CAP-006",
      "name": "Submit a purchase-order checkout",
      "primaryStageId": "STG-CART",
      "route": "Configurable",
      "whatItDoes": "Provides a standard purchase-order checkout path where an authorized buyer reviews charges and submits with a purchase-order reference.",
      "prerequisites": "B2B LWR store; published purchase-order component; valid buyer, cart, pricing, delivery and tax configuration.",
      "limits": "Purchase-order entry does not itself trigger payment flows. Excludes invoicing, credit approval, payment collection and gateway configuration; exact org field mapping is unverified.",
      "relatedObjects": [
        "WebCart",
        "CartCheckoutSession",
        "Order",
        "OrderItem"
      ],
      "sourceIds": [
        "SRC-002",
        "SRC-003"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-001",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-003"
      ],
      "screenIds": [
        "SCR-002",
        "SCR-003"
      ]
    },
    {
      "id": "CAP-027",
      "name": "Create and manage order summaries after checkout",
      "primaryStageId": "STG-ORDERCAPTURE",
      "route": "Configurable",
      "whatItDoes": "Maintains order, order summary and order product summary records after checkout so later changes reflect the current order state.",
      "prerequisites": "Salesforce Order Management setup as applicable; checkout order creation; order summary routing and related flows.",
      "limits": "Order Management installation, licensing and flows are not verified; summaries depend on asynchronous processing.",
      "relatedObjects": [
        "Order",
        "OrderItem",
        "OrderSummary",
        "OrderItemSummary",
        "OrderDeliveryGroup",
        "OrderItemSummaryChange"
      ],
      "sourceIds": [
        "SRC-034",
        "SRC-035",
        "SRC-036"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-030"
      ],
      "screenIds": [
        "SCR-003"
      ]
    },
    {
      "id": "CAP-028",
      "name": "Review order history and reorder items",
      "primaryStageId": "STG-ORDERCAPTURE",
      "route": "Configurable",
      "whatItDoes": "Lets buyers view previous orders, order details and product summaries from My Account, and reorder items from a previous order.",
      "prerequisites": "Order List, Order Details and Order Summary components on Experience Builder pages; buyer access to order records.",
      "limits": "Order visibility depends on sharing and account switching context; order data fields and reorder eligibility must be tested.",
      "relatedObjects": [
        "Order",
        "OrderItem",
        "OrderSummary",
        "OrderItemSummary",
        "OrderDeliveryGroup"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-032",
        "SRC-034",
        "SRC-076"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-031"
      ],
      "screenIds": [
        "SCR-008",
        "SCR-027",
        "SCR-028"
      ]
    },
    {
      "id": "CAP-030",
      "name": "Manage subscription products",
      "primaryStageId": "STG-ORDERCAPTURE",
      "route": "License-gated",
      "whatItDoes": "Lets buyers view and manage subscription products and terms in the storefront subscription area.",
      "prerequisites": "Subscription products configured; Salesforce Pricing and Revenue Cloud setup as applicable; Subscriptions page and Subscription Card component.",
      "limits": "Subscription data model is not present in the captured DataModel snapshot; availability and lifecycle depend on licensing and target-org verification.",
      "relatedObjects": [
        "Product2",
        "Order",
        "OrderItem"
      ],
      "sourceIds": [
        "SRC-080",
        "SRC-100"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-033"
      ],
      "screenIds": [
        "SCR-008",
        "SCR-030"
      ]
    },
    {
      "id": "CAP-031",
      "name": "Create fulfillment orders and allocate inventory",
      "primaryStageId": "STG-FULFILLMENT",
      "route": "Configurable",
      "whatItDoes": "Routes ordered products to inventory locations and creates fulfillment work with reserved inventory for lines assigned to a location.",
      "prerequisites": "Order Management and inventory configuration as applicable; locations and location groups; routing and fulfillment flows.",
      "limits": "Inventory and routing flows depend on Order Management and Omnichannel Inventory configuration; not verified in the target org.",
      "relatedObjects": [
        "FulfillmentOrder",
        "FulfillmentOrderLineItem",
        "Location",
        "LocationGroup",
        "InventoryItemReservation",
        "OrderSummaryRoutingSchedule"
      ],
      "sourceIds": [
        "SRC-034",
        "SRC-035",
        "SRC-036",
        "SRC-118"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-034"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-032",
      "name": "Manage shipments and delivery tracking",
      "primaryStageId": "STG-FULFILLMENT",
      "route": "Configurable",
      "whatItDoes": "Creates shipments and shipment items from fulfillment work and presents shipment status progress to buyers.",
      "prerequisites": "Fulfillment orders; shipping carriers and delivery methods; Shipment Tracking component or service integration.",
      "limits": "Carrier integration, tracking events and multi-carrier behavior require configuration and target-org verification; the Shipment Tracking tracker displays up to 5 tracking statuses.",
      "relatedObjects": [
        "Shipment",
        "ShipmentItem",
        "FulfillmentOrder",
        "FulfillmentOrderLineItem",
        "Location"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-034",
        "SRC-036",
        "SRC-119",
        "SRC-120"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-035"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-034",
      "name": "Calculate tax in cart and checkout",
      "primaryStageId": "STG-TAX",
      "route": "Configurable",
      "whatItDoes": "Calculates estimated tax on cart lines during cart and checkout using native tax policies or a configured tax service.",
      "prerequisites": "Products assigned tax policies; tax engine or tax service configuration; checkout calculators.",
      "limits": "External tax provider behavior and jurisdiction rules require configuration and verification; tax amounts are estimates until order.",
      "relatedObjects": [
        "CartTax",
        "TaxEngine",
        "TaxPolicy",
        "TaxRate",
        "TaxTreatment",
        "WebCart"
      ],
      "sourceIds": [
        "SRC-003",
        "SRC-021",
        "SRC-096",
        "SRC-116",
        "SRC-022"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-036"
      ],
      "screenIds": [
        "SCR-002"
      ]
    },
    {
      "id": "CAP-035",
      "name": "Record tax on orders, fulfillment and returns",
      "primaryStageId": "STG-TAX",
      "route": "Configurable",
      "whatItDoes": "Stores tax amounts on order lines, fulfillment lines and return lines and keeps current order tax summaries updated.",
      "prerequisites": "Order Management flows; tax calculation results; returns and fulfillment processing.",
      "limits": "Tax records depend on checkout and tax service outputs; corrections and external provider reconciliation require verification.",
      "relatedObjects": [
        "OrderItemTaxLineItem",
        "OrderItemTaxLineItemSummary",
        "FulfillmentOrderItemTax",
        "ReturnOrderItemTax",
        "TaxRate"
      ],
      "sourceIds": [
        "SRC-034",
        "SRC-035",
        "SRC-036",
        "SRC-096",
        "SRC-135"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-037"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-036",
      "name": "Cancel order items before fulfillment",
      "primaryStageId": "STG-RETURNS",
      "route": "Configurable",
      "whatItDoes": "Cancels eligible order items before shipment and records the resulting order summary changes.",
      "prerequisites": "Order Management cancel flows and eligibility rules; fulfillment status.",
      "limits": "Eligibility, fees and fulfillment timing depend on configured Order Management flows; not verified in the target org.",
      "relatedObjects": [
        "OrderItem",
        "OrderItemSummaryChange",
        "FulfillmentOrderLineItem",
        "OrderSummary"
      ],
      "sourceIds": [
        "SRC-035",
        "SRC-037",
        "SRC-034",
        "SRC-117"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-038"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-037",
      "name": "Create and manage return orders",
      "primaryStageId": "STG-RETURNS",
      "route": "Configurable",
      "whatItDoes": "Creates return orders for delivered products and records returned, received and rejected quantities and adjustments.",
      "prerequisites": "Order Management returns flows; return eligibility and return order configuration.",
      "limits": "Return authorization, receipt inspection, refund handoff and closed RMA credit memo generation require configuration and operational verification.",
      "relatedObjects": [
        "ReturnOrder",
        "ReturnOrderLineItem",
        "ReturnOrderItemAdjustment",
        "OrderItemSummaryChange",
        "ReturnOrderShare"
      ],
      "sourceIds": [
        "SRC-034",
        "SRC-035",
        "SRC-036",
        "SRC-117",
        "SRC-126",
        "SRC-127",
        "SRC-144"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-039",
        "US-056"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-038",
      "name": "Generate invoices and invoice lines",
      "primaryStageId": "STG-INVOICES",
      "route": "Configurable",
      "whatItDoes": "Creates invoices with invoice lines that record amounts owed for products, services or fees on an order.",
      "prerequisites": "Order Management invoicing setup and order data; invoice generation flow.",
      "limits": "Invoicing in B2B Commerce may be external; invoice generation and tax details require target-org verification.",
      "relatedObjects": [
        "Invoice",
        "InvoiceLine",
        "Order"
      ],
      "sourceIds": [
        "SRC-034",
        "SRC-036",
        "SRC-038",
        "SRC-121",
        "SRC-122",
        "SRC-123"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-040"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-039",
      "name": "Issue credit memos and apply credits",
      "primaryStageId": "STG-INVOICES",
      "route": "Configurable",
      "whatItDoes": "Creates credit memos for returns and refunds after an invoice is generated and records the amount available for allocation.",
      "prerequisites": "Order Management returns flows; managed RMA return order; generated invoice.",
      "limits": "Credit memo generation and refund initiation depend on RMA configuration; payment application and external finance reconciliation require verification.",
      "relatedObjects": [
        "CreditMemo",
        "CreditMemoLine",
        "CreditMemoInvApplication",
        "Invoice",
        "ReturnOrder",
        "ChangeOrder"
      ],
      "sourceIds": [
        "SRC-034",
        "SRC-035",
        "SRC-038",
        "SRC-117",
        "SRC-124",
        "SRC-125",
        "SRC-126",
        "SRC-127"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-041"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-040",
      "name": "Configure payment methods at checkout",
      "primaryStageId": "STG-PAYMENTS",
      "route": "Configurable",
      "whatItDoes": "Configures payment gateways and payment methods so authorized buyers can choose a payment method at checkout.",
      "prerequisites": "Payment provider account and credentials; checkout page components; Salesforce Payments or third-party payment service setup.",
      "limits": "Gateway availability, 3D Secure support and payment method behavior vary by provider and require org verification.",
      "relatedObjects": [
        "PaymentGateway",
        "PaymentMethod",
        "CardPaymentMethod",
        "OrderPaymentSummary",
        "PaymentGatewayLog"
      ],
      "sourceIds": [
        "SRC-019",
        "SRC-023",
        "SRC-101",
        "SRC-102"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-042"
      ],
      "screenIds": [
        "SCR-002"
      ]
    },
    {
      "id": "CAP-041",
      "name": "Authorize, capture and refund payments",
      "primaryStageId": "STG-PAYMENTS",
      "route": "Configurable",
      "whatItDoes": "Authorizes payment during checkout, records capture and refund transactions, and updates order payment summaries.",
      "prerequisites": "Checkout payment processing; configured gateway; Order Management payment flows.",
      "limits": "Capture timing, partial refunds and payment provider behavior require configuration and target-org verification.",
      "relatedObjects": [
        "PaymentAuthorization",
        "Payment",
        "PaymentAuthAdjustment",
        "Refund",
        "PaymentCredit",
        "OrderPaymentSummary"
      ],
      "sourceIds": [
        "SRC-019",
        "SRC-023",
        "SRC-034",
        "SRC-136",
        "SRC-137"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-043",
        "US-054"
      ],
      "screenIds": [
        "SCR-002"
      ]
    },
    {
      "id": "CAP-042",
      "name": "Process asynchronous payments and failures",
      "primaryStageId": "STG-PAYMENTS",
      "route": "Configurable",
      "whatItDoes": "Handles pending payment processing states, asynchronous status polling and gateway errors during checkout.",
      "prerequisites": "Asynchronous checkout and payment processing; polling or event handling; gateway configuration.",
      "limits": "Pending, failed or orphaned payment outcomes require operational monitoring and reconciliation; status polling returns 202 while processing and 200 when complete; not verified in the target org",
      "relatedObjects": [
        "Payment",
        "PaymentAuthorization",
        "PaymentGatewayLog",
        "OrderPaymentSummary"
      ],
      "sourceIds": [
        "SRC-013",
        "SRC-022",
        "SRC-023"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-044"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-043",
      "name": "Manage post-order cases for buyer issues",
      "primaryStageId": "STG-SERVICE",
      "route": "Configurable",
      "whatItDoes": "Records buyer post-order issues such as damaged products in cases linked to the customer and order context.",
      "prerequisites": "Salesforce Service setup; case assignment and buyer access; order data available to service users.",
      "limits": "Service entitlement and case features require Service Cloud configuration and licensing; object references from the DataModel workbook do not prove configured case process, permissions or org setup.",
      "relatedObjects": [
        "Case",
        "Order",
        "OrderItem",
        "Account",
        "Contact"
      ],
      "sourceIds": [
        "SRC-034",
        "SRC-036",
        "SRC-107",
        "SRC-112",
        "SRC-143"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-045",
        "US-068"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-044",
      "name": "Track assets, warranties and service entitlements",
      "primaryStageId": "STG-SERVICE",
      "route": "Configurable",
      "whatItDoes": "Associates purchased assets with warranty terms and customer service entitlements to determine support coverage.",
      "prerequisites": "Assets and warranty terms configured; service entitlement setup; product-to-warranty links.",
      "limits": "Warranty Lifecycle Management is a Manufacturing Cloud feature requiring separate licensing and enablement; service entitlements require Service Cloud setup; object references do not prove configured coverage rules or org setup.",
      "relatedObjects": [
        "Asset",
        "AssetWarranty",
        "WarrantyTerm",
        "ProductWarrantyTerm",
        "Entitlement",
        "EntitlementHistory"
      ],
      "sourceIds": [
        "SRC-034",
        "SRC-036",
        "SRC-105",
        "SRC-106",
        "SRC-108",
        "SRC-109",
        "SRC-110",
        "SRC-111",
        "SRC-112",
        "SRC-113",
        "SRC-114",
        "SRC-115"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-046"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-045",
      "name": "Monitor asynchronous order processing and exceptions",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Configurable",
      "whatItDoes": "Tracks asynchronous order and integration operations and records process exceptions for failed or stalled transactions.",
      "prerequisites": "Order Management asynchronous processing; platform events and process exception queues; monitoring and retry procedures.",
      "limits": "Retry automation and alerting require setup and operational testing; failure modes vary by integration.",
      "relatedObjects": [
        "AsyncOperationTracker",
        "AsyncOperationLog",
        "ProcessException",
        "Order"
      ],
      "sourceIds": [
        "SRC-034",
        "SRC-098",
        "SRC-099",
        "SRC-142"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-047"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-046",
      "name": "Audit order and setup changes with events and logs",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Configurable",
      "whatItDoes": "Uses change data capture events, order summary status events, change objects and Setup Audit Trail to support operational monitoring and auditing.",
      "prerequisites": "Change Data Capture and platform event subscriptions; Order Management change objects; Setup Audit Trail permissions.",
      "limits": "Change events are notifications rather than business records; Setup Audit Trail covers setup changes only; analytics retention and event delivery require verification; Setup Audit Trail retains setup entity records for 180 days.",
      "relatedObjects": [
        "OrderSummary",
        "OrderSummaryChange",
        "OrderItemSummaryChange",
        "OrderPaymentSummaryChange",
        "OrderSumStatusChangedEvent"
      ],
      "sourceIds": [
        "SRC-034",
        "SRC-138",
        "SRC-139",
        "SRC-140",
        "SRC-141"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-048"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-050",
      "name": "Exchange order items before or after fulfillment",
      "primaryStageId": "STG-RETURNS",
      "route": "License-gated",
      "whatItDoes": "Exchanges an order item for a replacement before fulfillment or after fulfillment with an RMA return.",
      "prerequisites": "Order Management with exchange flows configured; exchange flow template configured; eligible order items and replacement products.",
      "limits": "Even exchanges are same-value and pre-fulfillment only; RMA exchanges can be uneven and funds depend on return closure; buyer-facing LWR support must be verified.",
      "relatedObjects": [
        "OrderSummary",
        "Order",
        "ReturnOrder",
        "ChangeOrder"
      ],
      "sourceIds": [
        "SRC-035",
        "SRC-128",
        "SRC-129"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-049"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-051",
      "name": "Reship missing or lost order items",
      "primaryStageId": "STG-RETURNS",
      "route": "License-gated",
      "whatItDoes": "Creates a reship fulfillment order for missing or lost order items and ships them at no additional cost.",
      "prerequisites": "fulfilled order summary with eligible items; shipping address and fulfillment location.",
      "limits": "Only eligible items are listed for reshipment; buyer-facing entry and LWR support require verification.",
      "relatedObjects": [
        "OrderSummary",
        "FulfillmentOrder",
        "Shipment"
      ],
      "sourceIds": [
        "SRC-035",
        "SRC-130"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-050"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-052",
      "name": "Apply post-order discounts and price adjustments",
      "primaryStageId": "STG-SERVICE",
      "route": "License-gated",
      "whatItDoes": "Applies an amount or percentage discount to one or more eligible order items after checkout.",
      "prerequisites": "order summary with eligible items; discount reason.",
      "limits": "Discount creates change orders and updates order summary totals; not included in D2C Commerce; service-agent action, not a cart promotion.",
      "relatedObjects": [
        "OrderSummary",
        "OrderItemSummary",
        "ChangeOrder"
      ],
      "sourceIds": [
        "SRC-035",
        "SRC-131"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-051"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-053",
      "name": "Place assisted orders on behalf of a buyer",
      "primaryStageId": "STG-SERVICE",
      "route": "License-gated",
      "whatItDoes": "Lets a service agent create an order for a customer and generate a payment link for payment.",
      "prerequisites": "Order Management Growth or Connected Commerce license; Order on Behalf Of flow configured; customer account and buyer context; Payments setup for payment links.",
      "limits": "B2B orders require verifying buyer identity and selecting a buyer owner; multiple payment types and multiple delivery groups are unavailable; payment link requires authorization and reconciliation design.",
      "relatedObjects": [
        "Order",
        "Account",
        "Cart",
        "PaymentLink"
      ],
      "sourceIds": [
        "SRC-035",
        "SRC-132",
        "SRC-133",
        "SRC-134"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-052"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-054",
      "name": "Install Commerce Analytics dashboards and reports",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Configurable",
      "whatItDoes": "Installs the preconfigured Commerce Analytics dashboards and Lightning reports from Commerce Setup Assistant and opens them from the store Insights menu.",
      "prerequisites": "Commerce store; Commerce Setup Assistant; Dashboards and Reports available under Additional Setup; permissions to install and view reports.",
      "limits": "Installation steps are documented only; supported editions, permissions and report availability must be verified in the target org.",
      "relatedObjects": [
        "Commerce Setup Assistant",
        "Business Overview Dashboard",
        "Commerce Orders Dashboard",
        "Commerce Payments Dashboard",
        "Commerce Promotions Dashboard",
        "Commerce Finance Dashboard",
        "Lightning reports"
      ],
      "sourceIds": [
        "SRC-145",
        "SRC-146"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-058"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-055",
      "name": "Interpret Commerce Analytics business, order and promotion dashboards",
      "primaryStageId": "STG-OPERATIONS",
      "route": "OOTB",
      "whatItDoes": "Uses the preconfigured Business Overview, Commerce Orders and Commerce Promotions dashboards and their Lightning reports to monitor key store metrics, order volume, fulfillment efficiency, returns, refunds and promotional effectiveness.",
      "prerequisites": "Commerce Analytics dashboards installed; store Insights access; report viewer access.",
      "limits": "The cited pages describe dashboards at a summary level and do not list every report or metric; metric definitions and org data must be verified.",
      "relatedObjects": [
        "Business Overview Dashboard",
        "Commerce Orders Dashboard",
        "Commerce Promotions Dashboard",
        "Lightning reports"
      ],
      "sourceIds": [
        "SRC-145",
        "SRC-146"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-059"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-056",
      "name": "Interpret revenue, payments and finance dashboards",
      "primaryStageId": "STG-OPERATIONS",
      "route": "OOTB",
      "whatItDoes": "Uses the preconfigured Commerce Analytics Commerce Payments and Commerce Finance dashboards to monitor payment processing, revenue and overall financial well-being.",
      "prerequisites": "Commerce Analytics dashboards installed; Finance persona access to the relevant reports.",
      "limits": "Revenue, payment and finance metric definitions are not detailed on the cited page; org permissions and report contents must be verified.",
      "relatedObjects": [
        "Commerce Payments Dashboard",
        "Commerce Finance Dashboard",
        "Lightning reports"
      ],
      "sourceIds": [
        "SRC-145",
        "SRC-146"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-060"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-057",
      "name": "Set up Data 360 for B2B Commerce and install Intelligence Analytics",
      "primaryStageId": "STG-OPERATIONS",
      "route": "License-gated",
      "whatItDoes": "Connects B2B Commerce data with Data 360, assigns stores to a data space and installs the Intelligence Analytics dashboards from Commerce Setup Assistant.",
      "prerequisites": "Data 360 for B2B Commerce setup; Commerce Setup Assistant; matching data space in Experience Builder and Commerce Setup Assistant; Data 360 Admin, Commerce Intelligence Admin and Einstein Analytics Admin permission sets; store publish after setup.",
      "limits": "The integration process can take up to 60 minutes; once a store is assigned to a data space, you can't unassign it; connecting engagement or inventory data overrides dashboard customizations; Data 360 entitlement and org setup must be verified.",
      "relatedObjects": [
        "Data 360",
        "Commerce Setup Assistant",
        "Intelligence Analytics dashboards",
        "Data 360 Admin permission set",
        "Commerce Intelligence Admin permission set",
        "Einstein Analytics Admin permission set"
      ],
      "sourceIds": [
        "SRC-148",
        "SRC-149"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-061"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-058",
      "name": "View Advanced Insights Overview and Shopper Intelligence dashboards",
      "primaryStageId": "STG-OPERATIONS",
      "route": "License-gated",
      "whatItDoes": "Views the Data 360 powered Advanced Insights Overview dashboard for goal and action insights by store and the Shopper Intelligence dashboard for active, at-risk and churned customer behavior.",
      "prerequisites": "Data 360 for B2B Commerce configured; Intelligence Analytics dashboards installed; access to Analytics dashboards.",
      "limits": "The cited page gives dashboard descriptions only; data freshness, calculated insight definitions and org access must be verified.",
      "relatedObjects": [
        "Advanced Insights Overview Dashboard",
        "Shopper Intelligence Analytics Dashboard for B2B Stores",
        "Data 360"
      ],
      "sourceIds": [
        "SRC-147",
        "SRC-148"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-062"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-059",
      "name": "View Inventory, Product and Search Intelligence dashboards",
      "primaryStageId": "STG-OPERATIONS",
      "route": "License-gated",
      "whatItDoes": "Uses the Data 360 powered Inventory Intelligence, Product Intelligence and Search Intelligence dashboards to review inventory levels, top-selling and low-selling products, search terms with no results, click-through rates and search trends.",
      "prerequisites": "Data 360 for B2B Commerce configured; Intelligence Analytics dashboards installed; Salesforce Omnichannel Inventory for Inventory Intelligence; site engagement data sharing for Search Intelligence where required.",
      "limits": "Inventory Intelligence uses Salesforce Omnichannel Inventory and the Omnichannel Inventory dashboard is supported only on the home org; search and shopper engagement data require consent and site data sharing; metric definitions and availability must be verified.",
      "relatedObjects": [
        "Inventory Intelligence Analytics Dashboard",
        "Product Intelligence Analytics Dashboard",
        "Search Intelligence Analytics Dashboard for B2B Stores",
        "Data 360",
        "Omnichannel Inventory"
      ],
      "sourceIds": [
        "SRC-147",
        "SRC-149"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-063"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-060",
      "name": "Discover products with the guided shopping agent",
      "primaryStageId": "STG-CATALOG",
      "route": "License-gated",
      "whatItDoes": "Uses the Guided Shopping Agent in a B2B store to help buyers discover products and view product details in a conversational messaging channel.",
      "prerequisites": "Agentforce for Guided Shopping for B2B Commerce entitlement; B2B guided shopping agent created from the Agentforce for Guided Shopping - B2B template; messaging channel configured; Commerce Customer Verification subagent updated with the store ID and store URL; store domain added as a trusted site.",
      "limits": "Documentation only; availability and behavior depend on org entitlements and configuration; the Commerce Product Details subagent doesn't support custom branding; agent data masking is disabled and usage consumes Einstein Requests and possibly Data 360 credits.",
      "relatedObjects": [
        "Agent",
        "AgentTopic",
        "Product2"
      ],
      "sourceIds": [
        "SRC-044",
        "SRC-150",
        "SRC-151",
        "SRC-152"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-064"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-061",
      "name": "Reorder past orders into the cart with the guided shopping agent",
      "primaryStageId": "STG-CART",
      "route": "License-gated",
      "whatItDoes": "Lets a buyer ask the Guided Shopping Agent to reorder a previous order, with the agent adding products to the cart and presenting a cart URL.",
      "prerequisites": "Agentforce Guided Shopping Agent configured; buyer identified through the Commerce Customer Verification subagent; Commerce Order and Commerce Cart Management subagents available; standard Add Order to Cart action available.",
      "limits": "Documentation only; the Commerce Cart Management subagent supports only simple products; qualification rules and localization on Lightning web components aren't supported by the agent; the cited reorder flow adds products to the cart and presents a cart URL; availability depends on org entitlements and configuration; usage consumes Einstein Requests and possibly Data 360 credits.",
      "relatedObjects": [
        "Agent",
        "AgentTopic",
        "WebCart",
        "CartItem",
        "Order"
      ],
      "sourceIds": [
        "SRC-043",
        "SRC-044",
        "SRC-150",
        "SRC-151",
        "SRC-152"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-066",
        "US-075"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-062",
      "name": "Look up order status with the guided shopping agent",
      "primaryStageId": "STG-ORDERCAPTURE",
      "route": "License-gated",
      "whatItDoes": "Lets a buyer ask the Guided Shopping Agent to look up an existing order and returns order status with an order URL.",
      "prerequisites": "Agentforce Guided Shopping Agent configured; buyer identified through the Commerce Customer Verification subagent; Commerce Order subagent configured with the store URL and order summary URL; standard Look Up Order Summary for Commerce action available.",
      "limits": "Documentation only; the Commerce Order subagent must be configured with the store URL and order summary URL; the cited order lookup flow returns order status and an order URL; availability depends on org entitlements and configuration; usage consumes Einstein Requests and possibly Data 360 credits.",
      "relatedObjects": [
        "Agent",
        "AgentTopic",
        "Order",
        "OrderSummary"
      ],
      "sourceIds": [
        "SRC-043",
        "SRC-044",
        "SRC-150",
        "SRC-151",
        "SRC-152"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-067"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-063",
      "name": "Create a guided shopping agent for a B2B store",
      "primaryStageId": "STG-OPERATIONS",
      "route": "License-gated",
      "whatItDoes": "Creates a B2B guided shopping agent from the Agentforce for Guided Shopping - B2B template with its standard subagents, then configures its messaging channel, store URLs and trusted site.",
      "prerequisites": "Agentforce Studio; Agentforce for Guided Shopping - B2B template; a user selected for the agent; Messaging Settings enabled with an Enhanced Chat channel; store webstore ID and store URL; store domain added as a trusted site.",
      "limits": "Documentation only; agent creation requires entitlements and configuration that aren't verified in the target org; the Commerce Product Details subagent doesn't support custom branding; the Commerce Cart Management subagent supports only simple products; qualification rules and localization on Lightning web components aren't supported by the agent; data masking is disabled for agents.",
      "relatedObjects": [
        "Agent",
        "AgentTopic",
        "MessagingChannel"
      ],
      "sourceIds": [
        "SRC-044",
        "SRC-150",
        "SRC-151",
        "SRC-152"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-078"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-064",
      "name": "Author subagents with instructions and actions",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Build workflow",
      "whatItDoes": "Defines subagents with a name, description, reasoning instructions, reasoning actions and agent actions, and resolves reasoning instructions in order to build the prompt sent to the language model.",
      "prerequisites": "Agentforce agent in Agentforce Studio or Builder; subagents added or customized; reasoning actions and agent actions configured; Enterprise, Performance, Unlimited or Developer Edition with the required agent-type add-on licenses.",
      "limits": "Documentation only; agent topics are renamed subagents beginning April 2026 with no change in functionality; reasoning instructions resolve top to bottom before reasoning and transitions can redirect the conversation before any reasoning occurs; available subagents and actions depend on org configuration and add-on licenses.",
      "relatedObjects": [
        "Agent",
        "AgentTopic",
        "AgentAction",
        "PromptTemplate"
      ],
      "sourceIds": [
        "SRC-154",
        "SRC-155"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-079"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-065",
      "name": "Control Agent Script flow and subagent transitions",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Build workflow",
      "whatItDoes": "Controls Agent Script execution from the start_agent router through subagent reasoning, one-way transitions and before_reasoning or after_reasoning blocks.",
      "prerequisites": "Agent Script agent; subagent instructions and actions; Agentforce Studio or Builder; configured reasoning actions and transition utilities.",
      "limits": "Documentation only; transitions are one-way and discard the previous subagent's prompt; after_reasoning doesn't run when a subagent transitions away; before_reasoning and after_reasoning aren't supported with all subagent model configurations; transition behavior and latency depend on agent configuration and must be validated in the target org.",
      "relatedObjects": [
        "Agent",
        "AgentTopic",
        "AgentAction"
      ],
      "sourceIds": [
        "SRC-157",
        "SRC-158",
        "SRC-159"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-079"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-066",
      "name": "Create custom agent actions with Flow, Apex or prompts",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Build workflow",
      "whatItDoes": "Creates custom agent actions from the asset library or within an agent using flows, Apex (including Apex REST, invocable methods and named queries) or prompt templates as the reference action, and configures inputs, outputs, loading text and user confirmation.",
      "prerequisites": "Manage AI Agents permission and permissions required for the agent type; Manage Flow to create or modify flows; Prompt Template Manager to create or modify prompt templates; Agentforce agent in draft state; Apex REST and Apex controller actions require the class, OpenAPI document and metadata deployed to the API catalog.",
      "limits": "Documentation only; action access depends on the permissions, field-level security and sharing of the referenced flow or Apex; changes require a draft agent; at least one output must be used and when all outputs are hidden the agent summarizes them in natural language; custom actions created in an agent version aren't available in the asset library.",
      "relatedObjects": [
        "Agent",
        "AgentTopic",
        "AgentAction",
        "Flow",
        "ApexClass",
        "PromptTemplate"
      ],
      "sourceIds": [
        "SRC-042",
        "SRC-160"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-068",
        "US-075"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-067",
      "name": "Connect agent actions to external services or MuleSoft APIs",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Build integration",
      "whatItDoes": "Lets a custom agent action call external services or MuleSoft APIs and expose the response as action inputs and outputs.",
      "prerequisites": "Custom agent action; external service or MuleSoft API configured; Manage AI Agents permission and permissions for the referenced functionality; draft agent state.",
      "limits": "Documentation only; access to the custom action depends on the permissions, field-level security and sharing of the referenced functionality; external service and MuleSoft API availability and security boundaries require target-org verification.",
      "relatedObjects": [
        "AgentAction",
        "ExternalService"
      ],
      "sourceIds": [
        "SRC-160"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-080"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-068",
      "name": "Enhance agent action responses with custom UI and citations",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Build workflow",
      "whatItDoes": "Extends custom actions with custom Lightning Web Components, Lightning types, global copy and Apex citations for knowledge articles, PDF data and external URLs.",
      "prerequisites": "Custom agent action; Apex classes and metadata; OpenAPI document and API catalog deployment for API-based actions; Agentforce Builder.",
      "limits": "Documentation only; action availability and security boundaries require org verification; citations show source URLs in agent responses when configured, even if the domain isn't in trusted URLs; custom UI and citation behavior depend on the target org.",
      "relatedObjects": [
        "AgentAction",
        "ApexClass"
      ],
      "sourceIds": [
        "SRC-042",
        "SRC-156"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-081"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-069",
      "name": "Use standard agent actions",
      "primaryStageId": "STG-OPERATIONS",
      "route": "OOTB",
      "whatItDoes": "Uses the standard action catalog included with agents, including Agentforce Platform actions and B2B Commerce actions such as Add Order to Cart and Look Up Order Summary for Commerce.",
      "prerequisites": "Permission to access Agentforce; add-on licenses or permissions for standard actions built for specific clouds or products; required per-user subscriptions for certain actions.",
      "limits": "Documentation only; some standard actions are beta; some standard actions require an additional license or permission and per-user add-on subscriptions, which aren't technically enforced yet but will be; presence in documentation doesn't prove enablement in the target org; using standard actions consumes Einstein Requests if enabled and used.",
      "relatedObjects": [
        "AgentAction"
      ],
      "sourceIds": [
        "SRC-043",
        "SRC-156"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-082"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-070",
      "name": "Require user confirmation before agent actions change records",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Configurable",
      "whatItDoes": "Lets an agent action that makes a change to a record require user confirmation before the change executes.",
      "prerequisites": "Custom agent action; Require user confirmation enabled in the action settings.",
      "limits": "Documentation only; the setting applies to actions that make a change to a record; behavior must be verified in the target org.",
      "relatedObjects": [
        "AgentAction"
      ],
      "sourceIds": [
        "SRC-160"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-068",
        "US-076"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-071",
      "name": "Apply Einstein Trust Layer and Agentforce guardrails",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Configurable",
      "whatItDoes": "Uses Einstein Trust Layer and Agentforce guardrails for zero-data retention, dynamic grounding, prompt defense, toxicity detection, audit and feedback, instruction adherence, trusted URLs and Salesforce access controls.",
      "prerequisites": "Generative AI features enabled; Einstein Trust Layer setup; org settings for guardrails and trusted URLs; appropriate Agentforce permissions.",
      "limits": "Documentation only; pattern-based and field-based data masking is disabled for agents and for prompt templates invoked through agent actions; unapproved URLs are replaced with URL_Redacted; Trust Layer services and configuration depend on enabled generative AI features and org settings; pattern-based detection can't guarantee complete accuracy.",
      "relatedObjects": [
        "Agent",
        "PromptTemplate"
      ],
      "sourceIds": [
        "SRC-156",
        "SRC-184",
        "SRC-185",
        "SRC-186"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-083"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-072",
      "name": "Test agents and prompt templates in Agentforce Testing Center",
      "primaryStageId": "STG-OPERATIONS",
      "route": "License-gated",
      "whatItDoes": "Runs batch tests of agents and prompt templates for response accuracy, subagent and action recognition, knowledge retrieval and quality metrics such as completeness, coherence, conciseness, latency and instruction adherence.",
      "prerequisites": "Agentforce editions and add-on licenses; Testing Center access in Agentforce Studio or Setup; generated or uploaded test scenarios.",
      "limits": "Documentation only; testing agents can modify CRM data, so Testing Center should be used only in a sandbox environment; availability depends on edition and add-on licenses; reported tools and metrics depend on enabled features and permissions in the target org.",
      "relatedObjects": [
        "Agent",
        "PromptTemplate"
      ],
      "sourceIds": [
        "SRC-161",
        "SRC-163"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-084"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-073",
      "name": "Monitor agent performance with Agentforce Observability",
      "primaryStageId": "STG-OPERATIONS",
      "route": "License-gated",
      "whatItDoes": "Monitors agent performance with Agent Analytics, session tracing, intent clustering and tagging, session and intent views and Agent Health alerts.",
      "prerequisites": "Agentforce Observability available in Enterprise, Performance or Unlimited Editions with Salesforce Foundations or Agentforce 1 Edition; add-on licenses vary by agent type; Session Tracing and other observability toggles enabled from Setup.",
      "limits": "Documentation only; availability depends on edition and add-on licenses; Session Tracing must be enabled before other observability tools have data; reported tools and metrics depend on enabled features and permissions in the target org; observability uses the Analytics Foundation data model.",
      "relatedObjects": [
        "Agent",
        "Dashboard"
      ],
      "sourceIds": [
        "SRC-162",
        "SRC-163"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-085"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-074",
      "name": "Create and ground prompt templates in Prompt Builder",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Build workflow",
      "whatItDoes": "Creates reusable prompt templates in Prompt Builder and grounds them with CRM merge fields, flows, Apex, Data 360 data model objects, related lists and data graphs; template-triggered prompt flows add logic and retrieve Data 360 objects.",
      "prerequisites": "Prompt Builder available with Einstein for Platform, Einstein or Agentforce for Sales or Service add-on or Agentforce Foundations; Prompt Template Manager or Customize Application permission; Data Cloud permission for retrievers; flow and Apex inputs that match the prompt template inputs.",
      "limits": "Documentation only; flow inputs are all required and Apex inputs are optional unless marked required; changing flow or Apex inputs can break the prompt template; data graphs must match supported object inputs and don't support DMO template inputs, lookup fields or subgraphs; available prompt template types and grounding behavior depend on org configuration.",
      "relatedObjects": [
        "PromptTemplate",
        "DataModelObject",
        "DataGraph",
        "Flow",
        "ApexClass"
      ],
      "sourceIds": [
        "SRC-164",
        "SRC-165",
        "SRC-166",
        "SRC-167"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-075"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-075",
      "name": "Connect and ingest data into Data 360",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Build integration",
      "whatItDoes": "Connects external and Salesforce data sources to Data 360 with connectors, SDKs, the Ingestion API, MuleSoft or third-party integrations and creates data streams that ingest source data into data lake objects.",
      "prerequisites": "Data 360 entitlement; connector or source setup; data space; data stream mapping to data lake objects and data model objects.",
      "limits": "Documentation only; connector availability and release status vary and must be confirmed for the target org; refresh behavior depends on connector type; data ingestion and Data 360 data streams consume credits; connectors still use Data Cloud naming in places.",
      "relatedObjects": [
        "DataStream",
        "DataLakeObject",
        "DataModelObject"
      ],
      "sourceIds": [
        "SRC-045",
        "SRC-168",
        "SRC-169",
        "SRC-174"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-069",
        "US-077"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-076",
      "name": "Integrate and query Data 360 with APIs and SDKs",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Build integration",
      "whatItDoes": "Uses the Data 360 API, Connect API and SDKs to integrate data, run queries and access profiles, calculated insights, identity resolution rulesets, data source records and metadata.",
      "prerequisites": "Data 360 tenant; API and SDK access; Connect API uses Apex classes for a subset of operations; org entitlements and setup.",
      "limits": "Documentation only; the Data 360 API is tenant-specific and Connect API is part of the Salesforce Platform; API access, authentication and limits must be verified in the target org; Data 360 availability remains unverified.",
      "relatedObjects": [
        "DataModelObject",
        "CalculatedInsight",
        "IdentityResolutionRuleset",
        "DataStream"
      ],
      "sourceIds": [
        "SRC-045",
        "SRC-169"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-086"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-077",
      "name": "Model and customize data with Data 360 DMOs",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Configurable",
      "whatItDoes": "Views, creates, edits and relates data model objects (DMOs) to organize harmonized data for segmentation and activation, including mapping data lake object fields to a DMO.",
      "prerequisites": "Data 360 data space; data lake objects and data streams; access to the Data 360 data model.",
      "limits": "Documentation only; a DMO category can change only from Profile to Other or Other to Profile and only when the object isn't used in segmentation or activation; DMO relationships are one-to-one or many-to-one; DMO changes must be verified in the target org.",
      "relatedObjects": [
        "DataModelObject",
        "DataLakeObject",
        "DataGraph"
      ],
      "sourceIds": [
        "SRC-045",
        "SRC-171"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-069"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-078",
      "name": "Unify profiles with Data 360 identity resolution",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Configurable",
      "whatItDoes": "Runs identity resolution rulesets on source profile data to generate unified profiles across source records, including real-time identity resolution.",
      "prerequisites": "Data 360 source profile data; data model objects; identity resolution ruleset; unified profile data space.",
      "limits": "Documentation only; unified profiles are not golden records and don't pick winning values or override source data; rulesets process as frequently as every 60 minutes to 24 hours depending on the data source; identity resolution consumes credits.",
      "relatedObjects": [
        "UnifiedProfile",
        "IdentityResolutionRuleset",
        "DataModelObject"
      ],
      "sourceIds": [
        "SRC-045",
        "SRC-170"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-069"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-079",
      "name": "Define calculated, streaming and real-time insights",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Configurable",
      "whatItDoes": "Defines and calculates calculated, streaming and real-time insights as multidimensional metrics on Data 360 data for segmentation, activation and analysis.",
      "prerequisites": "Data 360 data; data model objects; calculated insight or streaming data sources; visual builder or SQL authoring; permissions.",
      "limits": "Documentation only; streaming insights aren't supported in segmentation and activation; real-time insights require a real-time data graph; insights consume Data 360 credits; metric definitions and recompute behavior must be verified.",
      "relatedObjects": [
        "CalculatedInsight",
        "DataModelObject",
        "DataGraph"
      ],
      "sourceIds": [
        "SRC-045",
        "SRC-172"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-071"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-080",
      "name": "Create and activate Data 360 segments",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Configurable",
      "whatItDoes": "Creates standard, real-time, waterfall and dynamic segments on data model objects and publishes them to activation targets on a schedule or on demand.",
      "prerequisites": "Data 360 data model; data model objects; activation targets; permissions to create and publish segments.",
      "limits": "Documentation only; composite keys require manual queries because Segment Canvas joins on a single field; real-time segments can't use exclusion criteria or nested batch segments and don't support segment counts or manual publish; segmentation consumes Data 360 credits.",
      "relatedObjects": [
        "Segment",
        "DataModelObject",
        "ActivationTarget"
      ],
      "sourceIds": [
        "SRC-173"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-087"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-081",
      "name": "Create, connect and activate predictive models",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Configurable",
      "whatItDoes": "Creates predictive models in Data 360 with clicks or templates for clustering, forecasting, sentiment analysis and topic classification, connects external models and activates models for inference.",
      "prerequisites": "Data 360; AI Models (formerly Einstein Studio); training data; model activation before use.",
      "limits": "Documentation only; the cited page uses both Einstein Studio and AI Models names; model availability depends on activation and permissions; predictive model monitoring is needed to maintain accuracy and detect data quality or connectivity issues.",
      "relatedObjects": [
        "PredictiveModel",
        "DataModelObject"
      ],
      "sourceIds": [
        "SRC-175"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-073"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-082",
      "name": "Consume predictions, prescriptions and top predictors",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Build workflow",
      "whatItDoes": "Uses activated predictive models to get predictions, prescriptions and top predictors on demand, in batches or in streams through flows, prediction jobs, batch data transforms, agents, prompt templates, Apex and REST.",
      "prerequisites": "Activated predictive model; Data 360; Flow, Apex or REST access; model permissions.",
      "limits": "Documentation only; model availability depends on activation and permissions; inference usage consumes Data 360 credits; predictive outputs must be verified in the target org.",
      "relatedObjects": [
        "PredictiveModel",
        "DataModelObject",
        "Flow"
      ],
      "sourceIds": [
        "SRC-176",
        "SRC-187"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-073"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-083",
      "name": "Trigger flows from Data 360 data changes",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Build workflow",
      "whatItDoes": "Creates Data Cloud-triggered flows that run when a new or changed record in a mapped DMO, calculated insight object or accelerated external object meets the start conditions.",
      "prerequisites": "Flow; DMO mapped as part of a data stream; calculated insight object or accelerated BYOL external object; Flow and Data 360 permissions such as Manage Flow, View Setup, View All Data, Data Cloud User and read access to DMOs and calculated insight objects.",
      "limits": "Documentation only; triggered flows ignore existing records and don't run on flow activation or DMO mapping; data stream refresh, connector or ingestion API loads trigger only when they produce a qualifying record change; non-accelerated BYOL external objects can't trigger; data volume, flow complexity and refresh schedule can delay the flow.",
      "relatedObjects": [
        "Flow",
        "DataModelObject",
        "CalculatedInsight"
      ],
      "sourceIds": [
        "SRC-177"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-074"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-084",
      "name": "Send Data 360 events to targets with data actions",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Build integration",
      "whatItDoes": "Creates data actions that monitor data model object and calculated insight object changes and send events to Salesforce Platform Event, Marketing Cloud Engagement, Webhook or Amazon Kinesis targets.",
      "prerequisites": "Data 360; data action target created for the chosen target type; data action conditions; target-specific setup such as webhook secret key or Kinesis stream.",
      "limits": "Documentation only; data action targets created by an integration user are read-only and can't be edited, disabled or deleted; delivery to external subscribers is subject to Data 360 delivery allocation limits; data actions and streaming usage consume Data 360 credits; target behavior must be verified.",
      "relatedObjects": [
        "DataAction",
        "DataActionTarget",
        "DataModelObject",
        "CalculatedInsight"
      ],
      "sourceIds": [
        "SRC-178",
        "SRC-179"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-077"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-085",
      "name": "Package and deploy Data 360 metadata with data kits",
      "primaryStageId": "STG-OPERATIONS",
      "route": "Configurable",
      "whatItDoes": "Packages Data 360 metadata such as data streams, batch data transforms, calculated insights and data graphs in standard or DevOps data kits and deploys them to a target org data space.",
      "prerequisites": "Data 360; Data Cloud Architect permission set to deploy components; managed package for a standard data kit; matching project, database, dataset, schema and table names; deployment sequence defined in the publisher org.",
      "limits": "Documentation only; deployment follows the publisher-defined order and stops on failure; source and target project, database, dataset, schema and table names must match or deployment fails; standard data kits deploy to any data space while DevOps data kits deploy only to the same data space; deployment must be verified in the target org.",
      "relatedObjects": [
        "DataKit",
        "DataStream",
        "DataModelObject",
        "CalculatedInsight",
        "DataGraph"
      ],
      "sourceIds": [
        "SRC-180",
        "SRC-181"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-088"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-086",
      "name": "Build Tableau Next analytics on Data 360",
      "primaryStageId": "STG-OPERATIONS",
      "route": "License-gated",
      "whatItDoes": "Uses Data 360 as the unified data layer and Tableau Semantics as the semantic layer to build Tableau Next workspaces, visualizations and dashboards and ask questions with conversational analytics.",
      "prerequisites": "Tableau Next, Tableau Semantics and Data 360 licenses and setup; Tableau Next Platform Analyst permission set; semantic models; data space; Data Cloud Architect permission set and change set permissions for data kit deployment.",
      "limits": "Documentation only; Tableau Next and Data 360 integration depends on enabled licenses and setup; Tableau Next assets deploy from a DevOps data kit in the order semantic models, workspaces, visualizations and dashboards; deployment fails if the publishing sequence isn't updated and preview sandbox release version rules apply.",
      "relatedObjects": [
        "SemanticModel",
        "Workspace",
        "Visualization",
        "Dashboard"
      ],
      "sourceIds": [
        "SRC-182",
        "SRC-183"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-072"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-087",
      "name": "Track Data 360 credit consumption",
      "primaryStageId": "STG-OPERATIONS",
      "route": "License-gated",
      "whatItDoes": "Monitors Data 360 usage in Digital Wallet and maps consumed usage types to Data Services credits or Flex Credits based on the org's license and contract.",
      "prerequisites": "Data 360 license and contract; Digital Wallet access; review of the org's licenses and consumption card.",
      "limits": "Documentation only; billing depends on the org's license and contract; credits before and after February 24, 2026 use different models; Flex Credit multipliers and volume tiers aren't verified; Data 360 Profiles licenses unmeter some usage types; actual rates must be confirmed in the contract.",
      "relatedObjects": [
        "DataSpace"
      ],
      "sourceIds": [
        "SRC-187",
        "SRC-188"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-089"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-088",
      "name": "Enable Commerce Einstein for storefront personalization",
      "primaryStageId": "STG-CATALOG",
      "route": "Configurable",
      "whatItDoes": "Enables Commerce Einstein so merchandisers can turn on storefront activity tracking, turn on semantic search and configure Einstein recommendations.",
      "prerequisites": "Commerce Einstein enabled; Content Security Policy trusted site added for the Commerce Einstein domain before turning on storefront activity tracking and semantic search; shopper cookies and session storage allowed as required.",
      "limits": "Documentation only; deployment can take up to 24 hours; catalog changes are sent to Commerce Einstein every 7 days by default and manual reindexing can take up to 24 hours; storefront activity tracking uses cookies and session storage; functionality and data use must be verified in the target org.",
      "relatedObjects": [
        "WebStore",
        "Product2",
        "WebCart"
      ],
      "sourceIds": [
        "SRC-189",
        "SRC-192"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-065"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-089",
      "name": "Show product recommendations on B2B store pages",
      "primaryStageId": "STG-CATALOG",
      "route": "Configurable",
      "whatItDoes": "Adds a Carousel component with the Product Recommendations data source to B2B store pages and configures the source, recommender type and minimum product count.",
      "prerequisites": "Commerce Einstein enabled; Experience Builder; Carousel and Product Card components; source and recommender selected for the page; store published.",
      "limits": "Documentation only; recommendations rely on shopper activity data and may not appear or may show fallback recommendations when data is insufficient; available recommenders depend on the selected source and page configuration; the default Hide Fewer Than value is 1; feature availability depends on store configuration.",
      "relatedObjects": [
        "WebStore",
        "Product2",
        "WebCart"
      ],
      "sourceIds": [
        "SRC-189",
        "SRC-190",
        "SRC-191",
        "SRC-192"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-065"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-090",
      "name": "Generate account briefs and interaction summaries with Agentforce Account Management",
      "primaryStageId": "STG-OPERATIONS",
      "route": "License-gated",
      "whatItDoes": "Uses Agentforce Account Management to research accounts, create account briefs for meetings, summarize recent calls, emails and notes, and recommend next steps.",
      "prerequisites": "Agentforce Account Management available with Agentforce for Sales or Agentforce for an Industry add-on or Agentforce 1 Sales or Industry Edition; each user requires the add-on to access the actions; internal data such as opportunities, service cases, contacts and account plans and external web data.",
      "limits": "Documentation only; the cited page describes account briefs and interaction summaries rather than a separately named talking points feature; required add-on licenses vary and must be verified in the target org; notifications for account field updates aren't available in Slack.",
      "relatedObjects": [
        "Account",
        "Opportunity",
        "Case",
        "Contact"
      ],
      "sourceIds": [
        "SRC-153"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-070"
      ],
      "screenIds": []
    },
    {
      "id": "CAP-091",
      "name": "Suggest and apply account field updates with Agentforce Account Management",
      "primaryStageId": "STG-OPERATIONS",
      "route": "License-gated",
      "whatItDoes": "Uses Agentforce Account Management to keep account text fields current from recent notes, calls and emails, with automatic updates or suggestions that a user can accept, decline or edit.",
      "prerequisites": "Agentforce Account Management add-on; admin setup for each field to update automatically or require review; Account Intelligence view.",
      "limits": "Documentation only; the page describes field update suggestions and automatic updates in the Account Intelligence view; notifications for account field updates aren't available in Slack; behavior and permissions must be verified in the target org.",
      "relatedObjects": [
        "Account",
        "Opportunity",
        "Case",
        "Contact"
      ],
      "sourceIds": [
        "SRC-153"
      ],
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "storyIds": [
        "US-090"
      ],
      "screenIds": []
    }
  ],
  "stories": [
    {
      "id": "US-001",
      "title": "Choose a permitted product quantity",
      "stageId": "STG-CART",
      "capabilityIds": [
        "CAP-005"
      ],
      "screenIds": [
        "SCR-001",
        "SCR-015"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to select a permitted product quantity",
      "soThat": "I can prepare a valid order",
      "scope": "Standard quantity rule setup on a simple product or variation. Shows minimum, maximum and increment and prevents adding an invalid quantity.",
      "outOfScope": "Unit conversion, clinical limits, cross order quota, custom or headless cart enforcement and pricing beyond the standard cart component.",
      "route": "Configurable",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to select a permitted product quantity, so that I can prepare a valid order.",
      "acceptanceCriteriaIds": [
        "US-001-AC-01",
        "US-001-AC-02"
      ],
      "docRefs": [
        "SRC-001",
        "SRC-004"
      ],
      "dataEntityIds": [
        "J002",
        "J006",
        "J007",
        "J013",
        "J017",
        "J016",
        "J129"
      ]
    },
    {
      "id": "US-002",
      "title": "Review, update and remove cart lines",
      "stageId": "STG-CART",
      "capabilityIds": [
        "CAP-005"
      ],
      "screenIds": [
        "SCR-001"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to review, update and remove cart lines",
      "soThat": "my cart contains the intended products and quantities",
      "scope": "Standard cart component for an authorized buyer. Reviews cart lines and subtotal, applies a valid quantity change, removes a line and shows the empty cart state when the last line is removed.",
      "outOfScope": "Guest quick order, wishlist transfer, promotions and coupons, saved carts and pricing beyond the standard cart component.",
      "route": "Configurable",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to review, update and remove cart lines, so that my cart contains the intended products and quantities.",
      "acceptanceCriteriaIds": [
        "US-002-AC-01",
        "US-002-AC-02",
        "US-002-AC-03",
        "US-002-AC-04"
      ],
      "docRefs": [
        "SRC-002",
        "SRC-004"
      ],
      "dataEntityIds": [
        "J002",
        "J006",
        "J007",
        "J013",
        "J017"
      ]
    },
    {
      "id": "US-003",
      "title": "Submit a purchase order checkout",
      "stageId": "STG-CART",
      "capabilityIds": [
        "CAP-006"
      ],
      "screenIds": [
        "SCR-002",
        "SCR-003"
      ],
      "personaId": "PER-BUYER",
      "asA": "an authorized hospital buyer",
      "iWant": "to submit an order with a purchase order reference",
      "soThat": "I can receive a confirmation reference for replenishment",
      "scope": "Standard purchase order component for one authorized buyer and account. Captures a purchase order reference, shows recalculated charges, submits the order and displays a confirmation reference.",
      "outOfScope": "Invoicing, credit approval, payment collection and gateway configuration; guest checkout; order changes after submission.",
      "route": "Configurable",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an authorized hospital buyer, I want to submit an order with a purchase order reference, so that I can receive a confirmation reference for replenishment.",
      "acceptanceCriteriaIds": [
        "US-003-AC-01",
        "US-003-AC-02",
        "US-003-AC-03"
      ],
      "docRefs": [
        "SRC-002",
        "SRC-003"
      ],
      "dataEntityIds": [
        "J002",
        "J003",
        "J004",
        "J005",
        "J006",
        "J007",
        "J090",
        "J103"
      ]
    },
    {
      "id": "US-004",
      "title": "Enable a business or person account as a buyer account",
      "stageId": "STG-ACCESS",
      "capabilityIds": [
        "CAP-007"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to enable a business or person account as a buyer account",
      "soThat": "authorized contacts can access the store as buyer users",
      "scope": "Enable an existing business account or person account as a buyer account and create buyer users from its contacts.",
      "outOfScope": "Disabling a buyer account and its removal of buyer group associations; target org role and permission verification; self registration, login and identity provider setup.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to enable a business or person account as a buyer account, so that authorized contacts can access the store as buyer users.",
      "acceptanceCriteriaIds": [
        "US-004-AC-01",
        "US-004-AC-02",
        "US-004-AC-03",
        "US-004-AC-04"
      ],
      "docRefs": [
        "SRC-085",
        "SRC-086",
        "SRC-032"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-005",
      "title": "Associate a buyer group with a store and assign accounts",
      "stageId": "STG-ACCESS",
      "capabilityIds": [
        "CAP-008"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to associate an account based buyer group with a store and assign buyer accounts to it",
      "soThat": "buyers in those accounts receive the store access, price books and entitlement policies tied to the group",
      "scope": "Create an account based buyer group, assign buyer accounts, and associate the buyer group with a store.",
      "outOfScope": "Product and price outcomes for buyers, which depend on store, market and entitlement configuration; disabling buyer accounts; price book and entitlement policy setup.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to associate an account based buyer group with a store and assign buyer accounts to it, so that buyers in those accounts receive the store access, price books and entitlement policies tied to the group.",
      "acceptanceCriteriaIds": [
        "US-005-AC-01",
        "US-005-AC-02",
        "US-005-AC-03"
      ],
      "docRefs": [
        "SRC-087",
        "SRC-085",
        "SRC-088"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-006",
      "title": "View profile details and change password",
      "stageId": "STG-ACCESS",
      "capabilityIds": [
        "CAP-011"
      ],
      "screenIds": [
        "SCR-007",
        "SCR-008",
        "SCR-009"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to view my profile details and change my password",
      "soThat": "I can keep my buyer profile current and maintain access to my account",
      "scope": "View profile details and change the password from My Account pages.",
      "outOfScope": "Password policy, SSO, MFA and identity provider setup; login and forgot password (CAP-012); page layout and menu options, which depend on Experience Builder configuration.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to view my profile details and change my password, so that I can keep my buyer profile current and maintain access to my account.",
      "acceptanceCriteriaIds": [
        "US-006-AC-01",
        "US-006-AC-02",
        "US-006-AC-03"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-076",
        "SRC-083"
      ],
      "dataEntityIds": [
        "J031",
        "J021",
        "J022"
      ]
    },
    {
      "id": "US-007",
      "title": "Add and edit saved billing and shipping addresses",
      "stageId": "STG-ACCESS",
      "capabilityIds": [
        "CAP-011"
      ],
      "screenIds": [
        "SCR-010",
        "SCR-011"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to add and edit saved billing and shipping addresses",
      "soThat": "my buyer account keeps accurate delivery and billing addresses",
      "scope": "Add and edit saved billing and shipping addresses on the Address List and Address Form pages.",
      "outOfScope": "Removing addresses (US-008); default address selection at checkout; page layout and menu options, which depend on Experience Builder configuration.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to add and edit saved billing and shipping addresses, so that my buyer account keeps accurate delivery and billing addresses.",
      "acceptanceCriteriaIds": [
        "US-007-AC-01",
        "US-007-AC-02",
        "US-007-AC-03",
        "US-007-AC-04"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-076",
        "SRC-089"
      ],
      "dataEntityIds": [
        "J021",
        "J032"
      ]
    },
    {
      "id": "US-008",
      "title": "Remove a saved address",
      "stageId": "STG-ACCESS",
      "capabilityIds": [
        "CAP-011"
      ],
      "screenIds": [
        "SCR-010"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to remove a saved address",
      "soThat": "my address list holds only addresses I use",
      "scope": "Remove a saved billing or shipping address from the Address List page, with a delete confirmation.",
      "outOfScope": "Adding and editing addresses (US-007); the address limit; page layout and menu options, which depend on Experience Builder configuration.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to remove a saved address, so that my address list holds only addresses I use.",
      "acceptanceCriteriaIds": [
        "US-008-AC-01",
        "US-008-AC-02"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-076",
        "SRC-089"
      ],
      "dataEntityIds": [
        "J021",
        "J032"
      ]
    },
    {
      "id": "US-009",
      "title": "Register as a buyer from the storefront",
      "stageId": "STG-ACCESS",
      "capabilityIds": [
        "CAP-009"
      ],
      "screenIds": [
        "SCR-005"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to create a buyer account from the Register page",
      "soThat": "I can sign in and access my buyer account",
      "scope": "Self registration from the Register page with the configured profile, permission set group, account record type and default buyer groups.",
      "outOfScope": "Identity verification, password policy, SSO and identity provider setup; default group assignment beyond 20; manual buyer group assignment.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to create a buyer account from the Register page, so that I can sign in and access my buyer account.",
      "acceptanceCriteriaIds": [
        "US-009-AC-01",
        "US-009-AC-02",
        "US-009-AC-03"
      ],
      "docRefs": [
        "SRC-030",
        "SRC-083"
      ],
      "dataEntityIds": [
        "J021",
        "J022",
        "J031"
      ]
    },
    {
      "id": "US-010",
      "title": "Shop and check out as a guest",
      "stageId": "STG-ACCESS",
      "capabilityIds": [
        "CAP-010"
      ],
      "screenIds": [
        "SCR-012",
        "SCR-013"
      ],
      "personaId": "PER-BUYER",
      "asA": "a guest shopper",
      "iWant": "to browse, build a cart and place an order as a guest, and keep my cart if I sign in",
      "soThat": "I can buy without an account",
      "scope": "Guest browsing, guest cart, standard guest checkout, and Preserve Guest Cart on sign in when guest access is enabled.",
      "outOfScope": "Guest order lookup (owner decision DEC-007); authenticated buyer pricing, saved carts and order history; store template availability and product eligibility; field-level security setup.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a guest shopper, I want to browse, build a cart and place an order as a guest, and keep my cart if I sign in, so that I can buy without an account.",
      "acceptanceCriteriaIds": [
        "US-010-AC-01",
        "US-010-AC-02",
        "US-010-AC-03",
        "US-010-AC-04"
      ],
      "docRefs": [
        "SRC-084"
      ],
      "dataEntityIds": [
        "J019",
        "J011",
        "J020",
        "J012",
        "J013",
        "J015"
      ]
    },
    {
      "id": "US-011",
      "title": "Sign in and recover store access",
      "stageId": "STG-ACCESS",
      "capabilityIds": [
        "CAP-012"
      ],
      "screenIds": [
        "SCR-004",
        "SCR-006"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to sign in and request a password reset from storefront pages",
      "soThat": "I can access and maintain my buyer account",
      "scope": "Standard Experience Builder login and forgot password pages.",
      "outOfScope": "Change password: US-006 (CAP-011); password policy, SSO, MFA, identity-provider setup and redirect rules; login provider configuration; storefront page layout beyond the standard pages.",
      "route": "OOTB",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to sign in and request a password reset from storefront pages, so that I can access and maintain my buyer account.",
      "acceptanceCriteriaIds": [
        "US-011-AC-01",
        "US-011-AC-02",
        "US-011-AC-03"
      ],
      "docRefs": [
        "SRC-083"
      ],
      "dataEntityIds": [
        "J021",
        "J031"
      ]
    },
    {
      "id": "US-012",
      "title": "Switch to an external managed account and act on its behalf",
      "stageId": "STG-ACCESS",
      "capabilityIds": [
        "CAP-013"
      ],
      "screenIds": [
        "SCR-031"
      ],
      "personaId": "PER-BUYER",
      "asA": "a designated buyer manager",
      "iWant": "to switch to an external managed account and buy or manage users according to my privileges",
      "soThat": "I can act for an external account I manage",
      "scope": "Account switching from the profile menu to external managed accounts with Buy For or Manage Users privileges.",
      "outOfScope": "Buyer account enablement and buyer group setup (CAP-007, CAP-008); account switching for person accounts; more than 200 external managed accounts per user; external account sharing setup.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a designated buyer manager, I want to switch to an external managed account and buy or manage users according to my privileges, so that I can act for an external account I manage.",
      "acceptanceCriteriaIds": [
        "US-012-AC-01",
        "US-012-AC-02",
        "US-012-AC-03"
      ],
      "docRefs": [
        "SRC-032",
        "SRC-085",
        "SRC-090"
      ],
      "dataEntityIds": [
        "J021"
      ]
    },
    {
      "id": "US-013",
      "title": "Organize products in catalogs and assign them to the store",
      "stageId": "STG-CATALOG",
      "capabilityIds": [
        "CAP-014"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to organize products into catalogs and category hierarchies and assign them to the store",
      "soThat": "buyers can browse the assortment assigned to the store",
      "scope": "Create product catalogs and categories, assign products to categories, and assign the catalog to the B2B Lightning Web Runtime (LWR) store.",
      "outOfScope": "Category depth limits, product count limits and entitlement filtering outcomes; storefront page design; custom objects.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to organize products into catalogs and category hierarchies and assign them to the store, so that buyers can browse the assortment assigned to the store.",
      "acceptanceCriteriaIds": [
        "US-013-AC-01",
        "US-013-AC-02",
        "US-013-AC-03"
      ],
      "docRefs": [
        "SRC-010",
        "SRC-012",
        "SRC-033",
        "SRC-004"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-014",
      "title": "Browse and search the product assortment",
      "stageId": "STG-CATALOG",
      "capabilityIds": [
        "CAP-015"
      ],
      "screenIds": [
        "SCR-012",
        "SCR-013",
        "SCR-014"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to browse categories and search products with filters, sorting and product cards",
      "soThat": "I can find products available to my buyer account",
      "scope": "Browse category and product list pages and search results with filters, sorting and product cards.",
      "outOfScope": "Search index and field security setup; facets beyond configured settings; personalization; category navigation configuration.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to browse categories and search products with filters, sorting and product cards, so that I can find products available to my buyer account.",
      "acceptanceCriteriaIds": [
        "US-014-AC-01",
        "US-014-AC-02",
        "US-014-AC-03",
        "US-014-AC-04"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-012",
        "SRC-017",
        "SRC-076"
      ],
      "dataEntityIds": [
        "J019",
        "J011",
        "J020",
        "J012",
        "J013",
        "J015"
      ]
    },
    {
      "id": "US-015",
      "title": "View product details and select a variation",
      "stageId": "STG-CATALOG",
      "capabilityIds": [
        "CAP-016"
      ],
      "screenIds": [
        "SCR-015"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to view product details, media and price and select a variation",
      "soThat": "I can evaluate the product before adding it to my cart",
      "scope": "Show product details, media, price and variation selection on the Product Detail page.",
      "outOfScope": "Configurable products and bundles (CAP-017); media and variation configuration; pricing calculations beyond the displayed price.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to view product details, media and price and select a variation, so that I can evaluate the product before adding it to my cart.",
      "acceptanceCriteriaIds": [
        "US-015-AC-01",
        "US-015-AC-02",
        "US-015-AC-03"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-012"
      ],
      "dataEntityIds": [
        "J013",
        "J016",
        "J017",
        "J129"
      ]
    },
    {
      "id": "US-016",
      "title": "View a product bundle, set or configurable product",
      "stageId": "STG-CATALOG",
      "capabilityIds": [
        "CAP-017"
      ],
      "screenIds": [
        "SCR-015"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to view product bundles, product sets and configurable products on the product page",
      "soThat": "I can understand the offered components and options before ordering",
      "scope": "Present product bundles, product sets and configurable products on storefront product pages.",
      "outOfScope": "Bundle, set and configurator setup; component availability beyond the configured page; standard product details (CAP-016).",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to view product bundles, product sets and configurable products on the product page, so that I can understand the offered components and options before ordering.",
      "acceptanceCriteriaIds": [
        "US-016-AC-01",
        "US-016-AC-02",
        "US-016-AC-03",
        "US-016-AC-04"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-103",
        "SRC-104"
      ],
      "dataEntityIds": [
        "J013",
        "J016",
        "J017",
        "J129"
      ]
    },
    {
      "id": "US-017",
      "title": "Save products to a wishlist and manage lists",
      "stageId": "STG-CATALOG",
      "capabilityIds": [
        "CAP-018"
      ],
      "screenIds": [
        "SCR-016"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to save products to wishlists and view or manage those lists from My Lists",
      "soThat": "I can keep products I plan to buy later",
      "scope": "Save products to wishlists and view or manage saved lists from the My Lists page.",
      "outOfScope": "Wishlist data model and object implementation; guest wishlists; product availability and pricing changes.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to save products to wishlists and view or manage those lists from My Lists, so that I can keep products I plan to buy later.",
      "acceptanceCriteriaIds": [
        "US-017-AC-01",
        "US-017-AC-02",
        "US-017-AC-03",
        "US-017-AC-04"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-018"
      ],
      "dataEntityIds": [
        "J013"
      ]
    },
    {
      "id": "US-018",
      "title": "Assign price books and determine buyer prices",
      "stageId": "STG-PRICING",
      "capabilityIds": [
        "CAP-019"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to assign price books to stores and buyer groups and determine the effective price for each buyer",
      "soThat": "buyers see the price book that applies to their account context",
      "scope": "Assign price books to stores and buyer groups and determine effective product prices from price book entries.",
      "outOfScope": "Market specific currency conversion; entitlement policy setup; live price verification outside the target org.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to assign price books to stores and buyer groups and determine the effective price for each buyer, so that buyers see the price book that applies to their account context.",
      "acceptanceCriteriaIds": [
        "US-018-AC-01",
        "US-018-AC-02",
        "US-018-AC-03"
      ],
      "docRefs": [
        "SRC-010",
        "SRC-011",
        "SRC-027",
        "SRC-028"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-019",
      "title": "Apply tiered price adjustments",
      "stageId": "STG-PRICING",
      "capabilityIds": [
        "CAP-020"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to configure tiered price adjustments for quantities, configurations or product combinations",
      "soThat": "eligible buyers receive the configured tier price",
      "scope": "Configure price adjustment schedules and tiers and apply eligible tier adjustments to product prices.",
      "outOfScope": "Tier eligibility calculation order beyond configuration; products that do not support tiers; live price outcome verification.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to configure tiered price adjustments for quantities, configurations or product combinations, so that eligible buyers receive the configured tier price.",
      "acceptanceCriteriaIds": [
        "US-019-AC-01",
        "US-019-AC-02",
        "US-019-AC-03"
      ],
      "docRefs": [
        "SRC-011",
        "SRC-093"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-020",
      "title": "Apply contract based buyer pricing",
      "stageId": "STG-PRICING",
      "capabilityIds": [
        "CAP-021"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to apply contract based and advanced pricing for contracted products and buyers",
      "soThat": "contracted buyers receive their negotiated prices",
      "scope": "Configure contract based pricing for contracted products and buyers using Commerce pricing entitlements and procedures.",
      "outOfScope": "Contract authoring and legal terms; pricing entitlement licensing; live effective price verification.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to apply contract based and advanced pricing for contracted products and buyers, so that contracted buyers receive their negotiated prices.",
      "acceptanceCriteriaIds": [
        "US-020-AC-01",
        "US-020-AC-02"
      ],
      "docRefs": [
        "SRC-094"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-021",
      "title": "Create promotions and apply eligible cart discounts",
      "stageId": "STG-PROMOTIONS",
      "capabilityIds": [
        "CAP-022"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to create promotions with eligibility rules and targets and apply discounts to eligible buyers",
      "soThat": "eligible storefront prices and carts receive the configured promotion",
      "scope": "Create promotions with eligibility rules, tiers and targets and apply eligible discounts to storefront prices and carts.",
      "outOfScope": "Promotion stacking policy; segment implementation; price and cart outcomes without store configuration verification.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to create promotions with eligibility rules and targets and apply discounts to eligible buyers, so that eligible storefront prices and carts receive the configured promotion.",
      "acceptanceCriteriaIds": [
        "US-021-AC-01",
        "US-021-AC-02",
        "US-021-AC-03",
        "US-021-AC-04"
      ],
      "docRefs": [
        "SRC-029",
        "SRC-004",
        "SRC-003"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-022",
      "title": "Apply a coupon code in the cart",
      "stageId": "STG-PROMOTIONS",
      "capabilityIds": [
        "CAP-023"
      ],
      "screenIds": [
        "SCR-001",
        "SCR-002"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to enter a coupon code and see applied promotions and cart price adjustments",
      "soThat": "I can see the discount applied before checkout",
      "scope": "Enter coupon codes and view applied promotions and cart price adjustments from the Promotions component on Cart and Checkout pages.",
      "outOfScope": "Coupon creation and setup; quoted carts; promotion stacking policy; adjustment outcomes without store verification.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to enter a coupon code and see applied promotions and cart price adjustments, so that I can see the discount applied before checkout.",
      "acceptanceCriteriaIds": [
        "US-022-AC-01",
        "US-022-AC-02",
        "US-022-AC-03"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-021",
        "SRC-029",
        "SRC-091"
      ],
      "dataEntityIds": [
        "J002",
        "J006",
        "J007",
        "J013",
        "J017",
        "J003",
        "J004",
        "J005"
      ]
    },
    {
      "id": "US-023",
      "title": "Request a quote for products and quantities",
      "stageId": "STG-QUOTES",
      "capabilityIds": [
        "CAP-024"
      ],
      "screenIds": [
        "SCR-001",
        "SCR-015",
        "SCR-026"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to request a quote for products and quantities with a target price",
      "soThat": "I can ask the seller for pricing before ordering",
      "scope": "Request a quote from the product page or cart with quantities and target pricing and show the Quote Confirmation page.",
      "outOfScope": "Seller quote preparation; subscription pricing behavior; quote field and status configuration.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to request a quote for products and quantities with a target price, so that I can ask the seller for pricing before ordering.",
      "acceptanceCriteriaIds": [
        "US-023-AC-01",
        "US-023-AC-02",
        "US-023-AC-03"
      ],
      "docRefs": [
        "SRC-080",
        "SRC-091"
      ],
      "dataEntityIds": [
        "J002",
        "J006",
        "J007",
        "J013",
        "J017",
        "J016",
        "J129",
        "J162",
        "J164"
      ]
    },
    {
      "id": "US-024",
      "title": "Review quote details, line items and notes",
      "stageId": "STG-QUOTES",
      "capabilityIds": [
        "CAP-025"
      ],
      "screenIds": [
        "SCR-023",
        "SCR-024",
        "SCR-025"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to review quote details, line items, notes and status",
      "soThat": "I can understand the quoted offer before responding",
      "scope": "Review quotes from the Quote List, Quote Details and Quote Summary Details pages.",
      "outOfScope": "Seller side quote management in Sales Cloud or Revenue Cloud; quote access and status visibility configuration; subscription quote behavior.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to review quote details, line items, notes and status, so that I can understand the quoted offer before responding.",
      "acceptanceCriteriaIds": [
        "US-024-AC-01",
        "US-024-AC-02",
        "US-024-AC-03",
        "US-024-AC-04"
      ],
      "docRefs": [
        "SRC-080",
        "SRC-091",
        "SRC-004"
      ],
      "dataEntityIds": [
        "J162",
        "J164",
        "J163",
        "J166"
      ]
    },
    {
      "id": "US-025",
      "title": "Accept, renegotiate or decline an approved quote",
      "stageId": "STG-QUOTES",
      "capabilityIds": [
        "CAP-026"
      ],
      "screenIds": [
        "SCR-025"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to accept an approved quote, request renegotiation or decline the quote",
      "soThat": "I can act on the seller offer and continue to order approved items",
      "scope": "Accept an approved quote and copy quoted items to the cart at approved prices, or request renegotiation or decline the quote.",
      "outOfScope": "Quotes that are not approved; subscription and advanced pricing behavior; seller side acceptance terms.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to accept an approved quote, request renegotiation or decline the quote, so that I can act on the seller offer and continue to order approved items.",
      "acceptanceCriteriaIds": [
        "US-025-AC-01",
        "US-025-AC-02",
        "US-025-AC-03",
        "US-025-AC-04"
      ],
      "docRefs": [
        "SRC-080",
        "SRC-091"
      ],
      "dataEntityIds": [
        "J162",
        "J164",
        "J166"
      ]
    },
    {
      "id": "US-026",
      "title": "Create and share saved carts",
      "stageId": "STG-CART",
      "capabilityIds": [
        "CAP-047"
      ],
      "screenIds": [
        "SCR-017",
        "SCR-018"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to create and manage multiple saved carts and share them with collaborators",
      "soThat": "I can prepare repeat orders and collaborate on carts",
      "scope": "Create and manage saved carts, share them with collaborators, and view carts on the Cart List and Cart Detail pages.",
      "outOfScope": "Guest saved carts; configurable product and locale constraints.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to create and manage multiple saved carts and share them with collaborators, so that I can prepare repeat orders and collaborate on carts.",
      "acceptanceCriteriaIds": [
        "US-026-AC-01",
        "US-026-AC-02",
        "US-026-AC-03",
        "US-026-AC-04"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-077"
      ],
      "dataEntityIds": [
        "J002",
        "J006",
        "J029",
        "J007"
      ]
    },
    {
      "id": "US-027",
      "title": "Add multiple products with Quick Order",
      "stageId": "STG-CART",
      "capabilityIds": [
        "CAP-048"
      ],
      "screenIds": [
        "SCR-019"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to enter stock keeping unit (SKU) values or product lines on the Quick Order page and add multiple products to the cart",
      "soThat": "I can build a large order faster",
      "scope": "Enter SKUs or product lines on the Quick Order page and add multiple products to the cart.",
      "outOfScope": "Component availability and exact org setup; SKU entry behavior outside the configured Quick Order page; pricing and entitlement outcomes.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to enter stock keeping unit (SKU) values or product lines on the Quick Order page and add multiple products to the cart, so that I can build a large order faster.",
      "acceptanceCriteriaIds": [
        "US-027-AC-01",
        "US-027-AC-02"
      ],
      "docRefs": [
        "SRC-004"
      ],
      "dataEntityIds": [
        "J013",
        "J002",
        "J006"
      ]
    },
    {
      "id": "US-028",
      "title": "Save and reuse order templates",
      "stageId": "STG-CART",
      "capabilityIds": [
        "CAP-049"
      ],
      "screenIds": [
        "SCR-021",
        "SCR-022"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to save products or a cart as an order template and add it back to a cart",
      "soThat": "I can repeat common orders",
      "scope": "Save products or carts as order templates and add templates back to a cart from the Order Templates list and detail pages.",
      "outOfScope": "Template data model and object implementation; store releases before Winter 27; target org verification of template behavior.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to save products or a cart as an order template and add it back to a cart, so that I can repeat common orders.",
      "acceptanceCriteriaIds": [
        "US-028-AC-01",
        "US-028-AC-02",
        "US-028-AC-03",
        "US-028-AC-04"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-081"
      ],
      "dataEntityIds": [
        "J013",
        "J002",
        "J006"
      ]
    },
    {
      "id": "US-029",
      "title": "Configure shipping profiles, rates and split shipment",
      "stageId": "STG-CART",
      "capabilityIds": [
        "CAP-033"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to configure shipping profiles, zones, rates and carrier methods and enable split shipment",
      "soThat": "buyers can receive orders through configured delivery methods",
      "scope": "Configure native shipping profiles, zones, rates and carrier methods and enable split shipment across delivery addresses.",
      "outOfScope": "Live carrier rates and carrier availability; shipping setup for digital or subscription products in split shipments; external shipping provider configuration.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to configure shipping profiles, zones, rates and carrier methods and enable split shipment, so that buyers can receive orders through configured delivery methods.",
      "acceptanceCriteriaIds": [
        "US-029-AC-01",
        "US-029-AC-02",
        "US-029-AC-03",
        "US-029-AC-04"
      ],
      "docRefs": [
        "SRC-082",
        "SRC-095",
        "SRC-097"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-030",
      "title": "Maintain order summaries after checkout",
      "stageId": "STG-ORDERCAPTURE",
      "capabilityIds": [
        "CAP-027"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to maintain order, order summary and order product summary records after checkout",
      "soThat": "later order changes reflect the current order state",
      "scope": "Create and maintain order, order summary and order product summary records after checkout and reflect later order changes.",
      "outOfScope": "Order Management installation, licensing and flow activation; order summaries appearing immediately after the order is placed; external system reconciliation.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to maintain order, order summary and order product summary records after checkout, so that later order changes reflect the current order state.",
      "acceptanceCriteriaIds": [
        "US-030-AC-01",
        "US-030-AC-02"
      ],
      "docRefs": [
        "SRC-035"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-031",
      "title": "Review order history and reorder items",
      "stageId": "STG-ORDERCAPTURE",
      "capabilityIds": [
        "CAP-028"
      ],
      "screenIds": [
        "SCR-027",
        "SCR-028"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to view previous orders, order details and product summaries, and start a new order from a previous one",
      "soThat": "I can track and review my purchases",
      "scope": "View previous orders, order details and product summaries from My Account order pages and start a new order from a previous order.",
      "outOfScope": "Order visibility outside the buyer sharing and account switching context; order data field configuration; internal order management processing.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to view previous orders, order details and product summaries, and start a new order from a previous one, so that I can track and review my purchases.",
      "acceptanceCriteriaIds": [
        "US-031-AC-01",
        "US-031-AC-02",
        "US-031-AC-03",
        "US-031-AC-04",
        "US-031-AC-05"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-076",
        "SRC-032"
      ],
      "dataEntityIds": [
        "J090",
        "J095",
        "J103",
        "J097",
        "J091"
      ]
    },
    {
      "id": "US-033",
      "title": "View and manage subscription products and terms",
      "stageId": "STG-ORDERCAPTURE",
      "capabilityIds": [
        "CAP-030"
      ],
      "screenIds": [
        "SCR-030"
      ],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to view and manage subscription products and terms in the storefront subscription area",
      "soThat": "I can see the subscription products associated with my account",
      "scope": "View and manage subscription products and terms from the Subscriptions page and Subscription Card component.",
      "outOfScope": "Subscription data model and object implementation; licensing and lifecycle setup; subscription pricing configuration.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to view and manage subscription products and terms in the storefront subscription area, so that I can see the subscription products associated with my account.",
      "acceptanceCriteriaIds": [
        "US-033-AC-01",
        "US-033-AC-02",
        "US-033-AC-03",
        "US-033-AC-04"
      ],
      "docRefs": [
        "SRC-080",
        "SRC-100",
        "SRC-004"
      ],
      "dataEntityIds": [
        "J013",
        "J090",
        "J095"
      ]
    },
    {
      "id": "US-034",
      "title": "Route ordered products to inventory and create fulfillment work",
      "stageId": "STG-FULFILLMENT",
      "capabilityIds": [
        "CAP-031"
      ],
      "screenIds": [],
      "personaId": "PER-INVENTORY",
      "asA": "an inventory operations specialist",
      "iWant": "to route ordered products to inventory locations and create fulfillment work for assigned lines",
      "soThat": "each ordered line is assigned to a location for fulfillment",
      "scope": "Route ordered products to inventory locations and create fulfillment work for lines assigned to a location.",
      "outOfScope": "Order Management and Omnichannel Inventory installation and licensing; routing algorithm tuning; target org configuration verification.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an inventory operations specialist, I want to route ordered products to inventory locations and create fulfillment work for assigned lines, so that each ordered line is assigned to a location for fulfillment.",
      "acceptanceCriteriaIds": [
        "US-034-AC-01",
        "US-034-AC-02"
      ],
      "docRefs": [
        "SRC-034",
        "SRC-036",
        "SRC-035"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-036",
      "title": "Calculate estimated tax in cart and checkout",
      "stageId": "STG-TAX",
      "capabilityIds": [
        "CAP-034"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to calculate estimated tax on cart lines using native tax policies or a configured tax service",
      "soThat": "buyers see estimated tax during cart and checkout",
      "scope": "Calculate estimated tax on cart lines during cart and checkout using tax policies or a configured tax service.",
      "outOfScope": "Tax advice and jurisdiction rules; external tax provider setup; final tax reconciliation after order placement.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to calculate estimated tax on cart lines using native tax policies or a configured tax service, so that buyers see estimated tax during cart and checkout.",
      "acceptanceCriteriaIds": [
        "US-036-AC-01",
        "US-036-AC-02",
        "US-036-AC-03"
      ],
      "docRefs": [
        "SRC-003",
        "SRC-021",
        "SRC-022"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-037",
      "title": "Record tax on orders, fulfillment and returns",
      "stageId": "STG-TAX",
      "capabilityIds": [
        "CAP-035"
      ],
      "screenIds": [],
      "personaId": "PER-FINANCE",
      "asA": "a finance operations specialist",
      "iWant": "to store tax amounts on order and fulfillment lines and keep order tax summaries updated",
      "soThat": "the order tax record reflects current tax amounts",
      "scope": "Store tax amounts on order lines and fulfillment lines and update current order tax summaries.",
      "outOfScope": "External tax provider reconciliation; tax corrections policy; tax accounting conclusions.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a finance operations specialist, I want to store tax amounts on order and fulfillment lines and keep order tax summaries updated, so that the order tax record reflects current tax amounts.",
      "acceptanceCriteriaIds": [
        "US-037-AC-01",
        "US-037-AC-02",
        "US-037-AC-03",
        "US-037-AC-04"
      ],
      "docRefs": [
        "SRC-034",
        "SRC-036",
        "SRC-096",
        "SRC-035",
        "SRC-135"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-038",
      "title": "Cancel eligible order items before shipment",
      "stageId": "STG-RETURNS",
      "capabilityIds": [
        "CAP-036"
      ],
      "screenIds": [],
      "personaId": "PER-SERVICE",
      "asA": "a customer service agent",
      "iWant": "to cancel eligible order items before shipment and see the resulting order summary change",
      "soThat": "I can correct an order before it is fulfilled",
      "scope": "Cancel eligible order items before shipment and record the resulting order summary changes.",
      "outOfScope": "Cancel fees policy; fulfillment timing; returns of delivered items; Order Management flow configuration.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a customer service agent, I want to cancel eligible order items before shipment and see the resulting order summary change, so that I can correct an order before it is fulfilled.",
      "acceptanceCriteriaIds": [
        "US-038-AC-01",
        "US-038-AC-02",
        "US-038-AC-03"
      ],
      "docRefs": [
        "SRC-035",
        "SRC-037"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-039",
      "title": "Create and manage return orders for delivered products",
      "stageId": "STG-RETURNS",
      "capabilityIds": [
        "CAP-037"
      ],
      "screenIds": [],
      "personaId": "PER-SERVICE",
      "asA": "a customer service agent",
      "iWant": "to create return orders for delivered products, with optional fees",
      "soThat": "returned products and adjustments are tracked against the order",
      "scope": "Create return orders after fulfillment through the Return Item or return merchandise authorization (RMA) flows, with optional return fees, and record received and rejected quantities when closing a managed RMA return.",
      "outOfScope": "Return authorization policy; refund handoff and finance reconciliation; credit memo creation.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a customer service agent, I want to create return orders for delivered products, with optional fees, so that returned products and adjustments are tracked against the order.",
      "acceptanceCriteriaIds": [
        "US-039-AC-01",
        "US-039-AC-02",
        "US-039-AC-03",
        "US-039-AC-04"
      ],
      "docRefs": [
        "SRC-035",
        "SRC-117",
        "SRC-126",
        "SRC-127"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-042",
      "title": "Configure payment gateways and methods at checkout",
      "stageId": "STG-PAYMENTS",
      "capabilityIds": [
        "CAP-040"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to configure payment gateways and payment methods so buyers can choose a payment method at checkout",
      "soThat": "authorized buyers can pay using enabled methods",
      "scope": "Configure payment gateways and payment methods and expose enabled methods to buyers at checkout.",
      "outOfScope": "Payment provider credentials and PCI compliance; provider specific 3D Secure behavior; payment method availability without gateway configuration.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to configure payment gateways and payment methods so buyers can choose a payment method at checkout, so that authorized buyers can pay using enabled methods.",
      "acceptanceCriteriaIds": [
        "US-042-AC-01",
        "US-042-AC-02",
        "US-042-AC-03"
      ],
      "docRefs": [
        "SRC-102",
        "SRC-019",
        "SRC-101",
        "SRC-023"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-043",
      "title": "Accept payments and ensure funds and refunds",
      "stageId": "STG-PAYMENTS",
      "capabilityIds": [
        "CAP-041"
      ],
      "screenIds": [],
      "personaId": "PER-FINANCE",
      "asA": "a finance operations specialist",
      "iWant": "to accept tokenized payments at checkout and ensure funds for invoices and refunds for credit memos",
      "soThat": "the order payment summary reflects the captured and refunded amounts",
      "scope": "Accept tokenized payments at checkout through Salesforce Payments or a payment adapter; invalidate payment when the cart changes; ensure funds for invoices and ensure refunds for credit memos or excess funds.",
      "outOfScope": "Capture timing policy; partial refund policy; payment provider settlement; gateway credentials.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a finance operations specialist, I want to accept tokenized payments at checkout and ensure funds for invoices and refunds for credit memos, so that the order payment summary reflects the captured and refunded amounts.",
      "acceptanceCriteriaIds": [
        "US-043-AC-01",
        "US-043-AC-03",
        "US-043-AC-04",
        "US-043-AC-05"
      ],
      "docRefs": [
        "SRC-023",
        "SRC-136",
        "SRC-034",
        "SRC-137"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-044",
      "title": "Handle pending and failed payments",
      "stageId": "STG-PAYMENTS",
      "capabilityIds": [
        "CAP-042"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to handle pending payment states, check payment status while a payment is pending, and record gateway errors during checkout",
      "soThat": "pending and failed payments are visible and recorded for operations",
      "scope": "Handle pending payment states, check payment status while a payment is pending, and record gateway errors during checkout.",
      "outOfScope": "Operational monitoring and reconciliation procedures; cleanup of payments left without an order; gateway provider behavior.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to handle pending payment states, check payment status while a payment is pending, and record gateway errors during checkout, so that pending and failed payments are visible and recorded for operations.",
      "acceptanceCriteriaIds": [
        "US-044-AC-01",
        "US-044-AC-02"
      ],
      "docRefs": [
        "SRC-022",
        "SRC-013",
        "SRC-023"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-045",
      "title": "Create a case for a buyer issue after an order",
      "stageId": "STG-SERVICE",
      "capabilityIds": [
        "CAP-043"
      ],
      "screenIds": [],
      "personaId": "PER-SERVICE",
      "asA": "a customer service agent",
      "iWant": "to record buyer issues after an order in cases linked to the buyer account and contact",
      "soThat": "service can investigate and resolve the buyer issue",
      "scope": "Record buyer issues after an order in cases linked to the buyer account and contact, and close solved cases with optional contact notification.",
      "outOfScope": "Service Cloud licensing and case process configuration; entitlement policy setup; buyer portal case experience.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a customer service agent, I want to record buyer issues after an order in cases linked to the buyer account and contact, so that service can investigate and resolve the buyer issue.",
      "acceptanceCriteriaIds": [
        "US-045-AC-01",
        "US-045-AC-02",
        "US-045-AC-03"
      ],
      "docRefs": [
        "SRC-107",
        "SRC-143"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-046",
      "title": "Determine support coverage from assets, warranties and entitlements",
      "stageId": "STG-SERVICE",
      "capabilityIds": [
        "CAP-044"
      ],
      "screenIds": [],
      "personaId": "PER-SERVICE",
      "asA": "a customer service agent",
      "iWant": "to associate purchased assets with warranty terms and service entitlements to determine support coverage",
      "soThat": "I can tell whether a buyer asset is covered for support",
      "scope": "Associate purchased assets with warranty terms and customer service entitlements to determine support coverage.",
      "outOfScope": "Manufacturing Cloud Warranty Lifecycle Management licensing and enablement; Service Cloud entitlement configuration; supplier recovery and supplier claim decisions.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a customer service agent, I want to associate purchased assets with warranty terms and service entitlements to determine support coverage, so that I can tell whether a buyer asset is covered for support.",
      "acceptanceCriteriaIds": [
        "US-046-AC-01",
        "US-046-AC-02",
        "US-046-AC-03"
      ],
      "docRefs": [
        "SRC-105",
        "SRC-106",
        "SRC-111",
        "SRC-108",
        "SRC-114"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-047",
      "title": "Track order operations that run in the background and record process exceptions",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-045"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce operations administrator",
      "iWant": "to track order and integration operations that run in the background and record process exceptions for failed or stalled transactions",
      "soThat": "failed or stalled order processing can be investigated",
      "scope": "Track order and integration operations that run in the background and record process exceptions for failed or stalled transactions.",
      "outOfScope": "Alerting setup; integration specific failure modes; automatic fixes beyond the Retrigger Place Order flow.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce operations administrator, I want to track order and integration operations that run in the background and record process exceptions for failed or stalled transactions, so that failed or stalled order processing can be investigated.",
      "acceptanceCriteriaIds": [
        "US-047-AC-01",
        "US-047-AC-02",
        "US-047-AC-03",
        "US-047-AC-04"
      ],
      "docRefs": [
        "SRC-099",
        "SRC-098",
        "SRC-142"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-035",
      "title": "Create shipments and present shipment status",
      "stageId": "STG-FULFILLMENT",
      "capabilityIds": [
        "CAP-032"
      ],
      "screenIds": [],
      "personaId": "PER-INVENTORY",
      "asA": "an inventory operations specialist",
      "iWant": "to create shipments and shipment items from fulfillment work and present shipment status to buyers",
      "soThat": "buyers can follow delivery progress",
      "scope": "Create shipments and shipment items from fulfillment work and present shipment status progress with the Shipment Tracking component.",
      "outOfScope": "Carrier integration setup; multiple carrier behavior; live tracking events without target org verification.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an inventory operations specialist, I want to create shipments and shipment items from fulfillment work and present shipment status to buyers, so that buyers can follow delivery progress.",
      "acceptanceCriteriaIds": [
        "US-035-AC-01",
        "US-035-AC-02",
        "US-035-AC-03"
      ],
      "docRefs": [
        "SRC-119",
        "SRC-120",
        "SRC-034",
        "SRC-004"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-040",
      "title": "Generate invoices from fulfillment orders",
      "stageId": "STG-INVOICES",
      "capabilityIds": [
        "CAP-038"
      ],
      "screenIds": [],
      "personaId": "PER-FINANCE",
      "asA": "a finance operations specialist",
      "iWant": "to create invoices with invoice lines that record amounts owed for a fulfillment order",
      "soThat": "amounts owed for products, services and fees are recorded",
      "scope": "Create invoices from fulfillment orders with invoice lines recording amounts owed for products, services or fees.",
      "outOfScope": "External finance system invoicing; tax detail reconciliation; payment collection; invoice generation policy.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a finance operations specialist, I want to create invoices with invoice lines that record amounts owed for a fulfillment order, so that amounts owed for products, services and fees are recorded.",
      "acceptanceCriteriaIds": [
        "US-040-AC-01",
        "US-040-AC-02",
        "US-040-AC-03"
      ],
      "docRefs": [
        "SRC-121",
        "SRC-122",
        "SRC-034",
        "SRC-123"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-048",
      "title": "Audit order and setup changes with events and logs",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-046"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce operations administrator",
      "iWant": "to use change data capture events, order summary status events, change objects and the Setup Audit Trail to monitor and audit operational changes",
      "soThat": "I can investigate order and setup changes and support operational monitoring",
      "scope": "Use change data capture events, order summary status events, change objects and the Setup Audit Trail for operational monitoring and audit.",
      "outOfScope": "Process exceptions; analytics data model and retention configuration; using change events as business records; external analytics implementation.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce operations administrator, I want to use change data capture events, order summary status events, change objects and the Setup Audit Trail to monitor and audit operational changes, so that I can investigate order and setup changes and support operational monitoring.",
      "acceptanceCriteriaIds": [
        "US-048-AC-01",
        "US-048-AC-02",
        "US-048-AC-03",
        "US-048-AC-04"
      ],
      "docRefs": [
        "SRC-139",
        "SRC-034",
        "SRC-140",
        "SRC-141",
        "SRC-138"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-041",
      "title": "Issue credit memos for managed returns and view credit details",
      "stageId": "STG-INVOICES",
      "capabilityIds": [
        "CAP-039"
      ],
      "screenIds": [],
      "personaId": "PER-FINANCE",
      "asA": "a finance operations specialist",
      "iWant": "to have credit memos generated for closed managed return merchandise authorization (RMA) returns and view their details and line items",
      "soThat": "the credit and refund for returned items are recorded against the order",
      "scope": "Generate credit memos when a managed RMA return order closes and view credit memo details, amount available for allocation and line items.",
      "outOfScope": "External finance system refund reconciliation; payment application policy; finance policy for adjustments.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a finance operations specialist, I want to have credit memos generated for closed managed return merchandise authorization (RMA) returns and view their details and line items, so that the credit and refund for returned items are recorded against the order.",
      "acceptanceCriteriaIds": [
        "US-041-AC-01",
        "US-041-AC-02",
        "US-041-AC-03",
        "US-041-AC-04"
      ],
      "docRefs": [
        "SRC-035",
        "SRC-126",
        "SRC-117",
        "SRC-125",
        "SRC-124"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-049",
      "title": "Exchange an order item before or after fulfillment",
      "stageId": "STG-RETURNS",
      "capabilityIds": [
        "CAP-050"
      ],
      "screenIds": [],
      "personaId": "PER-SERVICE",
      "asA": "a customer service agent",
      "iWant": "to exchange an order item for a replacement before fulfillment or after fulfillment with a return merchandise authorization (RMA) return",
      "soThat": "the buyer receives a replacement product with any price difference handled",
      "scope": "Exchange an order item through an even exchange before fulfillment or an RMA exchange after fulfillment.",
      "outOfScope": "Exchange authorization policy; buyer facing Lightning Web Runtime (LWR) entry; carrier logistics; finance reconciliation.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a customer service agent, I want to exchange an order item for a replacement before fulfillment or after fulfillment with a return merchandise authorization (RMA) return, so that the buyer receives a replacement product with any price difference handled.",
      "acceptanceCriteriaIds": [
        "US-049-AC-01",
        "US-049-AC-02",
        "US-049-AC-03",
        "US-049-AC-04"
      ],
      "docRefs": [
        "SRC-035",
        "SRC-128",
        "SRC-129"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-050",
      "title": "Reship missing or lost order items",
      "stageId": "STG-RETURNS",
      "capabilityIds": [
        "CAP-051"
      ],
      "screenIds": [],
      "personaId": "PER-SERVICE",
      "asA": "a customer service agent",
      "iWant": "to create a reship fulfillment order for missing or lost order items at no additional cost",
      "soThat": "the buyer receives replacement items for the missing or lost shipment",
      "scope": "Create a reship fulfillment order for eligible missing or lost order items.",
      "outOfScope": "Reship eligibility policy; buyer facing Lightning Web Runtime (LWR) entry; carrier claim handling; finance reconciliation.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a customer service agent, I want to create a reship fulfillment order for missing or lost order items at no additional cost, so that the buyer receives replacement items for the missing or lost shipment.",
      "acceptanceCriteriaIds": [
        "US-050-AC-01",
        "US-050-AC-02",
        "US-050-AC-03"
      ],
      "docRefs": [
        "SRC-035",
        "SRC-130"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-051",
      "title": "Apply a discount to an order item after the order is placed",
      "stageId": "STG-SERVICE",
      "capabilityIds": [
        "CAP-052"
      ],
      "screenIds": [],
      "personaId": "PER-SERVICE",
      "asA": "a customer service agent",
      "iWant": "to apply an amount or percentage discount to one or more eligible order items after checkout",
      "soThat": "the order summary reflects the adjusted amount owed",
      "scope": "Apply an amount or percentage discount to eligible order items through the Discount flow and record the resulting change orders and updated order summary totals.",
      "outOfScope": "Buyer initiated discounts; cart promotions; who can approve discounts; external finance reconciliation.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a customer service agent, I want to apply an amount or percentage discount to one or more eligible order items after checkout, so that the order summary reflects the adjusted amount owed.",
      "acceptanceCriteriaIds": [
        "US-051-AC-01",
        "US-051-AC-02",
        "US-051-AC-03"
      ],
      "docRefs": [
        "SRC-035",
        "SRC-131"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-052",
      "title": "Place an assisted order and generate a payment link",
      "stageId": "STG-SERVICE",
      "capabilityIds": [
        "CAP-053"
      ],
      "screenIds": [],
      "personaId": "PER-SERVICE",
      "asA": "a customer service agent",
      "iWant": "to place an order on behalf of a buyer and generate a payment link for the amount owed",
      "soThat": "the buyer receives a link to pay for the assisted order",
      "scope": "Create an order on behalf of a B2B buyer with the Order on Behalf Of flow and generate a payment link for payment.",
      "outOfScope": "Buyer self service checkout; payment processor settlement; finance reconciliation; storefront Lightning Web Runtime (LWR) entry.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a customer service agent, I want to place an order on behalf of a buyer and generate a payment link for the amount owed, so that the buyer receives a link to pay for the assisted order.",
      "acceptanceCriteriaIds": [
        "US-052-AC-01",
        "US-052-AC-02",
        "US-052-AC-03",
        "US-052-AC-04"
      ],
      "docRefs": [
        "SRC-035",
        "SRC-132",
        "SRC-133",
        "SRC-134"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-053",
      "title": "Choose shipping address and delivery method at checkout",
      "stageId": "STG-CART",
      "capabilityIds": [
        "CAP-033"
      ],
      "screenIds": [],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to choose a shipping address and delivery method at checkout",
      "soThat": "I can control where and how my order is delivered",
      "scope": "Enter or select a shipping address and choose an available delivery method at checkout, with delivery cost shown before order submission.",
      "outOfScope": "Shipping profile, zone and rate setup (US-029); split shipment across multiple addresses; carrier live rates.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to choose a shipping address and delivery method at checkout, so that I can control where and how my order is delivered.",
      "acceptanceCriteriaIds": [
        "US-053-AC-01",
        "US-053-AC-02"
      ],
      "docRefs": [
        "SRC-004",
        "SRC-095",
        "SRC-097"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-054",
      "title": "Pay by card at checkout",
      "stageId": "STG-PAYMENTS",
      "capabilityIds": [
        "CAP-041"
      ],
      "screenIds": [],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to pay for my order by card at checkout",
      "soThat": "I can complete my purchase with a card payment",
      "scope": "Submit card payment details at checkout and have the payment accepted for the order.",
      "outOfScope": "Payment gateway configuration; refunds and excess funds handling; stored payment method administration.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to pay for my order by card at checkout, so that I can complete my purchase with a card payment.",
      "acceptanceCriteriaIds": [
        "US-054-AC-01",
        "US-054-AC-02"
      ],
      "docRefs": [
        "SRC-019",
        "SRC-023"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-055",
      "title": "Seller reviews and approves a buyer quote",
      "stageId": "STG-QUOTES",
      "capabilityIds": [
        "CAP-025"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to review a buyer quote and approve it",
      "soThat": "the buyer can see the approved status and proceed with the quoted items",
      "scope": "Review a buyer quote and its line items, update pricing or status as needed, and approve the quote so the buyer sees the approved status in the store.",
      "outOfScope": "Quote request creation (US-023); quote acceptance and cart conversion (US-025); contract authoring.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to review a buyer quote and approve it, so that the buyer can see the approved status and proceed with the quoted items.",
      "acceptanceCriteriaIds": [
        "US-055-AC-01",
        "US-055-AC-02"
      ],
      "docRefs": [
        "SRC-080",
        "SRC-091"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-056",
      "title": "Buyer starts a return from order history",
      "stageId": "STG-RETURNS",
      "capabilityIds": [
        "CAP-037"
      ],
      "screenIds": [],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to start a return for eligible items from my order history",
      "soThat": "I can return delivered products without contacting support",
      "scope": "Start a self service return for eligible items from the buyer order history; the store validates the return before a refund is issued.",
      "outOfScope": "Return receipt and inspection; refund settlement; return label provider setup; buyer facing Lightning Web Runtime (LWR) component design.",
      "route": "Extension",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to start a return for eligible items from my order history, so that I can return delivered products without contacting support.",
      "acceptanceCriteriaIds": [
        "US-056-AC-01",
        "US-056-AC-02"
      ],
      "docRefs": [
        "SRC-144",
        "SRC-035"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-058",
      "title": "Install Commerce Analytics dashboards and reports",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-054"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce operations administrator",
      "iWant": "to install the Commerce Analytics dashboards and reports from Commerce Setup Assistant",
      "soThat": "I can open the standard dashboards from the store Insights menu and review store performance",
      "scope": "Install Dashboards from Commerce Setup Assistant Additional Setup; refresh to check installation status; open Business Overview Dashboard from store Insights; select All time range and open a report in Report Viewer to customize it.",
      "outOfScope": "Custom analytics builds; CRM Analytics apps; Tableau; data model or report definitions not described on the cited pages.",
      "route": "Configurable",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce operations administrator, I want to install the Commerce Analytics dashboards and reports from Commerce Setup Assistant, so that I can open the standard dashboards from the store Insights menu and review store performance.",
      "acceptanceCriteriaIds": [
        "US-058-AC-01",
        "US-058-AC-02",
        "US-058-AC-03"
      ],
      "docRefs": [
        "SRC-146"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-059",
      "title": "Review business, order and promotion dashboards",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-055"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce operations administrator",
      "iWant": "to use the standard Commerce Analytics business overview, order and promotion dashboards",
      "soThat": "I can monitor store metrics, order volume, fulfillment efficiency, returns, refunds and promotional effectiveness",
      "scope": "Use the standard Business Overview Dashboard for key store metrics and the Commerce Orders and Commerce Promotions dashboards for order volume, fulfillment efficiency, returns, refunds and promotional effectiveness.",
      "outOfScope": "Custom analytics builds; CRM Analytics apps; Tableau; creating new reports beyond opening a preconfigured report in Report Viewer.",
      "route": "OOTB",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce operations administrator, I want to use the standard Commerce Analytics business overview, order and promotion dashboards, so that I can monitor store metrics, order volume, fulfillment efficiency, returns, refunds and promotional effectiveness.",
      "acceptanceCriteriaIds": [
        "US-059-AC-01",
        "US-059-AC-02"
      ],
      "docRefs": [
        "SRC-145"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-060",
      "title": "Review revenue, payments and finance dashboards",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-056"
      ],
      "screenIds": [],
      "personaId": "PER-FINANCE",
      "asA": "a finance operations analyst",
      "iWant": "to review the standard Commerce Analytics payments and finance dashboards",
      "soThat": "I can monitor payment processing and overall financial well being",
      "scope": "Use the Commerce Analytics Commerce Payments and Commerce Finance dashboards to monitor payment processing, revenue and financial well being.",
      "outOfScope": "Custom finance reconciliation; external finance systems; custom analytics builds; Tableau or CRM Analytics apps.",
      "route": "OOTB",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a finance operations analyst, I want to review the standard Commerce Analytics payments and finance dashboards, so that I can monitor payment processing and overall financial well being.",
      "acceptanceCriteriaIds": [
        "US-060-AC-01",
        "US-060-AC-02"
      ],
      "docRefs": [
        "SRC-145"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-061",
      "title": "Set up Data 360 for B2B Commerce and install Intelligence Analytics",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-057"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce operations administrator",
      "iWant": "to set up Data 360 for B2B Commerce, connect store data and install Intelligence Analytics",
      "soThat": "I can open the Data 360 powered Intelligence Analytics dashboards for the store",
      "scope": "Connect store data in Experience Builder and share site data with Data Cloud using the same data space as Commerce Setup Assistant; run Data 360 setup prerequisites and permission sets in Commerce Setup Assistant; assign the store to a data space; install Intelligence Analytics and publish the site.",
      "outOfScope": "Data 360 connector configuration beyond the cited steps; custom data streams; Omnichannel Inventory connector setup beyond the optional step; Commerce Personalization; custom analytics builds.",
      "route": "License-gated",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce operations administrator, I want to set up Data 360 for B2B Commerce, connect store data and install Intelligence Analytics, so that I can open the Data 360 powered Intelligence Analytics dashboards for the store.",
      "acceptanceCriteriaIds": [
        "US-061-AC-01",
        "US-061-AC-02",
        "US-061-AC-03",
        "US-061-AC-04"
      ],
      "docRefs": [
        "SRC-149"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-062",
      "title": "View Advanced Insights Overview and Shopper Intelligence dashboards",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-058"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce operations administrator",
      "iWant": "to view the Data 360 powered Advanced Insights Overview and Shopper Intelligence dashboards",
      "soThat": "I can act on store performance insights and understand active, at risk and churned customer behavior",
      "scope": "Review trends, calculated insights, goals, recommended actions and key performance indicators by store in Advanced Insights Overview; review active, at risk and churned customers and first time and repeat purchase behavior in Shopper Intelligence.",
      "outOfScope": "Custom calculated insights; editing dashboard configuration; customer level personalization; custom analytics builds.",
      "route": "License-gated",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce operations administrator, I want to view the Data 360 powered Advanced Insights Overview and Shopper Intelligence dashboards, so that I can act on store performance insights and understand active, at risk and churned customer behavior.",
      "acceptanceCriteriaIds": [
        "US-062-AC-01",
        "US-062-AC-02"
      ],
      "docRefs": [
        "SRC-147"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-063",
      "title": "View Inventory, Product and Search Intelligence dashboards",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-059"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce operations administrator",
      "iWant": "to view the Data 360 powered Inventory, Product and Search Intelligence dashboards",
      "soThat": "I can review inventory health, product and category performance, product searches and storefront search behavior",
      "scope": "Use Inventory Intelligence for inventory levels, orders and units sold across locations and location groups; Product Intelligence for top selling categories and regions, low selling products, product searches and products bought together; Search Intelligence for search terms with no results, click through rates and search trends.",
      "outOfScope": "Configuring Omnichannel Inventory beyond the setup prerequisite; custom data streams; changing search ranking; custom analytics builds.",
      "route": "License-gated",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce operations administrator, I want to view the Data 360 powered Inventory, Product and Search Intelligence dashboards, so that I can review inventory health, product and category performance, product searches and storefront search behavior.",
      "acceptanceCriteriaIds": [
        "US-063-AC-01",
        "US-063-AC-02",
        "US-063-AC-03"
      ],
      "docRefs": [
        "SRC-147",
        "SRC-149"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-064",
      "title": "Discover products with the Guided Shopping Agent",
      "stageId": "STG-CATALOG",
      "capabilityIds": [
        "CAP-060"
      ],
      "screenIds": [],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to ask the Guided Shopping Agent to find products and view product details in a conversational messaging channel",
      "soThat": "I can discover permitted products without leaving the conversation",
      "scope": "Ask the Guided Shopping Agent in a B2B store about products, receive product results and view product details in the messaging channel.",
      "outOfScope": "Substitute product step; reorder, order status and case creation through the agent; custom branding for the Commerce Product Details subagent; agent data masking is disabled; usage consumes Einstein Requests and possibly Data 360 credits.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to ask the Guided Shopping Agent to find products and view product details in a conversational messaging channel, so that I can discover permitted products without leaving the conversation.",
      "acceptanceCriteriaIds": [
        "US-064-AC-01",
        "US-064-AC-02",
        "US-064-AC-03"
      ],
      "docRefs": [
        "SRC-044",
        "SRC-150",
        "SRC-152",
        "SRC-151"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-065",
      "title": "Enable Commerce Einstein and show product recommendations",
      "stageId": "STG-CATALOG",
      "capabilityIds": [
        "CAP-088",
        "CAP-089"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to enable Commerce Einstein and add product recommendations to B2B store pages",
      "soThat": "buyers see recommendations from the configured source on store pages",
      "scope": "Enable Commerce Einstein for storefront personalization, turn on storefront activity tracking and semantic search, and add a Carousel component with the Product Recommendations data source to B2B store pages.",
      "outOfScope": "Recommendation quality or availability when shopper activity data is insufficient; custom recommender models; documented timing and data limits apply: deployment can take up to 24 hours, catalog changes are sent to Commerce Einstein every 7 days by default, manual reindexing can take up to 24 hours, the default Hide Fewer Than value is 1, and storefront activity tracking uses cookies and session storage; Einstein data use beyond the cited page.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to enable Commerce Einstein and add product recommendations to B2B store pages, so that buyers see recommendations from the configured source on store pages.",
      "acceptanceCriteriaIds": [
        "US-065-AC-01",
        "US-065-AC-02",
        "US-065-AC-03",
        "US-065-AC-04"
      ],
      "docRefs": [
        "SRC-189",
        "SRC-190",
        "SRC-191"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-066",
      "title": "Reorder a past order with the Guided Shopping Agent",
      "stageId": "STG-CART",
      "capabilityIds": [
        "CAP-061"
      ],
      "screenIds": [],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to ask the Guided Shopping Agent to reorder a past order into the cart",
      "soThat": "I can review the cart and continue through standard checkout",
      "scope": "Ask the Guided Shopping Agent to reorder a previous order; the agent adds the previous order products to the cart and presents a cart URL (uniform resource locator) for the buyer to review and check out through standard checkout.",
      "outOfScope": "Placing the order through the agent; products that are not simple products; qualification rules and localization on Lightning web components; Einstein Requests and Data 360 credit consumption.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to ask the Guided Shopping Agent to reorder a past order into the cart, so that I can review the cart and continue through standard checkout.",
      "acceptanceCriteriaIds": [
        "US-066-AC-01",
        "US-066-AC-02",
        "US-066-AC-03"
      ],
      "docRefs": [
        "SRC-043",
        "SRC-150",
        "SRC-151",
        "SRC-152"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-067",
      "title": "Look up order status with the Guided Shopping Agent",
      "stageId": "STG-ORDERCAPTURE",
      "capabilityIds": [
        "CAP-062"
      ],
      "screenIds": [],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to ask the Guided Shopping Agent for the status of an existing order",
      "soThat": "I can check order status without leaving the conversation",
      "scope": "Ask the Guided Shopping Agent to look up an existing order; the agent returns order status and an order URL (uniform resource locator).",
      "outOfScope": "Shipment details, which remain on the existing order page; citation step; order changes; Einstein Requests and Data 360 credit consumption.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to ask the Guided Shopping Agent for the status of an existing order, so that I can check order status without leaving the conversation.",
      "acceptanceCriteriaIds": [
        "US-067-AC-01",
        "US-067-AC-02"
      ],
      "docRefs": [
        "SRC-043",
        "SRC-150",
        "SRC-152",
        "SRC-151"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-068",
      "title": "Report an order problem through a confirmed agent action",
      "stageId": "STG-SERVICE",
      "capabilityIds": [
        "CAP-066",
        "CAP-070",
        "CAP-043"
      ],
      "screenIds": [],
      "personaId": "PER-BUYER",
      "asA": "a hospital buyer",
      "iWant": "to report an order problem in the agent conversation and create a case after I confirm",
      "soThat": "the issue is recorded against my account and order for follow-up",
      "scope": "Report a post-order issue such as a damaged product to an agent; a custom agent action that uses a flow creates a case linked to the buyer and order context after the buyer confirms.",
      "outOfScope": "What the buyer sees after the case is created, including whether a case number is returned (named gap, DEC-020); entitlement policy and Service Cloud case process setup; custom actions created in an agent version are not available in the asset library.",
      "route": "Build workflow",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to report an order problem in the agent conversation and create a case after I confirm, so that the issue is recorded against my account and order for follow-up.",
      "acceptanceCriteriaIds": [
        "US-068-AC-01",
        "US-068-AC-02",
        "US-068-AC-03"
      ],
      "docRefs": [
        "SRC-160",
        "SRC-107"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-069",
      "title": "Ingest ERP and store data and unify accounts in Data 360",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-075",
        "CAP-077",
        "CAP-078"
      ],
      "screenIds": [],
      "personaId": "PER-REP",
      "asA": "an account rep",
      "iWant": "to have ERP and store data ingested into Data 360 and accounts unified",
      "soThat": "I can review account health from unified account data",
      "scope": "Connect enterprise resource planning (ERP) and store data sources to Data 360, map data streams to data lake objects and data model objects, and run identity resolution to generate unified account profiles.",
      "outOfScope": "Data 360 credits consumed by ingestion, data streams and identity resolution; unified profiles are not golden records and do not pick winning values or override source data; connector availability and refresh behavior vary; data model object (DMO) category and relationship restrictions. Identity resolution rulesets process as frequently as every 60 minutes to 24 hours depending on the data source.",
      "route": "Build integration",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an account rep, I want to have ERP and store data ingested into Data 360 and accounts unified, so that I can review account health from unified account data.",
      "acceptanceCriteriaIds": [
        "US-069-AC-01",
        "US-069-AC-02",
        "US-069-AC-03"
      ],
      "docRefs": [
        "SRC-045",
        "SRC-168",
        "SRC-169",
        "SRC-174",
        "SRC-171",
        "SRC-170"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-070",
      "title": "Review an account brief and recommended next steps",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-090"
      ],
      "screenIds": [],
      "personaId": "PER-REP",
      "asA": "an account rep",
      "iWant": "to read an account brief with interaction summaries and recommended next steps",
      "soThat": "I am prepared for account meetings and follow-up",
      "scope": "Research an account with Agentforce Account Management, create an account brief, summarize recent calls, emails and notes, and recommend next steps.",
      "outOfScope": "Separately named talking points feature is not described on the cited page; account field update suggestions; Slack notifications for account field updates are not available; add-on license availability varies.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an account rep, I want to read an account brief with interaction summaries and recommended next steps, so that I am prepared for account meetings and follow-up.",
      "acceptanceCriteriaIds": [
        "US-070-AC-01",
        "US-070-AC-02",
        "US-070-AC-03"
      ],
      "docRefs": [
        "SRC-153"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-071",
      "title": "Track reorder cadence with a calculated insight",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-079"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "an operations administrator",
      "iWant": "to track account reorder cadence as a calculated insight",
      "soThat": "I can see reorder timing across accounts from Data 360 data",
      "scope": "Define a calculated insight for reorder cadence on Data 360 data and use the resulting multidimensional metric for analysis.",
      "outOfScope": "Exact reorder cadence metric definition and recompute behavior (named gap); streaming insights in segmentation and activation; real-time insight data graph setup; excess Data 360 credit consumption.",
      "route": "Build workflow",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an operations administrator, I want to track account reorder cadence as a calculated insight, so that I can see reorder timing across accounts from Data 360 data.",
      "acceptanceCriteriaIds": [
        "US-071-AC-01",
        "US-071-AC-02",
        "US-071-AC-03"
      ],
      "docRefs": [
        "SRC-045",
        "SRC-172"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-072",
      "title": "Review territory exceptions in a Tableau Next dashboard",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-086"
      ],
      "screenIds": [],
      "personaId": "PER-MANAGER",
      "asA": "a sales manager",
      "iWant": "to review territory exceptions in a Tableau Next dashboard built on Data 360",
      "soThat": "I can review exceptions across my territory each week",
      "scope": "Build Tableau Next workspaces, visualizations and dashboards on Data 360 with Tableau Semantics as the semantic layer, and ask questions with conversational analytics.",
      "outOfScope": "Weekly digest delivery (dropped); license and setup verification; Data 360 credit consumption; preview sandbox release version rules; semantic model authoring beyond the cited page.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a sales manager, I want to review territory exceptions in a Tableau Next dashboard built on Data 360, so that I can review exceptions across my territory each week.",
      "acceptanceCriteriaIds": [
        "US-072-AC-01",
        "US-072-AC-02",
        "US-072-AC-03",
        "US-072-AC-04"
      ],
      "docRefs": [
        "SRC-182",
        "SRC-183"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-073",
      "title": "Flag accounts with a predictive model",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-081",
        "CAP-082"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "an operations administrator",
      "iWant": "to see accounts flagged by a Data 360 predictive model for a predicted reorder",
      "soThat": "I can follow up on accounts that may be ready to reorder",
      "scope": "Create and activate a predictive model in Data 360 and consume predictions for accounts on demand, in batches or in streams.",
      "outOfScope": "Who owns the reorder prediction threshold and what counts as past due (named gap, DEC-021); model monitoring and accuracy; prediction write-back to Data 360; Data 360 credits consumed by inference.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an operations administrator, I want to see accounts flagged by a Data 360 predictive model for a predicted reorder, so that I can follow up on accounts that may be ready to reorder.",
      "acceptanceCriteriaIds": [
        "US-073-AC-01",
        "US-073-AC-02",
        "US-073-AC-03",
        "US-073-AC-04"
      ],
      "docRefs": [
        "SRC-175",
        "SRC-176",
        "SRC-187"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-074",
      "title": "Start a flow when Data 360 data meets a condition",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-083"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "an operations administrator",
      "iWant": "to have a Data 360 triggered flow start when an account record meets the start conditions",
      "soThat": "the reorder follow-up can begin when Data 360 data changes",
      "scope": "Create a Data Cloud-triggered flow that runs when a new or changed record in a mapped DMO or calculated insight object meets the start conditions.",
      "outOfScope": "Existing records are ignored and the flow does not run on flow activation or data model object (DMO) mapping; non-accelerated external objects cannot trigger; delays from data volume, flow complexity or refresh schedule; prediction threshold and past due definition (DEC-021).",
      "route": "Build workflow",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an operations administrator, I want to have a Data 360 triggered flow start when an account record meets the start conditions, so that the reorder follow-up can begin when Data 360 data changes.",
      "acceptanceCriteriaIds": [
        "US-074-AC-01",
        "US-074-AC-02",
        "US-074-AC-03",
        "US-074-AC-04"
      ],
      "docRefs": [
        "SRC-177"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-075",
      "title": "Draft a follow-up note with a prompt template",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-074",
        "CAP-061",
        "CAP-066"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "an operations administrator",
      "iWant": "to have a prompt template draft a follow-up note and cart for review",
      "soThat": "I can confirm the follow-up before anything changes",
      "scope": "Create a prompt template in Prompt Builder grounded with customer relationship management (CRM) and Data 360 data, use a template-triggered prompt flow to retrieve Data 360 objects, and reference the prompt template from a custom agent action.",
      "outOfScope": "Named gap: the cited pages do not describe an agent drafting a follow-up note and cart for a rep from a predicted reorder, including any cart URL (uniform resource locator) for rep review; the buyer initiated reorder flow; qualification rules, localization and non-simple products; data graph limitations.",
      "route": "Build workflow",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an operations administrator, I want to have a prompt template draft a follow-up note and cart for review, so that I can confirm the follow-up before anything changes.",
      "acceptanceCriteriaIds": [
        "US-075-AC-01",
        "US-075-AC-02",
        "US-075-AC-03"
      ],
      "docRefs": [
        "SRC-164",
        "SRC-165",
        "SRC-167",
        "SRC-166",
        "SRC-042",
        "SRC-160"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-076",
      "title": "Confirm before an agent changes a record",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-070"
      ],
      "screenIds": [],
      "personaId": "PER-REP",
      "asA": "an account rep",
      "iWant": "to confirm before an agent action changes a record",
      "soThat": "nothing changes without my approval",
      "scope": "Enable Require user confirmation on a custom agent action that makes a change to a record so the rep confirms before the change executes.",
      "outOfScope": "Agent actions that do not change a record; approval workflow setup; behavior verification in the target org.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an account rep, I want to confirm before an agent action changes a record, so that nothing changes without my approval.",
      "acceptanceCriteriaIds": [
        "US-076-AC-01",
        "US-076-AC-02",
        "US-076-AC-03"
      ],
      "docRefs": [
        "SRC-160"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-077",
      "title": "Send and ingest follow-up outcomes for measurement",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-075",
        "CAP-084"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "an operations administrator",
      "iWant": "to have my reorder follow-up outcome recorded and sent for measurement",
      "soThat": "the reorder prediction can be measured from Data 360 data",
      "scope": "Ingest follow-up outcome records into Data 360 and use a data action to monitor data model object (DMO) or calculated insight object changes and send events to a Salesforce Platform Event, Marketing Cloud Engagement, Webhook or Amazon Kinesis target.",
      "outOfScope": "Named gap: the end to end write-back of the confirmed rep outcome to Data 360 for measurement is not described in the cited sources; delivery allocation limits; targets created by an integration user are read-only and cannot be edited, disabled or deleted; data action and streaming credit consumption.",
      "route": "Build integration",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an operations administrator, I want to have my reorder follow-up outcome recorded and sent for measurement, so that the reorder prediction can be measured from Data 360 data.",
      "acceptanceCriteriaIds": [
        "US-077-AC-01",
        "US-077-AC-02",
        "US-077-AC-03",
        "US-077-AC-04"
      ],
      "docRefs": [
        "SRC-178",
        "SRC-179",
        "SRC-045",
        "SRC-168",
        "SRC-169"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-078",
      "title": "Create a Guided Shopping Agent for a B2B store",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-063"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to create a Guided Shopping Agent for a B2B store from the standard template",
      "soThat": "buyers can use guided shopping in the store messaging channel",
      "scope": "Create a B2B guided shopping agent from the Agentforce for Guided Shopping - B2B template with its standard subagents and configure its messaging channel, store URLs and trusted site.",
      "outOfScope": "Agent data masking is disabled for agents; Commerce Product Details subagent does not support custom branding; Commerce Cart Management subagent supports only simple products; qualification rules and localization on Lightning web components are not supported; entitlement verification.",
      "route": "License-gated",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to create a Guided Shopping Agent for a B2B store from the standard template, so that buyers can use guided shopping in the store messaging channel.",
      "acceptanceCriteriaIds": [
        "US-078-AC-01",
        "US-078-AC-02"
      ],
      "docRefs": [
        "SRC-152",
        "SRC-150"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-079",
      "title": "Author subagents and control Agent Script transitions",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-064",
        "CAP-065"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to author subagents and control Agent Script flow and transitions",
      "soThat": "agent conversations follow the configured instructions and subagent flow",
      "scope": "Define subagents with a name, description, reasoning instructions, reasoning actions and agent actions, and control Agent Script execution through the start_agent router, subagent reasoning, one-way transitions and before_reasoning or after_reasoning blocks.",
      "outOfScope": "Agent topics renamed subagents beginning April 2026 with no change in functionality; unavailable subagents and actions due to org configuration or licenses; transitions discard the previous subagent prompt and after_reasoning does not run when a subagent transitions away; before_reasoning and after_reasoning are not supported with all subagent model configurations.",
      "route": "Build workflow",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to author subagents and control Agent Script flow and transitions, so that agent conversations follow the configured instructions and subagent flow.",
      "acceptanceCriteriaIds": [
        "US-079-AC-01",
        "US-079-AC-02",
        "US-079-AC-03",
        "US-079-AC-04"
      ],
      "docRefs": [
        "SRC-154",
        "SRC-155",
        "SRC-157",
        "SRC-159",
        "SRC-158"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-080",
      "title": "Connect custom agent actions to external services",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-067"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to connect a custom agent action to an external service or MuleSoft application programming interface (API)",
      "soThat": "agents can call external functionality and return the response as action outputs",
      "scope": "Create a custom agent action that calls an external service or MuleSoft API (application programming interface) and expose the response as action inputs and outputs.",
      "outOfScope": "Access depends on permissions, field-level security and sharing of the referenced functionality; external service and MuleSoft API availability and security boundaries require target-org verification.",
      "route": "Build integration",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to connect a custom agent action to an external service or MuleSoft application programming interface (API), so that agents can call external functionality and return the response as action outputs.",
      "acceptanceCriteriaIds": [
        "US-080-AC-01",
        "US-080-AC-02",
        "US-080-AC-03"
      ],
      "docRefs": [
        "SRC-160"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-081",
      "title": "Enhance agent action responses with custom user interface and citations",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-068"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to extend custom agent action responses with custom user interface (UI), Lightning types, global copy and Apex citations",
      "soThat": "buyers see richer action responses with cited sources",
      "scope": "Extend custom agent actions with custom Lightning Web Components, Lightning types, global copy and Apex citations for knowledge articles, PDF data and external URLs.",
      "outOfScope": "application programming interface (API)-based action OpenAPI document and API catalog deployment beyond the cited actions; action availability and security boundaries require org verification; custom user interface (UI) and citation behavior depend on the target org; citations show source URLs (uniform resource locators) when configured even if the domain is not in trusted URLs.",
      "route": "Build workflow",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to extend custom agent action responses with custom user interface (UI), Lightning types, global copy and Apex citations, so that buyers see richer action responses with cited sources.",
      "acceptanceCriteriaIds": [
        "US-081-AC-01",
        "US-081-AC-02",
        "US-081-AC-03"
      ],
      "docRefs": [
        "SRC-042",
        "SRC-156"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-082",
      "title": "Use standard agent actions",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-069"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to use the standard agent action catalog including B2B Commerce actions",
      "soThat": "agents can use standard actions such as Add Order to Cart and Look Up Order Summary for Commerce",
      "scope": "Use standard agent actions included with agents, including Agentforce Platform actions and B2B Commerce actions such as Add Order to Cart and Look Up Order Summary for Commerce.",
      "outOfScope": "Some standard actions are beta; some require additional licenses, permissions or per-user add-on subscriptions that are not technically enforced yet but will be; presence in documentation does not prove enablement in the target org; using standard actions consumes Einstein Requests if enabled and used.",
      "route": "OOTB",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to use the standard agent action catalog including B2B Commerce actions, so that agents can use standard actions such as Add Order to Cart and Look Up Order Summary for Commerce.",
      "acceptanceCriteriaIds": [
        "US-082-AC-01",
        "US-082-AC-02"
      ],
      "docRefs": [
        "SRC-043",
        "SRC-156"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-083",
      "title": "Apply Einstein Trust Layer and Agentforce guardrails",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-071"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to apply Einstein Trust Layer and Agentforce guardrails to agent conversations",
      "soThat": "agent interactions follow configured trust, safety and access controls",
      "scope": "Use Einstein Trust Layer and Agentforce guardrails for zero-data retention, dynamic grounding, prompt defense, toxicity detection, audit and feedback, instruction adherence, trusted URLs and Salesforce access controls.",
      "outOfScope": "Pattern-based and field-based data masking is disabled for agents and for prompt templates invoked through agent actions; unapproved URLs (uniform resource locators) are replaced with URL_Redacted; pattern-based detection cannot guarantee complete accuracy; Trust Layer services and configuration depend on enabled generative AI features and org settings.",
      "route": "Configurable",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to apply Einstein Trust Layer and Agentforce guardrails to agent conversations, so that agent interactions follow configured trust, safety and access controls.",
      "acceptanceCriteriaIds": [
        "US-083-AC-01",
        "US-083-AC-02",
        "US-083-AC-03",
        "US-083-AC-04"
      ],
      "docRefs": [
        "SRC-156",
        "SRC-184",
        "SRC-185",
        "SRC-186"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-084",
      "title": "Test agents and prompt templates in Agentforce Testing Center",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-072"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to run batch tests of agents and prompt templates in Agentforce Testing Center",
      "soThat": "I can check response accuracy, recognition and quality before release",
      "scope": "Run batch tests of agents and prompt templates for response accuracy, subagent and action recognition, knowledge retrieval and quality metrics such as completeness, coherence, conciseness, latency and instruction adherence.",
      "outOfScope": "Testing agents can modify customer relationship management (CRM) data, so Testing Center should be used only in a sandbox environment; availability depends on edition and add-on licenses; reported tools and metrics depend on enabled features and permissions in the target org.",
      "route": "License-gated",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to run batch tests of agents and prompt templates in Agentforce Testing Center, so that I can check response accuracy, recognition and quality before release.",
      "acceptanceCriteriaIds": [
        "US-084-AC-01",
        "US-084-AC-02"
      ],
      "docRefs": [
        "SRC-161",
        "SRC-163"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-085",
      "title": "Monitor agent performance with Agentforce Observability",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-073"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to monitor agent performance with Agentforce Observability",
      "soThat": "I can review agent sessions, analytics and health alerts after release",
      "scope": "Use Agent Analytics, session tracing, intent clustering and tagging, session and intent views and Agent Health alerts to monitor agent performance.",
      "outOfScope": "Availability depends on edition and add-on licenses; Session Tracing must be enabled before other observability tools have data; reported tools and metrics depend on enabled features and permissions in the target org; observability uses the Analytics Foundation data model.",
      "route": "License-gated",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to monitor agent performance with Agentforce Observability, so that I can review agent sessions, analytics and health alerts after release.",
      "acceptanceCriteriaIds": [
        "US-085-AC-01",
        "US-085-AC-02",
        "US-085-AC-03"
      ],
      "docRefs": [
        "SRC-162",
        "SRC-163"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-086",
      "title": "Query Data 360 with APIs and SDKs",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-076"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "an operations administrator",
      "iWant": "to integrate and query Data 360 with application programming interfaces (APIs) and software development kits (SDKs)",
      "soThat": "I can access profiles, calculated insights, identity resolution rulesets, data source records and metadata",
      "scope": "Use the Data 360 API (application programming interface), Connect API and SDKs (software development kits) to integrate data, run queries and access profiles, calculated insights, identity resolution rulesets, data source records and metadata.",
      "outOfScope": "Data 360 API is tenant specific and Connect API is part of the Salesforce Platform; API access, authentication and limits must be verified in the target org; Data 360 availability remains unverified; Connect API uses Apex classes for a subset of operations.",
      "route": "Build integration",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an operations administrator, I want to integrate and query Data 360 with application programming interfaces (APIs) and software development kits (SDKs), so that I can access profiles, calculated insights, identity resolution rulesets, data source records and metadata.",
      "acceptanceCriteriaIds": [
        "US-086-AC-01",
        "US-086-AC-02",
        "US-086-AC-03"
      ],
      "docRefs": [
        "SRC-045",
        "SRC-169"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-087",
      "title": "Create and activate Data 360 segments",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-080"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "an operations administrator",
      "iWant": "to create and activate Data 360 segments on data model objects",
      "soThat": "audiences can be published to activation targets",
      "scope": "Create standard, real-time, waterfall and dynamic segments on data model objects and publish them to activation targets on a schedule or on demand.",
      "outOfScope": "Composite keys require manual queries because Segment Canvas joins on a single field; real-time segments cannot use exclusion criteria or nested batch segments and do not support segment counts or manual publish; segmentation consumes Data 360 credits.",
      "route": "Configurable",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an operations administrator, I want to create and activate Data 360 segments on data model objects, so that audiences can be published to activation targets.",
      "acceptanceCriteriaIds": [
        "US-087-AC-01",
        "US-087-AC-02",
        "US-087-AC-03",
        "US-087-AC-04"
      ],
      "docRefs": [
        "SRC-173"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-088",
      "title": "Deploy Data 360 metadata with data kits",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-085"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "an operations administrator",
      "iWant": "to package and deploy Data 360 metadata with data kits",
      "soThat": "data streams, batch data transforms, calculated insights and data graphs reach the target org",
      "scope": "Package Data 360 metadata such as data streams, batch data transforms, calculated insights and data graphs in standard or DevOps data kits and deploy them to a target org data space.",
      "outOfScope": "Deployment follows the publisher-defined order and stops on failure; source and target project, database, dataset, schema and table names must match or deployment fails; standard data kits deploy to any data space while DevOps data kits deploy only to the same data space; deployment must be verified in the target org.",
      "route": "Configurable",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an operations administrator, I want to package and deploy Data 360 metadata with data kits, so that data streams, batch data transforms, calculated insights and data graphs reach the target org.",
      "acceptanceCriteriaIds": [
        "US-088-AC-01",
        "US-088-AC-02",
        "US-088-AC-03",
        "US-088-AC-04"
      ],
      "docRefs": [
        "SRC-180",
        "SRC-181"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-089",
      "title": "Track Data 360 credit consumption",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-087"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "an operations administrator",
      "iWant": "to track Data 360 credit consumption in Digital Wallet",
      "soThat": "I can see how usage maps to Data Services credits or Flex Credits",
      "scope": "Monitor Data 360 usage in Digital Wallet and map consumed usage types to Data Services credits or Flex Credits based on the org license and contract.",
      "outOfScope": "Billing depends on the org license and contract; credits before and after February 24, 2026 use different models; Flex Credit multipliers and volume tiers are not verified; Data 360 Profiles licenses unmeter some usage types; actual rates must be confirmed in the contract.",
      "route": "License-gated",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an operations administrator, I want to track Data 360 credit consumption in Digital Wallet, so that I can see how usage maps to Data Services credits or Flex Credits.",
      "acceptanceCriteriaIds": [
        "US-089-AC-01",
        "US-089-AC-02",
        "US-089-AC-04"
      ],
      "docRefs": [
        "SRC-187",
        "SRC-188"
      ],
      "dataEntityIds": []
    },
    {
      "id": "US-090",
      "title": "Suggest and apply account field updates",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-091"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to let Agentforce Account Management suggest and apply account field updates",
      "soThat": "account text fields stay current from recent notes, calls and emails",
      "scope": "Keep account text fields current from recent notes, calls and emails with automatic updates or suggestions that a user can accept, decline or edit in the Account Intelligence view.",
      "outOfScope": "Notifications for account field updates are not available in Slack; admin setup is required for each field to update automatically or require review; behavior and permissions must be verified in the target org.",
      "route": "License-gated",
      "requirementSource": "DEC-004",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to let Agentforce Account Management suggest and apply account field updates, so that account text fields stay current from recent notes, calls and emails.",
      "acceptanceCriteriaIds": [
        "US-090-AC-01",
        "US-090-AC-02",
        "US-090-AC-03",
        "US-090-AC-04"
      ],
      "docRefs": [
        "SRC-153"
      ],
      "dataEntityIds": []
    }
  ],
  "acceptanceCriteria": [
    {
      "id": "US-001-AC-01",
      "storyId": "US-001",
      "type": "Positive",
      "tags": [
        "@US-001-AC-01",
        "@positive",
        "@opt-cap005-01",
        "@opt-cap005-02",
        "@opt-cap005-04"
      ],
      "scenario": "Quantity rule is shown and applied",
      "given": [
        "an authorized buyer opens a product with a configured purchase quantity rule",
        "the rule display is enabled with minimum 5, maximum 50 and increment 5"
      ],
      "when": [
        "selects a quantity allowed by the rule"
      ],
      "then": [
        "minimum 5, maximum 50 and increment 5 are shown and the selected quantity is accepted"
      ],
      "evidence": "Product page quantity display and accepted cart quantity; rule display on the product page from screen map, SRC-001 documents rule values only",
      "sourceIds": [
        "SRC-001",
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-001-AC-02",
      "storyId": "US-001",
      "type": "Negative",
      "tags": [
        "@US-001-AC-02",
        "@negative",
        "@opt-cap005-01",
        "@opt-cap005-08"
      ],
      "scenario": "Reject or correct an invalid quantity",
      "given": [
        "a cart line with a valid quantity",
        "the configured rule is minimum 5, maximum 50, increment 5"
      ],
      "when": [
        "the buyer sets a quantity that is not a multiple of the increment"
      ],
      "then": [
        "the cart line does not keep that quantity"
      ],
      "evidence": "Cart line quantity after each invalid attempt",
      "sourceIds": [
        "SRC-001",
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-002-AC-01",
      "storyId": "US-002",
      "type": "Positive",
      "tags": [
        "@US-002-AC-01",
        "@positive",
        "@opt-cap005-01",
        "@opt-cap005-03"
      ],
      "scenario": "Review cart lines and subtotal",
      "given": [
        "an authorized buyer has a cart with a priced product at a valid quantity and no promotion"
      ],
      "when": [
        "the buyer reviews the cart"
      ],
      "then": [
        "the product, quantity and product subtotal are displayed"
      ],
      "evidence": "Cart line and subtotal display",
      "sourceIds": [
        "SRC-002",
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-002-AC-02",
      "storyId": "US-002",
      "type": "Positive",
      "tags": [
        "@US-002-AC-02",
        "@positive",
        "@opt-cap005-01"
      ],
      "scenario": "Change a cart line to a valid quantity",
      "given": [
        "a cart line with a valid quantity"
      ],
      "when": [
        "the buyer changes the quantity to a valid value"
      ],
      "then": [
        "the cart line and product subtotal recalculate"
      ],
      "evidence": "Recalculated cart line and product subtotal",
      "sourceIds": [
        "SRC-002",
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-002-AC-03",
      "storyId": "US-002",
      "type": "Permission",
      "tags": [
        "@US-002-AC-03",
        "@permission",
        "@opt-cap005-01"
      ],
      "scenario": "Deny access to another account cart",
      "given": [
        "a buyer is authorized for Account A and not for Account B"
      ],
      "when": [
        "the buyer attempts to open or change a cart line belonging to Account B"
      ],
      "then": [
        "access is denied without exposing product, price or quantity and no cart line changes"
      ],
      "evidence": "Access denial response and unchanged Account B cart line; cross-account denial not in excerpts, sharing behavior inferred",
      "sourceIds": [
        "SRC-002",
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-002-AC-04",
      "storyId": "US-002",
      "type": "Positive",
      "tags": [
        "@US-002-AC-04",
        "@positive",
        "@opt-cap005-01"
      ],
      "scenario": "Remove the last cart line",
      "given": [
        "a cart with one cart line"
      ],
      "when": [
        "the buyer removes the last line"
      ],
      "then": [
        "the line is removed",
        "the empty cart state appears"
      ],
      "evidence": "Empty-cart state and cart line count of zero",
      "sourceIds": [
        "SRC-002",
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-003-AC-01",
      "storyId": "US-003",
      "type": "Positive",
      "tags": [
        "@US-003-AC-01",
        "@positive",
        "@opt-cap006-01",
        "@opt-cap006-02",
        "@opt-cap006-03",
        "@opt-cap006-04"
      ],
      "scenario": "Submit a purchase order checkout",
      "given": [
        "an authorized buyer on an active account has a cart that passes validation",
        "delivery and tax are configured",
        "a published purchase order component is available",
        "the buyer has entered a valid purchase order reference and reviewed the recalculated charges"
      ],
      "when": [
        "the buyer submits the order"
      ],
      "then": [
        "an order confirmation reference is shown"
      ],
      "evidence": "Confirmation reference and the created order record; purchase-order field not in excerpts; SRC-003 documents order creation on place order",
      "sourceIds": [
        "SRC-002",
        "SRC-003"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-003-AC-02",
      "storyId": "US-003",
      "type": "Negative",
      "tags": [
        "@US-003-AC-02",
        "@negative",
        "@opt-cap006-01"
      ],
      "scenario": "Block a missing purchase order reference",
      "given": [
        "an authorized buyer has a cart that passes validation",
        "the purchase order reference is empty"
      ],
      "when": [
        "the buyer attempts to submit the order"
      ],
      "then": [
        "submission is blocked with an actionable error and no confirmation reference is issued"
      ],
      "evidence": "Validation error and absence of confirmation reference; validation message not in excerpts",
      "sourceIds": [
        "SRC-002",
        "SRC-003"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-003-AC-03",
      "storyId": "US-003",
      "type": "Failure",
      "tags": [
        "@US-003-AC-03",
        "@failure",
        "@opt-cap006-01"
      ],
      "scenario": "Reconcile an uncertain submission before retry",
      "given": [
        "the buyer has submitted a purchase order checkout and the outcome is pending or failed"
      ],
      "when": [
        "the buyer attempts to retry the submission"
      ],
      "then": [
        "the existing pending or failed submission status is shown",
        "no second order reference is created"
      ],
      "evidence": "Submission status and single order record; duplicate prevention inferred; SRC-003 says Start Checkout reuses an existing session ; Edge case, owner decision OQ-01: not tested",
      "sourceIds": [
        "SRC-002",
        "SRC-003"
      ],
      "verificationStatus": "NOT RUN",
      "status": "NOT AUTOMATED"
    },
    {
      "id": "US-004-AC-01",
      "storyId": "US-004",
      "type": "Positive",
      "tags": [
        "@US-004-AC-01",
        "@positive",
        "@opt-cap007-01",
        "@opt-cap007-02",
        "@opt-cap007-03"
      ],
      "scenario": "Enable a business account as a buyer",
      "given": [
        "a B2B Lightning Web Runtime (LWR) store exists",
        "a business account exists",
        "a contact exists on the account",
        "the account currency is set"
      ],
      "when": [
        "the administrator selects Enable as Buyer on the business account"
      ],
      "then": [
        "the business account is enabled as a buyer account"
      ],
      "evidence": "Account record shows buyer enabled",
      "sourceIds": [
        "SRC-085",
        "SRC-086"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-004-AC-02",
      "storyId": "US-004",
      "type": "Positive",
      "tags": [
        "@US-004-AC-02",
        "@positive",
        "@opt-cap007-01",
        "@opt-cap007-02"
      ],
      "scenario": "Enable a person account as a buyer",
      "given": [
        "a B2B Lightning Web Runtime (LWR) store exists",
        "a person account exists"
      ],
      "when": [
        "the administrator enables the person account as a buyer account"
      ],
      "then": [
        "the person account is enabled as a buyer account"
      ],
      "evidence": "Account record shows buyer enabled for the person account",
      "sourceIds": [
        "SRC-085"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-004-AC-03",
      "storyId": "US-004",
      "type": "Positive",
      "tags": [
        "@US-004-AC-03",
        "@positive",
        "@opt-cap007-01",
        "@opt-cap007-04",
        "@opt-cap007-05"
      ],
      "scenario": "Enable a contact as a customer user",
      "given": [
        "a business account is enabled as a buyer",
        "a contact exists on the account",
        "an External Apps license or higher, a profile and the Buyer permission set are available"
      ],
      "when": [
        "the administrator enables the contact as a customer user"
      ],
      "then": [
        "the contact is enabled as a customer user for the buyer account"
      ],
      "evidence": "A customer user exists for the contact with the chosen license, profile and permission set",
      "sourceIds": [
        "SRC-086"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-004-AC-04",
      "storyId": "US-004",
      "type": "Permission",
      "tags": [
        "@US-004-AC-04",
        "@permission",
        "@opt-cap007-05"
      ],
      "scenario": "Deny store access without the Buyer permission set",
      "given": [
        "a contact is enabled as a customer user",
        "that customer user has no Buyer permission set"
      ],
      "when": [
        "the customer user signs in to the store"
      ],
      "then": [
        "store access is denied"
      ],
      "evidence": "Store access is denied for the contact",
      "sourceIds": [
        "SRC-032"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-005-AC-01",
      "storyId": "US-005",
      "type": "Positive",
      "tags": [
        "@US-005-AC-01",
        "@positive",
        "@opt-cap008-01",
        "@opt-cap008-04"
      ],
      "scenario": "Assign buyer accounts to an account based buyer group",
      "given": [
        "an account based buyer group exists",
        "buyer accounts exist",
        "an administrator has permission to manage buyer group members"
      ],
      "when": [
        "the administrator assigns buyer accounts to the buyer group"
      ],
      "then": [
        "the accounts are listed as buyer group members"
      ],
      "evidence": "Buyer group member records for the assigned accounts",
      "sourceIds": [
        "SRC-087"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-005-AC-02",
      "storyId": "US-005",
      "type": "Positive",
      "tags": [
        "@US-005-AC-02",
        "@positive",
        "@opt-cap008-01",
        "@opt-cap008-03",
        "@opt-cap008-05",
        "@opt-cap008-06"
      ],
      "scenario": "Associate a buyer group with a store",
      "given": [
        "an account based buyer group exists",
        "a B2B store exists",
        "entitlement policies and price books exist for the buyer population"
      ],
      "when": [
        "the administrator associates the buyer group with the store"
      ],
      "then": [
        "the store is associated with the buyer group"
      ],
      "evidence": "Buyer group store association record",
      "sourceIds": [
        "SRC-085",
        "SRC-088"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-005-AC-03",
      "storyId": "US-005",
      "type": "Permission",
      "tags": [
        "@US-005-AC-03",
        "@permission",
        "@opt-cap008-07"
      ],
      "scenario": "Deny unassigning another user's account without Modify All Data",
      "given": [
        "an account was added to the buyer group by another user",
        "a user can edit the buyer group but does not have Modify All Data on Buyer Group"
      ],
      "when": [
        "the user attempts to unassign the account from the buyer group"
      ],
      "then": [
        "the unassignment is denied",
        "the account remains a buyer group member"
      ],
      "evidence": "Permission response and remaining buyer group member record",
      "sourceIds": [
        "SRC-087"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-006-AC-01",
      "storyId": "US-006",
      "type": "Positive",
      "tags": [
        "@US-006-AC-01",
        "@positive",
        "@opt-cap011-01",
        "@opt-cap011-02"
      ],
      "scenario": "View profile details",
      "given": [
        "an authenticated buyer exists",
        "the buyer account and contact exist",
        "the My Account, Profile and Change Password pages are available"
      ],
      "when": [
        "the buyer opens the Profile page"
      ],
      "then": [
        "profile details for the buyer are shown"
      ],
      "evidence": "Profile page displays buyer profile details",
      "sourceIds": [
        "SRC-004",
        "SRC-076",
        "SRC-083"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-006-AC-02",
      "storyId": "US-006",
      "type": "Positive",
      "tags": [
        "@US-006-AC-02",
        "@positive",
        "@opt-cap011-01",
        "@opt-cap011-02"
      ],
      "scenario": "Change the account password",
      "given": [
        "an authenticated buyer exists",
        "the Change Password page is available"
      ],
      "when": [
        "the buyer submits a valid password change"
      ],
      "then": [
        "the password is changed and the page shows the success state"
      ],
      "evidence": "Change Password page success state; success and validation display inferred, not in excerpts",
      "sourceIds": [
        "SRC-004",
        "SRC-083"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-006-AC-03",
      "storyId": "US-006",
      "type": "Failure",
      "tags": [
        "@US-006-AC-03",
        "@failure",
        "@opt-cap011-01",
        "@opt-cap011-08"
      ],
      "scenario": "Reject a password change with validation feedback",
      "given": [
        "an authenticated buyer is on the Change Password page"
      ],
      "when": [
        "the buyer submits a new password that fails configured validation"
      ],
      "then": [
        "validation feedback is shown",
        "the password is not changed"
      ],
      "evidence": "Validation feedback on the Change Password page and unchanged password state; success and validation display inferred, not in excerpts",
      "sourceIds": [
        "SRC-004",
        "SRC-083"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-007-AC-01",
      "storyId": "US-007",
      "type": "Positive",
      "tags": [
        "@US-007-AC-01",
        "@positive",
        "@opt-cap011-01",
        "@opt-cap011-02",
        "@opt-cap011-03",
        "@opt-cap011-04"
      ],
      "scenario": "Add a saved address",
      "given": [
        "an authenticated buyer exists",
        "the buyer account and contact exist",
        "the Address List and Address Form pages are available"
      ],
      "when": [
        "the buyer saves a billing or shipping address"
      ],
      "then": [
        "the address appears in the Address List with the selected type"
      ],
      "evidence": "Address List row and Contact Point Address record for the buyer account",
      "sourceIds": [
        "SRC-004",
        "SRC-076",
        "SRC-089"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-007-AC-02",
      "storyId": "US-007",
      "type": "Positive",
      "tags": [
        "@US-007-AC-02",
        "@positive",
        "@opt-cap011-01",
        "@opt-cap011-03",
        "@opt-cap011-04"
      ],
      "scenario": "Edit a saved address",
      "given": [
        "an authenticated buyer has a saved billing address",
        "the Address List and Address Form pages are available"
      ],
      "when": [
        "the buyer saves an edit to the saved address"
      ],
      "then": [
        "the updated address appears in the Address List"
      ],
      "evidence": "Updated Address List row and Contact Point Address record",
      "sourceIds": [
        "SRC-004",
        "SRC-076",
        "SRC-089"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-007-AC-03",
      "storyId": "US-007",
      "type": "Failure",
      "tags": [
        "@US-007-AC-03",
        "@failure",
        "@opt-cap011-01",
        "@opt-cap011-06"
      ],
      "scenario": "Reject a country or state value that is not in ISO format",
      "given": [
        "an authenticated buyer is on the Address Form page"
      ],
      "when": [
        "the buyer submits a country or state value that is not an ISO code"
      ],
      "then": [
        "the address is not saved with that value"
      ],
      "evidence": "No Contact Point Address record stores a non-ISO country or state value",
      "sourceIds": [
        "SRC-004",
        "SRC-076",
        "SRC-089"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-007-AC-04",
      "storyId": "US-007",
      "type": "Boundary",
      "tags": [
        "@US-007-AC-04",
        "@boundary",
        "@opt-cap011-01",
        "@opt-cap011-03",
        "@opt-cap011-05"
      ],
      "scenario": "Reject an address above the account limit",
      "given": [
        "the buyer account has 2,000 contact point addresses",
        "the buyer is on the Address Form page"
      ],
      "when": [
        "the buyer submits another address"
      ],
      "then": [
        "the address is not saved",
        "the account still has 2,000 contact point addresses"
      ],
      "evidence": "Account Contact Point Address count remains 2,000 and no new address appears; storefront behavior at the limit inferred from admin documentation ; Platform limit, owner decision OQ-04: not tested",
      "sourceIds": [
        "SRC-004",
        "SRC-076",
        "SRC-089"
      ],
      "verificationStatus": "NOT RUN",
      "status": "NOT AUTOMATED"
    },
    {
      "id": "US-008-AC-01",
      "storyId": "US-008",
      "type": "Positive",
      "tags": [
        "@US-008-AC-01",
        "@positive",
        "@opt-cap011-01",
        "@opt-cap011-03",
        "@opt-cap011-13",
        "@opt-cap011-14"
      ],
      "scenario": "Remove the only saved address",
      "given": [
        "an authenticated buyer has one saved address",
        "the Address List page is available"
      ],
      "when": [
        "the buyer removes the saved address"
      ],
      "then": [
        "the address is removed from the Address List",
        "the empty state is shown"
      ],
      "evidence": "Address List empty state and Contact Point Address record removal",
      "sourceIds": [
        "SRC-004",
        "SRC-076",
        "SRC-089"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-008-AC-02",
      "storyId": "US-008",
      "type": "Negative",
      "tags": [
        "@US-008-AC-02",
        "@negative",
        "@opt-cap011-01",
        "@opt-cap011-03",
        "@opt-cap011-14"
      ],
      "scenario": "Cancel removal of a saved address",
      "given": [
        "an authenticated buyer has a saved address",
        "the Address List page is available"
      ],
      "when": [
        "the buyer cancels the delete confirmation"
      ],
      "then": [
        "the address remains in the Address List"
      ],
      "evidence": "Address List still shows the saved address; delete confirmation from screen keyStates, not in excerpts",
      "sourceIds": [
        "SRC-004",
        "SRC-076",
        "SRC-089"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-009-AC-01",
      "storyId": "US-009",
      "type": "Positive",
      "tags": [
        "@US-009-AC-01",
        "@positive",
        "@opt-cap009-01",
        "@opt-cap009-02",
        "@opt-cap009-03",
        "@opt-cap009-04",
        "@opt-cap009-05"
      ],
      "scenario": "Register a buyer from the Register page",
      "given": [
        "the store is published",
        "site membership is configured for the customer profile",
        "self registration is enabled with an account record type and optional permission set group"
      ],
      "when": [
        "the visitor submits the registration form with valid details"
      ],
      "then": [
        "a buyer account is created for the visitor",
        "the Register page shows a success or verification pending state"
      ],
      "evidence": "Buyer account record and Register page confirmation state; display state from screen keyStates, not in excerpts",
      "sourceIds": [
        "SRC-030",
        "SRC-083"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-009-AC-02",
      "storyId": "US-009",
      "type": "Boundary",
      "tags": [
        "@US-009-AC-02",
        "@boundary",
        "@opt-cap009-01",
        "@opt-cap009-04",
        "@opt-cap009-06"
      ],
      "scenario": "Assign the maximum default buyer groups",
      "given": [
        "self registration is configured with 20 default account based buyer groups"
      ],
      "when": [
        "the visitor completes self registration"
      ],
      "then": [
        "the new buyer account is assigned to the 20 default buyer groups"
      ],
      "evidence": "Buyer group membership records show 20 default groups",
      "sourceIds": [
        "SRC-030"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-009-AC-03",
      "storyId": "US-009",
      "type": "Failure",
      "tags": [
        "@US-009-AC-03",
        "@failure",
        "@opt-cap009-01",
        "@opt-cap009-08"
      ],
      "scenario": "Reject an invalid registration form",
      "given": [
        "the Register page is available with self registration enabled"
      ],
      "when": [
        "the visitor submits the registration form with invalid or missing details"
      ],
      "then": [
        "the Register page shows an error state",
        "no buyer account is created"
      ],
      "evidence": "Register page error state and no new buyer account record; display state from screen keyStates, not in excerpts",
      "sourceIds": [
        "SRC-030",
        "SRC-083"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-010-AC-01",
      "storyId": "US-010",
      "type": "Positive",
      "tags": [
        "@US-010-AC-01",
        "@positive",
        "@opt-cap010-01",
        "@opt-cap010-02",
        "@opt-cap010-03"
      ],
      "scenario": "Browse the store as a guest",
      "given": [
        "guest access is enabled",
        "entitlements and price books are assigned to the market",
        "product field level security allows guest search fields"
      ],
      "when": [
        "the guest shopper browses the store"
      ],
      "then": [
        "the guest sees products allowed by the guest buyer profile entitlements"
      ],
      "evidence": "Guest storefront product view",
      "sourceIds": [
        "SRC-084"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-010-AC-02",
      "storyId": "US-010",
      "type": "Positive",
      "tags": [
        "@US-010-AC-02",
        "@positive",
        "@opt-cap010-01",
        "@opt-cap010-04"
      ],
      "scenario": "Keep a guest cart after sign in",
      "given": [
        "Preserve Guest Cart is enabled",
        "the guest has items in the cart"
      ],
      "when": [
        "the guest signs in to the store"
      ],
      "then": [
        "the guest cart items remain in the cart"
      ],
      "evidence": "Cart lines before and after sign-in",
      "sourceIds": [
        "SRC-084"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-010-AC-03",
      "storyId": "US-010",
      "type": "Failure",
      "tags": [
        "@US-010-AC-03",
        "@failure",
        "@opt-cap010-01"
      ],
      "scenario": "Block guest browsing when guest access is disabled",
      "given": [
        "guest access is disabled for the store"
      ],
      "when": [
        "an unauthenticated shopper opens the store"
      ],
      "then": [
        "guest browsing is not available",
        "the shopper cannot view guest products"
      ],
      "evidence": "Guest buyer profile has no assigned buyer groups and the storefront shows no guest products",
      "sourceIds": [
        "SRC-084"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-011-AC-01",
      "storyId": "US-011",
      "type": "Positive",
      "tags": [
        "@US-011-AC-01",
        "@positive",
        "@opt-cap012-01",
        "@opt-cap012-02",
        "@opt-cap012-03"
      ],
      "scenario": "Sign in from the Login page",
      "given": [
        "the Experience Cloud site login pages are configured and published",
        "a registered buyer user exists"
      ],
      "when": [
        "the buyer submits valid sign in credentials"
      ],
      "then": [
        "the buyer is signed in to the store"
      ],
      "evidence": "Signed-in session",
      "sourceIds": [
        "SRC-083"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-011-AC-02",
      "storyId": "US-011",
      "type": "Positive",
      "tags": [
        "@US-011-AC-02",
        "@positive",
        "@opt-cap012-01",
        "@opt-cap012-02"
      ],
      "scenario": "Submit a forgot password request",
      "given": [
        "the Forgot Password page is available"
      ],
      "when": [
        "the buyer submits the Forgot Password form"
      ],
      "then": [
        "the page shows the submitted state"
      ],
      "evidence": "Forgot Password page submitted state; display state from screen keyStates, not in excerpts",
      "sourceIds": [
        "SRC-083"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-011-AC-03",
      "storyId": "US-011",
      "type": "Failure",
      "tags": [
        "@US-011-AC-03",
        "@failure",
        "@opt-cap012-01",
        "@opt-cap012-06"
      ],
      "scenario": "Reject invalid login credentials",
      "given": [
        "the Login page is available"
      ],
      "when": [
        "the buyer submits invalid sign in credentials"
      ],
      "then": [
        "the Login page shows a validation error"
      ],
      "evidence": "Validation error on the Login page and no signed-in session; display state from screen keyStates, not in excerpts",
      "sourceIds": [
        "SRC-083"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-012-AC-01",
      "storyId": "US-012",
      "type": "Positive",
      "tags": [
        "@US-012-AC-01",
        "@positive",
        "@opt-cap013-01",
        "@opt-cap013-02",
        "@opt-cap013-04",
        "@opt-cap013-05",
        "@opt-cap013-07"
      ],
      "scenario": "Switch to an external managed account and buy for it",
      "given": [
        "the buyer manager has the Buyer Manager permission set with system permissions and Customer Community Plus",
        "accounts are in buyer groups assigned to the same store",
        "a business external managed account is configured with Buy For access",
        "Account Switcher is on the profile menu"
      ],
      "when": [
        "the buyer manager selects the external managed account from Account Switcher"
      ],
      "then": [
        "the store context switches to the external account",
        "the buyer manager can place an order for that account"
      ],
      "evidence": "Effective account context and order reference for the external account",
      "sourceIds": [
        "SRC-032",
        "SRC-085",
        "SRC-090"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-012-AC-02",
      "storyId": "US-012",
      "type": "Permission",
      "tags": [
        "@US-012-AC-02",
        "@permission",
        "@opt-cap013-01",
        "@opt-cap013-03"
      ],
      "scenario": "Deny user management without delegated rights",
      "given": [
        "the buyer manager can switch to the external account with Buy For access",
        "the buyer manager lacks delegated external user administration"
      ],
      "when": [
        "the buyer manager attempts to manage users for the external account"
      ],
      "then": [
        "user management is denied",
        "external account users remain unchanged"
      ],
      "evidence": "Permission response and external account user list",
      "sourceIds": [
        "SRC-090"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-012-AC-03",
      "storyId": "US-012",
      "type": "Boundary",
      "tags": [
        "@US-012-AC-03",
        "@boundary",
        "@opt-cap013-06"
      ],
      "scenario": "Stop at the external managed account limit",
      "given": [
        "the buyer manager has 200 external managed accounts"
      ],
      "when": [
        "an administrator attempts to configure another external managed account for the buyer manager"
      ],
      "then": [
        "the additional external managed account is not created",
        "the count remains 200"
      ],
      "evidence": "External Managed Account count remains 200; behavior beyond 200 inferred from the documented limit ; Platform limit, owner decision OQ-04: not tested",
      "sourceIds": [
        "SRC-090"
      ],
      "verificationStatus": "NOT RUN",
      "status": "NOT AUTOMATED"
    },
    {
      "id": "US-018-AC-01",
      "storyId": "US-018",
      "type": "Positive",
      "tags": [
        "@US-018-AC-01",
        "@positive",
        "@opt-cap019-01",
        "@opt-cap019-02",
        "@opt-cap019-03",
        "@opt-cap019-04"
      ],
      "scenario": "Assign price books to the store and buyer group",
      "given": [
        "products with price book entries exist",
        "market and currency setup exists",
        "a store and buyer group exist"
      ],
      "when": [
        "the administrator assigns price books to the store and buyer group"
      ],
      "then": [
        "the assigned price books are available for the buyer context"
      ],
      "evidence": "Store and buyer group price book assignments",
      "sourceIds": [
        "SRC-010",
        "SRC-011",
        "SRC-027",
        "SRC-028"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-018-AC-02",
      "storyId": "US-018",
      "type": "Positive",
      "tags": [
        "@US-018-AC-02",
        "@positive",
        "@opt-cap019-01",
        "@opt-cap019-02"
      ],
      "scenario": "Resolve a product price for a buyer",
      "given": [
        "a product has a price book entry in the buyer price book"
      ],
      "when": [
        "the buyer views the product price"
      ],
      "then": [
        "the product shows the lowest price among the store's price books"
      ],
      "evidence": "Displayed product price and matching price book entry",
      "sourceIds": [
        "SRC-028"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-018-AC-03",
      "storyId": "US-018",
      "type": "Negative",
      "tags": [
        "@US-018-AC-03",
        "@negative",
        "@opt-cap019-01"
      ],
      "scenario": "Ignore an unassigned price book",
      "given": [
        "a price book is not assigned to the store or buyer group"
      ],
      "when": [
        "the buyer views the product price"
      ],
      "then": [
        "the unassigned price book entry is not used for the displayed price"
      ],
      "evidence": "Displayed price does not match the unassigned price book entry; exclusion of unassigned price books inferred",
      "sourceIds": [
        "SRC-010",
        "SRC-027"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-019-AC-01",
      "storyId": "US-019",
      "type": "Positive",
      "tags": [
        "@US-019-AC-01",
        "@positive",
        "@opt-cap020-01",
        "@opt-cap020-02",
        "@opt-cap020-03"
      ],
      "scenario": "Apply a quantity tier adjustment",
      "given": [
        "price book entries exist",
        "a pricing procedure is configured",
        "a price adjustment schedule has quantity tiers"
      ],
      "when": [
        "the buyer quantity reaches a configured tier"
      ],
      "then": [
        "the tier price adjustment applies to the product price"
      ],
      "evidence": "Applied price adjustment schedule and displayed tier price",
      "sourceIds": [
        "SRC-011",
        "SRC-093"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-019-AC-02",
      "storyId": "US-019",
      "type": "Boundary",
      "tags": [
        "@US-019-AC-02",
        "@boundary",
        "@opt-cap020-01"
      ],
      "scenario": "Apply the adjacent tier at a configured boundary",
      "given": [
        "a tier starts at a whole quantity"
      ],
      "when": [
        "the buyer enters a fractional quantity just below that tier start"
      ],
      "then": [
        "the lower tier applies and the fractional quantity still shows in the cart"
      ],
      "evidence": "Displayed price at the tier boundary matches the configured tier",
      "sourceIds": [
        "SRC-093"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-019-AC-03",
      "storyId": "US-019",
      "type": "Positive",
      "tags": [
        "@US-019-AC-03",
        "@positive",
        "@opt-cap020-01"
      ],
      "scenario": "Apply an override tier price",
      "given": [
        "a tier uses Override exact selling price"
      ],
      "when": [
        "the buyer quantity reaches that tier"
      ],
      "then": [
        "the product price equals the override price"
      ],
      "evidence": "Displayed product price equals the override price",
      "sourceIds": [
        "SRC-093"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-020-AC-01",
      "storyId": "US-020",
      "type": "Positive",
      "tags": [
        "@US-020-AC-01",
        "@positive",
        "@opt-cap021-01",
        "@opt-cap021-02",
        "@opt-cap021-03",
        "@opt-cap021-04"
      ],
      "scenario": "Apply a contract price for a contracted buyer",
      "given": [
        "Commerce pricing entitlements are configured",
        "a contracted buyer and contracted product exist",
        "price books and pricing procedures are configured"
      ],
      "when": [
        "the contracted buyer views the contracted product price"
      ],
      "then": [
        "the contract price replaces the standard price book price on store pages"
      ],
      "evidence": "Contract price book entry and displayed buyer price",
      "sourceIds": [
        "SRC-094"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-020-AC-02",
      "storyId": "US-020",
      "type": "Positive",
      "tags": [
        "@US-020-AC-02",
        "@positive",
        "@opt-cap021-01",
        "@opt-cap021-03"
      ],
      "scenario": "Resolve contract pricing through the pricing procedure",
      "given": [
        "a contract price and a volume adjustment exist"
      ],
      "when": [
        "the buyer quantity meets the volume condition"
      ],
      "then": [
        "the volume adjustment applies on top of the contract price"
      ],
      "evidence": "Displayed price includes the volume adjustment over the contract price",
      "sourceIds": [
        "SRC-094"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-021-AC-01",
      "storyId": "US-021",
      "type": "Positive",
      "tags": [
        "@US-021-AC-01",
        "@positive",
        "@opt-cap022-01",
        "@opt-cap022-02",
        "@opt-cap022-03",
        "@opt-cap022-04"
      ],
      "scenario": "Create a promotion targeted to a buyer group and category",
      "given": [
        "promotion segments and rules exist",
        "products or categories are available to target",
        "store and buyer group assignments exist"
      ],
      "when": [
        "the administrator creates a promotion with an audience and target"
      ],
      "then": [
        "the promotion is saved with its audience and target"
      ],
      "evidence": "Promotion record with eligibility rule and target",
      "sourceIds": [
        "SRC-029",
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-021-AC-02",
      "storyId": "US-021",
      "type": "Positive",
      "tags": [
        "@US-021-AC-02",
        "@positive",
        "@opt-cap022-01"
      ],
      "scenario": "Apply an eligible promotion in the cart",
      "given": [
        "a promotion is active for the buyer group and targeted product"
      ],
      "when": [
        "an eligible buyer adds the targeted product to the cart"
      ],
      "then": [
        "the eligible promotion discount is applied to the cart price"
      ],
      "evidence": "Cart line and applied promotion showing the discount",
      "sourceIds": [
        "SRC-003",
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-021-AC-03",
      "storyId": "US-021",
      "type": "Negative",
      "tags": [
        "@US-021-AC-03",
        "@negative",
        "@opt-cap022-01"
      ],
      "scenario": "Skip a promotion when the buyer is ineligible",
      "given": [
        "a promotion targets a buyer group that does not include the buyer"
      ],
      "when": [
        "the buyer adds the targeted product to the cart"
      ],
      "then": [
        "the promotion is not applied to the cart"
      ],
      "evidence": "Cart shows no applied promotion for the ineligible buyer; buyer group eligibility inferred from SRC-029 audience rules",
      "sourceIds": [
        "SRC-029",
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-022-AC-01",
      "storyId": "US-022",
      "type": "Positive",
      "tags": [
        "@US-022-AC-01",
        "@positive",
        "@opt-cap023-01",
        "@opt-cap023-02",
        "@opt-cap023-03"
      ],
      "scenario": "Apply a valid coupon code",
      "given": [
        "a manual promotion and coupon exist",
        "the Promotions component is on the Cart page",
        "the buyer has an eligible cart"
      ],
      "when": [
        "the buyer enters a valid coupon code"
      ],
      "then": [
        "the promotion is applied and the cart price adjustment is shown"
      ],
      "evidence": "Applied promotion and cart price adjustment on the Cart page",
      "sourceIds": [
        "SRC-004",
        "SRC-021",
        "SRC-029"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-022-AC-02",
      "storyId": "US-022",
      "type": "Positive",
      "tags": [
        "@US-022-AC-02",
        "@positive",
        "@opt-cap023-01"
      ],
      "scenario": "Show applied promotions and adjustments",
      "given": [
        "a coupon is applied to the buyer cart"
      ],
      "when": [
        "the buyer views the cart summary"
      ],
      "then": [
        "the applied promotion and cart price adjustment are displayed"
      ],
      "evidence": "Cart summary with applied promotion and adjustment",
      "sourceIds": [
        "SRC-004",
        "SRC-021"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-022-AC-03",
      "storyId": "US-022",
      "type": "Negative",
      "tags": [
        "@US-022-AC-03",
        "@negative",
        "@opt-cap023-01",
        "@opt-cap023-04"
      ],
      "scenario": "Do not apply a coupon to a quoted cart",
      "given": [
        "the buyer cart contains quoted items"
      ],
      "when": [
        "the buyer enters a coupon code"
      ],
      "then": [
        "the coupon is not applied to the quoted cart"
      ],
      "evidence": "Cart shows no coupon adjustment for the quoted item",
      "sourceIds": [
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-023-AC-01",
      "storyId": "US-023",
      "type": "Positive",
      "tags": [
        "@US-023-AC-01",
        "@positive",
        "@opt-cap024-01",
        "@opt-cap024-02",
        "@opt-cap024-04"
      ],
      "scenario": "Request a quote from the Product Detail page",
      "given": [
        "Quotes are enabled in Quotes Settings",
        "the Request Quote for Product component is on the product page",
        "the buyer has entered a quantity and target price"
      ],
      "when": [
        "the buyer submits the quote request"
      ],
      "then": [
        "the quote request is created and the Quote Confirmation page is shown"
      ],
      "evidence": "Quote record with line item and Quote Confirmation page; Quote Confirmation page from screen keyStates, not in excerpts; target price documented for cart requests (SRC-091)",
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-023-AC-02",
      "storyId": "US-023",
      "type": "Positive",
      "tags": [
        "@US-023-AC-02",
        "@positive",
        "@opt-cap024-01",
        "@opt-cap024-03"
      ],
      "scenario": "Request a quote from the cart",
      "given": [
        "the buyer has products in the cart",
        "the Request Quote component is on the Cart page"
      ],
      "when": [
        "the buyer requests a quote for the cart items"
      ],
      "then": [
        "a quote is created with the requested cart items"
      ],
      "evidence": "Quote record and quote line items for the cart products",
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-023-AC-03",
      "storyId": "US-023",
      "type": "Negative",
      "tags": [
        "@US-023-AC-03",
        "@negative",
        "@opt-cap024-01",
        "@opt-cap024-05"
      ],
      "scenario": "Do not apply a coupon to quoted items",
      "given": [
        "the buyer cart contains quoted items"
      ],
      "when": [
        "the buyer applies a coupon to the cart"
      ],
      "then": [
        "the coupon is not applied to the quoted items"
      ],
      "evidence": "Quoted cart lines show no promotion or coupon adjustment",
      "sourceIds": [
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-024-AC-01",
      "storyId": "US-024",
      "type": "Positive",
      "tags": [
        "@US-024-AC-01",
        "@positive",
        "@opt-cap025-01",
        "@opt-cap025-03"
      ],
      "scenario": "View the quote list",
      "given": [
        "the buyer has quotes",
        "the Quote List page is available"
      ],
      "when": [
        "the buyer opens the Quote List page"
      ],
      "then": [
        "the quotes and their statuses are listed"
      ],
      "evidence": "Quote List page with quote rows and statuses; Quote List page name from screen map; SRC-091 states buyers see status updates in the store",
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-024-AC-02",
      "storyId": "US-024",
      "type": "Positive",
      "tags": [
        "@US-024-AC-02",
        "@positive",
        "@opt-cap025-01",
        "@opt-cap025-02",
        "@opt-cap025-03"
      ],
      "scenario": "View quote details and notes",
      "given": [
        "a quote exists with line items and notes",
        "the Quote Details and Quote Summary Details pages are available"
      ],
      "when": [
        "the buyer opens the quote details"
      ],
      "then": [
        "quote details, line items, notes and status are shown"
      ],
      "evidence": "Quote Details page showing line items, notes and status",
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-024-AC-03",
      "storyId": "US-024",
      "type": "Positive",
      "tags": [
        "@US-024-AC-03",
        "@positive",
        "@opt-cap025-01",
        "@opt-cap025-06"
      ],
      "scenario": "Show empty Quote List state",
      "given": [
        "the buyer has no quotes"
      ],
      "when": [
        "the buyer opens the Quote List page"
      ],
      "then": [
        "the Quote List page shows the empty state"
      ],
      "evidence": "Empty state on the Quote List page; empty state from screen keyStates, not in excerpts",
      "sourceIds": [
        "SRC-004",
        "SRC-080"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-025-AC-01",
      "storyId": "US-025",
      "type": "Positive",
      "tags": [
        "@US-025-AC-01",
        "@positive",
        "@opt-cap026-01",
        "@opt-cap026-02",
        "@opt-cap026-03"
      ],
      "scenario": "Accept an approved quote and copy items to the cart",
      "given": [
        "an approved quote exists for the buyer",
        "the Quote Summary Details page has the Accept Quote and Buy and Copy Quote to Cart components"
      ],
      "when": [
        "the buyer accepts the approved quote"
      ],
      "then": [
        "quoted items are added to the cart at approved prices"
      ],
      "evidence": "Cart lines for the quoted items at approved prices",
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-025-AC-02",
      "storyId": "US-025",
      "type": "Positive",
      "tags": [
        "@US-025-AC-02",
        "@positive",
        "@opt-cap026-02",
        "@opt-cap026-07"
      ],
      "scenario": "Request renegotiation of an approved quote",
      "given": [
        "an approved quote exists for the buyer",
        "the Quote Summary Details page has the Renegotiate or Decline Quote component"
      ],
      "when": [
        "the buyer requests renegotiation with comments"
      ],
      "then": [
        "the quote is returned to the seller with the buyer's comments"
      ],
      "evidence": "Quote shows the renegotiation comment; status change per target org",
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-025-AC-03",
      "storyId": "US-025",
      "type": "Negative",
      "tags": [
        "@US-025-AC-03",
        "@negative",
        "@opt-cap026-01",
        "@opt-cap026-02"
      ],
      "scenario": "Do not accept a quote that is not approved",
      "given": [
        "a quote exists for the buyer but is not approved"
      ],
      "when": [
        "the buyer opens the quote's Quote Summary Details page"
      ],
      "then": [
        "no accept action is offered for the quote"
      ],
      "evidence": "Quote Summary Details shows no Accept Quote & Buy action; cart unchanged",
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-026-AC-01",
      "storyId": "US-026",
      "type": "Positive",
      "tags": [
        "@US-026-AC-01",
        "@positive",
        "@opt-cap047-01",
        "@opt-cap047-02",
        "@opt-cap047-03",
        "@opt-cap047-04"
      ],
      "scenario": "Create and save a cart",
      "given": [
        "advanced cart management is enabled",
        "the Cart List and Cart Detail pages are available",
        "the buyer is authenticated"
      ],
      "when": [
        "the buyer saves a cart from the Cart Detail page"
      ],
      "then": [
        "the saved cart appears on the Cart List page"
      ],
      "evidence": "Cart List entry and saved cart detail",
      "sourceIds": [
        "SRC-004",
        "SRC-077"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-026-AC-02",
      "storyId": "US-026",
      "type": "Positive",
      "tags": [
        "@US-026-AC-02",
        "@positive",
        "@opt-cap047-01"
      ],
      "scenario": "Share a saved cart with a collaborator",
      "given": [
        "the buyer has a saved cart",
        "cart collaboration is enabled"
      ],
      "when": [
        "the buyer shares the saved cart with a collaborator"
      ],
      "then": [
        "the collaborator sees the shared cart with the access level given (View, Edit or Checkout)"
      ],
      "evidence": "Cart collaborator entry and shared cart access",
      "sourceIds": [
        "SRC-077"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-026-AC-03",
      "storyId": "US-026",
      "type": "Boundary",
      "tags": [
        "@US-026-AC-03",
        "@boundary",
        "@opt-cap047-01",
        "@opt-cap047-08"
      ],
      "scenario": "Stop at the saved cart limit",
      "given": [
        "the buyer has 100 saved carts"
      ],
      "when": [
        "the buyer attempts to save another cart"
      ],
      "then": [
        "the additional cart is not saved and the saved cart count remains 100"
      ],
      "evidence": "Saved cart count remains 100 and the additional cart is absent; behavior beyond 100 inferred from documented limit ; Platform limit, owner decision OQ-04: not tested",
      "sourceIds": [
        "SRC-004",
        "SRC-077"
      ],
      "verificationStatus": "NOT RUN",
      "status": "NOT AUTOMATED"
    },
    {
      "id": "US-026-AC-04",
      "storyId": "US-026",
      "type": "Negative",
      "tags": [
        "@US-026-AC-04",
        "@negative",
        "@opt-cap047-06"
      ],
      "scenario": "Block saved carts for a guest shopper",
      "given": [
        "a guest shopper is not authenticated"
      ],
      "when": [
        "the guest shopper attempts to use saved cart actions"
      ],
      "then": [
        "saved cart actions are unavailable to the guest"
      ],
      "evidence": "Guest session cannot access saved cart actions; guest restriction from capability limits, not excerpts",
      "sourceIds": [
        "SRC-077"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-027-AC-01",
      "storyId": "US-027",
      "type": "Positive",
      "tags": [
        "@US-027-AC-01",
        "@positive",
        "@opt-cap048-01"
      ],
      "scenario": "Add multiple products from Quick Order",
      "given": [
        "the Quick Order page and Quick Order component are configured",
        "the buyer is authenticated"
      ],
      "when": [
        "the buyer enters stock keeping unit (SKU) values on the Quick Order page and adds the lines to the cart"
      ],
      "then": [
        "the matching products are added to the cart"
      ],
      "evidence": "Cart lines for the entered SKUs",
      "sourceIds": [
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-027-AC-02",
      "storyId": "US-027",
      "type": "Failure",
      "tags": [
        "@US-027-AC-02",
        "@failure",
        "@opt-cap048-01",
        "@opt-cap048-04"
      ],
      "scenario": "Show Quick Order error state for an invalid stock keeping unit (SKU)",
      "given": [
        "the Quick Order page is available"
      ],
      "when": [
        "the buyer submits a SKU line that cannot be resolved"
      ],
      "then": [
        "the Quick Order page shows an error state and the unresolved line is not added to the cart"
      ],
      "evidence": "Quick Order error state and cart lines exclude the unresolved SKU; error state from screen keyStates, not in excerpts",
      "sourceIds": [
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-028-AC-01",
      "storyId": "US-028",
      "type": "Positive",
      "tags": [
        "@US-028-AC-01",
        "@positive",
        "@opt-cap049-01",
        "@opt-cap049-02"
      ],
      "scenario": "Save a cart as an order template",
      "given": [
        "the store supports order templates",
        "Product Detail Purchase Options and Cart Detail settings are configured"
      ],
      "when": [
        "the buyer saves a cart as an order template"
      ],
      "then": [
        "the order template appears on the Order Templates list page"
      ],
      "evidence": "Order Templates list entry for the saved template",
      "sourceIds": [
        "SRC-004",
        "SRC-081"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-028-AC-02",
      "storyId": "US-028",
      "type": "Positive",
      "tags": [
        "@US-028-AC-02",
        "@positive",
        "@opt-cap049-01"
      ],
      "scenario": "Add an order template back to the cart",
      "given": [
        "the buyer has a saved order template"
      ],
      "when": [
        "the buyer adds the order template to the cart"
      ],
      "then": [
        "the template products are added to the cart"
      ],
      "evidence": "Cart lines matching the order template products",
      "sourceIds": [
        "SRC-004",
        "SRC-081"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-028-AC-03",
      "storyId": "US-028",
      "type": "Positive",
      "tags": [
        "@US-028-AC-03",
        "@positive",
        "@opt-cap049-01",
        "@opt-cap049-06"
      ],
      "scenario": "Show empty Order Templates list",
      "given": [
        "the buyer has no saved order templates"
      ],
      "when": [
        "the buyer opens the Order Templates list page"
      ],
      "then": [
        "the Order Templates list page shows the empty state"
      ],
      "evidence": "Empty state on the Order Templates list page; empty state from screen keyStates, not in excerpts",
      "sourceIds": [
        "SRC-004",
        "SRC-081"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-029-AC-01",
      "storyId": "US-029",
      "type": "Positive",
      "tags": [
        "@US-029-AC-01",
        "@positive",
        "@opt-cap033-01",
        "@opt-cap033-02",
        "@opt-cap033-03"
      ],
      "scenario": "Configure a shipping profile, zone and rate",
      "given": [
        "shipping providers or native shipping setup exist",
        "locations and shipping profiles are available"
      ],
      "when": [
        "the administrator configures a shipping zone and rate in the shipping profile"
      ],
      "then": [
        "the shipping profile stores the zone and rate for checkout"
      ],
      "evidence": "Shipping profile, zone and rate configuration records",
      "sourceIds": [
        "SRC-082",
        "SRC-095",
        "SRC-097"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-029-AC-02",
      "storyId": "US-029",
      "type": "Positive",
      "tags": [
        "@US-029-AC-02",
        "@positive",
        "@opt-cap033-01",
        "@opt-cap033-04"
      ],
      "scenario": "Enable split shipment for delivery addresses",
      "given": [
        "the store uses current checkout components",
        "shipping to multiple addresses is enabled"
      ],
      "when": [
        "a registered buyer opens checkout"
      ],
      "then": [
        "the Shipping Address component shows the Ship to Multiple Addresses button"
      ],
      "evidence": "Split Shipment page shows delivery address assignments",
      "sourceIds": [
        "SRC-082"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-029-AC-03",
      "storyId": "US-029",
      "type": "Negative",
      "tags": [
        "@US-029-AC-03",
        "@negative",
        "@opt-cap033-01",
        "@opt-cap033-05"
      ],
      "scenario": "Exclude unsupported products from split shipment",
      "given": [
        "shipping to multiple addresses is enabled",
        "the cart contains a subscription product"
      ],
      "when": [
        "the buyer opens the Split Shipment page"
      ],
      "then": [
        "the subscription product cannot be split across delivery addresses"
      ],
      "evidence": "Split Shipment page leaves the unsupported product unassigned; SRC-082 states no support, storefront response inferred",
      "sourceIds": [
        "SRC-082"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-030-AC-01",
      "storyId": "US-030",
      "type": "Positive",
      "tags": [
        "@US-030-AC-01",
        "@positive",
        "@opt-cap027-01",
        "@opt-cap027-02",
        "@opt-cap027-03"
      ],
      "scenario": "Create order summary records after checkout",
      "given": [
        "the Create Order Summary flow is active",
        "checkout order creation is configured"
      ],
      "when": [
        "an order is activated"
      ],
      "then": [
        "an order summary is created for the order"
      ],
      "evidence": "OrderSummary record for the order; order product summaries not in excerpts",
      "sourceIds": [
        "SRC-035"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-030-AC-02",
      "storyId": "US-030",
      "type": "Negative",
      "tags": [
        "@US-030-AC-02",
        "@negative",
        "@opt-cap027-01"
      ],
      "scenario": "Do not create an order summary for an unactivated order",
      "given": [
        "the Create Order Summary flow is active",
        "an order exists that is not activated"
      ],
      "when": [
        "the order is saved without activation"
      ],
      "then": [
        "no order summary is created"
      ],
      "evidence": "No OrderSummary for the unactivated order",
      "sourceIds": [
        "SRC-035"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-031-AC-01",
      "storyId": "US-031",
      "type": "Positive",
      "tags": [
        "@US-031-AC-01",
        "@positive",
        "@opt-cap028-01",
        "@opt-cap028-02",
        "@opt-cap028-03"
      ],
      "scenario": "View previous orders in My Account",
      "given": [
        "the buyer has order records",
        "Order List and Order Details components are on Experience Builder pages"
      ],
      "when": [
        "the buyer opens the Orders page"
      ],
      "then": [
        "previous orders and their summaries are listed"
      ],
      "evidence": "Orders page showing previous order rows",
      "sourceIds": [
        "SRC-004",
        "SRC-076"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-031-AC-02",
      "storyId": "US-031",
      "type": "Positive",
      "tags": [
        "@US-031-AC-02",
        "@positive",
        "@opt-cap028-01"
      ],
      "scenario": "View order details",
      "given": [
        "the buyer has an order with delivery groups and product summaries"
      ],
      "when": [
        "the buyer opens the order detail page"
      ],
      "then": [
        "the order amounts, status and products are shown"
      ],
      "evidence": "Order Details page with amounts, status and products",
      "sourceIds": [
        "SRC-004",
        "SRC-076"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-031-AC-03",
      "storyId": "US-031",
      "type": "Positive",
      "tags": [
        "@US-031-AC-03",
        "@positive",
        "@opt-cap028-01",
        "@opt-cap028-09"
      ],
      "scenario": "Show empty order history state",
      "given": [
        "the buyer has no previous orders"
      ],
      "when": [
        "the buyer opens the Orders page"
      ],
      "then": [
        "the Orders page shows the empty state"
      ],
      "evidence": "Empty state on the Orders page; empty state from screen keyStates, not in excerpts",
      "sourceIds": [
        "SRC-004",
        "SRC-076"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-033-AC-01",
      "storyId": "US-033",
      "type": "Positive",
      "tags": [
        "@US-033-AC-01",
        "@positive",
        "@opt-cap030-01",
        "@opt-cap030-02",
        "@opt-cap030-03"
      ],
      "scenario": "View subscription products and terms",
      "given": [
        "Salesforce Pricing and Revenue Cloud setup is available as applicable",
        "the Subscriptions page and Subscription Card component are configured"
      ],
      "when": [
        "the buyer opens the Subscriptions page"
      ],
      "then": [
        "the buyer subscription products and terms are shown"
      ],
      "evidence": "Subscriptions page and Subscription Card showing products and terms",
      "sourceIds": [
        "SRC-080",
        "SRC-100"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-033-AC-02",
      "storyId": "US-033",
      "type": "Positive",
      "tags": [
        "@US-033-AC-02",
        "@positive",
        "@opt-cap030-01"
      ],
      "scenario": "View subscription history",
      "given": [
        "the buyer has a subscription with an amendment"
      ],
      "when": [
        "the buyer opens the subscription history"
      ],
      "then": [
        "the timeline shows the amendment"
      ],
      "evidence": "Subscription history timeline shows the amendment",
      "sourceIds": [
        "SRC-100"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-033-AC-03",
      "storyId": "US-033",
      "type": "Positive",
      "tags": [
        "@US-033-AC-03",
        "@positive",
        "@opt-cap030-01",
        "@opt-cap030-09"
      ],
      "scenario": "Show empty Subscriptions page",
      "given": [
        "the buyer has no subscription products"
      ],
      "when": [
        "the buyer opens the Subscriptions page"
      ],
      "then": [
        "the Subscriptions page shows the empty state"
      ],
      "evidence": "Empty state on the Subscriptions page; empty state from screen keyStates, not in excerpts",
      "sourceIds": [
        "SRC-004",
        "SRC-080"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-034-AC-01",
      "storyId": "US-034",
      "type": "Positive",
      "tags": [
        "@US-034-AC-01",
        "@positive",
        "@opt-cap031-01",
        "@opt-cap031-02",
        "@opt-cap031-03"
      ],
      "scenario": "Route an ordered line to a location and reserve inventory",
      "given": [
        "Order Management and inventory configuration is available as applicable",
        "routing and fulfillment flows are configured",
        "inventory exists at a location"
      ],
      "when": [
        "the ordered line is routed to the location"
      ],
      "then": [
        "a fulfillment order is created for the location and delivery method"
      ],
      "evidence": "Fulfillment order record for the location and delivery method",
      "sourceIds": [
        "SRC-034",
        "SRC-036"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-034-AC-02",
      "storyId": "US-034",
      "type": "Positive",
      "tags": [
        "@US-034-AC-02",
        "@positive",
        "@opt-cap031-01"
      ],
      "scenario": "Assign fulfillment work to the routed location",
      "given": [
        "fulfillment work exists for an ordered line"
      ],
      "when": [
        "the inventory specialist opens the fulfillment work"
      ],
      "then": [
        "the work shows the assigned inventory location and line"
      ],
      "evidence": "Fulfillment work record with assigned location and line",
      "sourceIds": [
        "SRC-034",
        "SRC-035"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-036-AC-01",
      "storyId": "US-036",
      "type": "Positive",
      "tags": [
        "@US-036-AC-01",
        "@positive",
        "@opt-cap034-01",
        "@opt-cap034-02",
        "@opt-cap034-03",
        "@opt-cap034-04"
      ],
      "scenario": "Calculate estimated tax on cart lines",
      "given": [
        "products are assigned tax policies",
        "a tax engine or tax service is configured",
        "checkout calculators are configured"
      ],
      "when": [
        "the buyer enters a delivery address at checkout"
      ],
      "then": [
        "the tax calculator runs and tax is shown for the cart lines"
      ],
      "evidence": "Cart and checkout tax estimate for the buyer cart",
      "sourceIds": [
        "SRC-003",
        "SRC-021"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-036-AC-02",
      "storyId": "US-036",
      "type": "Positive",
      "tags": [
        "@US-036-AC-02",
        "@positive",
        "@opt-cap034-01",
        "@opt-cap034-06"
      ],
      "scenario": "Recalculate tax after selecting a shipping method",
      "given": [
        "the buyer has entered a delivery address"
      ],
      "when": [
        "the buyer selects a shipping method"
      ],
      "then": [
        "tax is recalculated"
      ],
      "evidence": "Tax is recalculated after shipping method selection",
      "sourceIds": [
        "SRC-021"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-036-AC-03",
      "storyId": "US-036",
      "type": "Negative",
      "tags": [
        "@US-036-AC-03",
        "@negative",
        "@opt-cap034-01"
      ],
      "scenario": "Show checkout validation state when tax calculation fails",
      "given": [
        "checkout calculators are configured",
        "the tax service does not return a tax result"
      ],
      "when": [
        "the buyer continues through checkout"
      ],
      "then": [
        "checkout status returns a calculator failure"
      ],
      "evidence": "Checkout validation error state and missing tax result",
      "sourceIds": [
        "SRC-021",
        "SRC-022"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-037-AC-01",
      "storyId": "US-037",
      "type": "Positive",
      "tags": [
        "@US-037-AC-01",
        "@positive",
        "@opt-cap035-01",
        "@opt-cap035-02",
        "@opt-cap035-03"
      ],
      "scenario": "Store tax on order lines",
      "given": [
        "Order Management flows are configured",
        "tax calculation results exist for the order"
      ],
      "when": [
        "the order is processed"
      ],
      "then": [
        "tax amounts are stored on the order lines"
      ],
      "evidence": "Order line tax amounts and order tax summary; order line tax storage inferred",
      "sourceIds": [
        "SRC-034",
        "SRC-036",
        "SRC-096"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-037-AC-02",
      "storyId": "US-037",
      "type": "Positive",
      "tags": [
        "@US-037-AC-02",
        "@positive",
        "@opt-cap035-01",
        "@opt-cap035-04"
      ],
      "scenario": "Create fulfillment order item taxes",
      "given": [
        "an order has tax amounts",
        "fulfillment processing is configured"
      ],
      "when": [
        "fulfillment order lines are created"
      ],
      "then": [
        "fulfillment order item tax records are created for the lines"
      ],
      "evidence": "Fulfillment order item tax records for the lines",
      "sourceIds": [
        "SRC-034"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-038-AC-01",
      "storyId": "US-038",
      "type": "Positive",
      "tags": [
        "@US-038-AC-01",
        "@positive",
        "@opt-cap036-01",
        "@opt-cap036-02",
        "@opt-cap036-03"
      ],
      "scenario": "Cancel an eligible item before shipment",
      "given": [
        "Order Management cancel flows and eligibility rules are configured",
        "an order item is not yet shipped"
      ],
      "when": [
        "the service agent cancels the eligible order item"
      ],
      "then": [
        "the item is canceled, a change order is created and the order summary totals are updated"
      ],
      "evidence": "Canceled order item status and updated order summary",
      "sourceIds": [
        "SRC-035",
        "SRC-037"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-038-AC-02",
      "storyId": "US-038",
      "type": "Positive",
      "tags": [
        "@US-038-AC-02",
        "@positive",
        "@opt-cap036-01"
      ],
      "scenario": "Cancel all eligible items",
      "given": [
        "an order summary has several eligible items"
      ],
      "when": [
        "the agent runs Cancel All"
      ],
      "then": [
        "all eligible items are canceled"
      ],
      "evidence": "All eligible order items canceled and order summary updated",
      "sourceIds": [
        "SRC-037"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-038-AC-03",
      "storyId": "US-038",
      "type": "Negative",
      "tags": [
        "@US-038-AC-03",
        "@negative",
        "@opt-cap036-04"
      ],
      "scenario": "Allocated or fulfilled item is not listed for cancel",
      "given": [
        "an order item is allocated or fulfilled"
      ],
      "when": [
        "the agent runs the Cancel Item flow for the order summary"
      ],
      "then": [
        "the item is not listed for cancellation"
      ],
      "evidence": "Cancel Item flow eligible items list excludes the allocated or fulfilled item",
      "sourceIds": [
        "SRC-037"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-039-AC-01",
      "storyId": "US-039",
      "type": "Positive",
      "tags": [
        "@US-039-AC-01",
        "@positive",
        "@opt-cap037-01",
        "@opt-cap037-02",
        "@opt-cap037-03"
      ],
      "scenario": "Create a return order for a delivered product",
      "given": [
        "Order Management returns flows are configured",
        "return eligibility and return order configuration exist",
        "an order product is delivered"
      ],
      "when": [
        "the service specialist creates a return order for the delivered product"
      ],
      "then": [
        "a return order is created for the delivered product"
      ],
      "evidence": "Return order record for the delivered product",
      "sourceIds": [
        "SRC-035",
        "SRC-117"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-039-AC-02",
      "storyId": "US-039",
      "type": "Positive",
      "tags": [
        "@US-039-AC-02",
        "@positive",
        "@opt-cap037-06"
      ],
      "scenario": "Add a return fee to a return order",
      "given": [
        "a fee product and fee process are set up",
        "a return order is being created"
      ],
      "when": [
        "the agent specifies a return fee for an item"
      ],
      "then": [
        "a return order line item of type Fee is created"
      ],
      "evidence": "Return order line item of type Fee for the specified fee product",
      "sourceIds": [
        "SRC-117"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-039-AC-03",
      "storyId": "US-039",
      "type": "Negative",
      "tags": [
        "@US-039-AC-03",
        "@negative",
        "@opt-cap037-04"
      ],
      "scenario": "No refund before a return merchandise authorization (RMA) return is closed",
      "given": [
        "an RMA return order exists and is not Closed"
      ],
      "when": [
        "the return order is saved with items not yet returned"
      ],
      "then": [
        "no refund is processed"
      ],
      "evidence": "No refund processed for the open RMA return",
      "sourceIds": [
        "SRC-035"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-042-AC-01",
      "storyId": "US-042",
      "type": "Positive",
      "tags": [
        "@US-042-AC-01",
        "@positive",
        "@opt-cap040-01",
        "@opt-cap040-02",
        "@opt-cap040-03",
        "@opt-cap040-04"
      ],
      "scenario": "Configure a payment gateway and method",
      "given": [
        "a payment provider account exists",
        "checkout page components are configured",
        "Salesforce Payments or a third party payment service setup exists"
      ],
      "when": [
        "the administrator selects Alternate Provider and a gateway in Settings, Checkout, Payments"
      ],
      "then": [
        "checkout uses that gateway"
      ],
      "evidence": "Payment gateway configuration and enabled payment method record",
      "sourceIds": [
        "SRC-102"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-042-AC-02",
      "storyId": "US-042",
      "type": "Positive",
      "tags": [
        "@US-042-AC-02",
        "@positive",
        "@opt-cap040-01"
      ],
      "scenario": "Show enabled payment methods to the buyer",
      "given": [
        "a payment method is enabled for the store"
      ],
      "when": [
        "the buyer reaches the payment step at checkout"
      ],
      "then": [
        "the enabled payment method is shown for selection"
      ],
      "evidence": "Payment method shown on the Checkout page",
      "sourceIds": [
        "SRC-019",
        "SRC-101"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-042-AC-03",
      "storyId": "US-042",
      "type": "Negative",
      "tags": [
        "@US-042-AC-03",
        "@negative",
        "@opt-cap040-01"
      ],
      "scenario": "Do not show a disabled payment method",
      "given": [
        "a payment provider or payment method is not enabled for the store"
      ],
      "when": [
        "the buyer views payment methods at checkout"
      ],
      "then": [
        "the disabled payment method is not shown"
      ],
      "evidence": "Checkout payment options exclude the disabled method; hiding a disabled method inferred from SRC-101",
      "sourceIds": [
        "SRC-019",
        "SRC-023"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-043-AC-01",
      "storyId": "US-043",
      "type": "Positive",
      "tags": [
        "@US-043-AC-01",
        "@positive",
        "@opt-cap041-01",
        "@opt-cap041-02",
        "@opt-cap041-03",
        "@opt-cap041-04"
      ],
      "scenario": "Accept a tokenized payment",
      "given": [
        "checkout payment processing is configured",
        "a gateway is configured",
        "Order Management payment flows are configured"
      ],
      "when": [
        "the buyer submits a tokenized payment"
      ],
      "then": [
        "the payment is accepted for the checkout"
      ],
      "evidence": "Payment accepted for the checkout",
      "sourceIds": [
        "SRC-023"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-043-AC-03",
      "storyId": "US-043",
      "type": "Negative",
      "tags": [
        "@US-043-AC-03",
        "@negative",
        "@opt-cap041-01"
      ],
      "scenario": "Invalidate payment when the cart changes",
      "given": [
        "a payment is set after the billing address"
      ],
      "when": [
        "the buyer changes the cart"
      ],
      "then": [
        "the payment is invalidated and the billing address is cleared"
      ],
      "evidence": "Payment invalidated and billing address cleared",
      "sourceIds": [
        "SRC-023"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-044-AC-01",
      "storyId": "US-044",
      "type": "Positive",
      "tags": [
        "@US-044-AC-01",
        "@positive",
        "@opt-cap042-01",
        "@opt-cap042-02",
        "@opt-cap042-03"
      ],
      "scenario": "Check a pending payment status",
      "given": [
        "asynchronous checkout and payment processing are configured",
        "polling or event handling is configured"
      ],
      "when": [
        "the payment processing status is pending"
      ],
      "then": [
        "checkout status returns 202 while processing and 200 when complete"
      ],
      "evidence": "Checkout pending payment state and status polling record",
      "sourceIds": [
        "SRC-022"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-044-AC-02",
      "storyId": "US-044",
      "type": "Positive",
      "tags": [
        "@US-044-AC-02",
        "@positive",
        "@opt-cap042-01",
        "@opt-cap042-04"
      ],
      "scenario": "Record a gateway error during checkout",
      "given": [
        "a gateway is configured for checkout"
      ],
      "when": [
        "the payment gateway returns an error"
      ],
      "then": [
        "the payment failure state is recorded on the checkout"
      ],
      "evidence": "Recorded payment failure state and checkout error response; gateway error handling not in excerpts",
      "sourceIds": [
        "SRC-013",
        "SRC-022",
        "SRC-023"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-045-AC-01",
      "storyId": "US-045",
      "type": "Positive",
      "tags": [
        "@US-045-AC-01",
        "@positive",
        "@opt-cap043-01",
        "@opt-cap043-02",
        "@opt-cap043-03",
        "@opt-cap043-04"
      ],
      "scenario": "Create a case for a damaged product",
      "given": [
        "Salesforce Service setup is available",
        "case assignment and buyer access are configured",
        "order data is available to service users"
      ],
      "when": [
        "the service specialist creates a case for a damaged product reported by a buyer"
      ],
      "then": [
        "the case is linked to the buyer account and contact"
      ],
      "evidence": "Case record linked to the buyer account and contact",
      "sourceIds": [
        "SRC-107"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-045-AC-02",
      "storyId": "US-045",
      "type": "Positive",
      "tags": [
        "@US-045-AC-02",
        "@positive",
        "@opt-cap043-01"
      ],
      "scenario": "View case context for the buyer issue",
      "given": [
        "a case exists for a buyer issue after an order"
      ],
      "when": [
        "the service specialist opens the case"
      ],
      "then": [
        "the case shows the buyer account and contact"
      ],
      "evidence": "Case page shows the buyer account and contact",
      "sourceIds": [
        "SRC-107"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-046-AC-01",
      "storyId": "US-046",
      "type": "Positive",
      "tags": [
        "@US-046-AC-01",
        "@positive",
        "@opt-cap044-01",
        "@opt-cap044-02",
        "@opt-cap044-03"
      ],
      "scenario": "Associate a purchased asset with a warranty term",
      "given": [
        "assets and warranty terms are configured",
        "product to warranty links exist",
        "a buyer asset exists"
      ],
      "when": [
        "the service specialist associates the asset with a warranty term"
      ],
      "then": [
        "an asset warranty record links the asset to the warranty term"
      ],
      "evidence": "AssetWarranty record linking the asset to the warranty term",
      "sourceIds": [
        "SRC-105",
        "SRC-106",
        "SRC-111"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-046-AC-02",
      "storyId": "US-046",
      "type": "Positive",
      "tags": [
        "@US-046-AC-02",
        "@positive",
        "@opt-cap044-01"
      ],
      "scenario": "Determine support coverage for an asset",
      "given": [
        "an entitlement is based on the asset"
      ],
      "when": [
        "the agent opens the asset's entitlement"
      ],
      "then": [
        "the support the account is eligible for is shown"
      ],
      "evidence": "Entitlement record showing eligible support for the account",
      "sourceIds": [
        "SRC-108"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-046-AC-03",
      "storyId": "US-046",
      "type": "Permission",
      "tags": [
        "@US-046-AC-03",
        "@permission",
        "@opt-cap044-01"
      ],
      "scenario": "Deny warranty term creation without permission",
      "given": [
        "a user lacks the Warranty Lifecycle Management permission set"
      ],
      "when": [
        "the user creates a warranty term"
      ],
      "then": [
        "the warranty term is not created"
      ],
      "evidence": "No WarrantyTerm record created by the unauthorized user",
      "sourceIds": [
        "SRC-114"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-047-AC-01",
      "storyId": "US-047",
      "type": "Positive",
      "tags": [
        "@US-047-AC-01",
        "@positive",
        "@opt-cap045-01",
        "@opt-cap045-02",
        "@opt-cap045-03"
      ],
      "scenario": "Record a process exception for a failed asynchronous order operation",
      "given": [
        "the store processes orders asynchronously",
        "the admin has access to the Process Exception object"
      ],
      "when": [
        "an order placement fails"
      ],
      "then": [
        "a PlaceOrderFailed process exception is recorded"
      ],
      "evidence": "Process exception record of type PlaceOrderFailed",
      "sourceIds": [
        "SRC-099"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-047-AC-02",
      "storyId": "US-047",
      "type": "Positive",
      "tags": [
        "@US-047-AC-02",
        "@positive",
        "@opt-cap045-01",
        "@opt-cap045-04"
      ],
      "scenario": "Retrigger a failed order placement",
      "given": [
        "a PlaceOrderFailed exception exists",
        "the Retrigger Place Order flow is active"
      ],
      "when": [
        "the admin retriggers the order placement"
      ],
      "then": [
        "order placement runs again for the order"
      ],
      "evidence": "Retrigger Place Order flow run for the exception",
      "sourceIds": [
        "SRC-099"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-047-AC-03",
      "storyId": "US-047",
      "type": "Positive",
      "tags": [
        "@US-047-AC-03",
        "@positive",
        "@opt-cap045-01"
      ],
      "scenario": "Release reserved items when an order fails",
      "given": [
        "order failure management is on"
      ],
      "when": [
        "an order fails"
      ],
      "then": [
        "reserved items and coupon redemptions are released"
      ],
      "evidence": "Inventory reservation and coupon redemption released for the failed order",
      "sourceIds": [
        "SRC-098"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-013-AC-01",
      "storyId": "US-013",
      "type": "Positive",
      "tags": [
        "@US-013-AC-01",
        "@positive",
        "@opt-cap014-01",
        "@opt-cap014-02",
        "@opt-cap014-03",
        "@opt-cap014-04"
      ],
      "scenario": "Assign a product catalog to the store",
      "given": [
        "a B2B Lightning Web Runtime (LWR) store exists",
        "product records exist",
        "a catalog with category hierarchy exists"
      ],
      "when": [
        "the administrator assigns the catalog to the store"
      ],
      "then": [
        "products in the assigned catalog are available under its categories"
      ],
      "evidence": "Store catalog assignment and category hierarchy records",
      "sourceIds": [
        "SRC-010",
        "SRC-012",
        "SRC-033"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-013-AC-02",
      "storyId": "US-013",
      "type": "Positive",
      "tags": [
        "@US-013-AC-02",
        "@positive",
        "@opt-cap014-01",
        "@opt-cap014-03"
      ],
      "scenario": "Place products in catalog categories",
      "given": [
        "a catalog with categories exists",
        "product records exist"
      ],
      "when": [
        "the administrator assigns products to categories"
      ],
      "then": [
        "the categories list the assigned products"
      ],
      "evidence": "Category product assignments in the catalog",
      "sourceIds": [
        "SRC-012",
        "SRC-033"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-013-AC-03",
      "storyId": "US-013",
      "type": "Negative",
      "tags": [
        "@US-013-AC-03",
        "@negative",
        "@opt-cap014-01",
        "@opt-cap014-04"
      ],
      "scenario": "Do not show products from an unassigned catalog",
      "given": [
        "a product exists in a catalog that is not assigned to the store"
      ],
      "when": [
        "a buyer browses the store catalog"
      ],
      "then": [
        "the product is not shown in the storefront"
      ],
      "evidence": "Storefront category page excludes the unassigned product; exclusion of unassigned catalogs inferred from SRC-012 buyer visibility",
      "sourceIds": [
        "SRC-004",
        "SRC-010"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-015-AC-01",
      "storyId": "US-015",
      "type": "Positive",
      "tags": [
        "@US-015-AC-01",
        "@positive",
        "@opt-cap016-01",
        "@opt-cap016-02",
        "@opt-cap016-03"
      ],
      "scenario": "View product details on the Product Detail page",
      "given": [
        "product records exist",
        "product media exists",
        "Product Detail page components are configured"
      ],
      "when": [
        "the buyer opens the Product Detail page"
      ],
      "then": [
        "product details, media and price are shown"
      ],
      "evidence": "Product Detail page displays product details, media and price; media display inferred from SRC-012 media links",
      "sourceIds": [
        "SRC-004",
        "SRC-012"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-015-AC-02",
      "storyId": "US-015",
      "type": "Positive",
      "tags": [
        "@US-015-AC-02",
        "@positive",
        "@opt-cap016-01",
        "@opt-cap016-04"
      ],
      "scenario": "Select a product variation",
      "given": [
        "a product has variation attributes and available variations"
      ],
      "when": [
        "the buyer selects a variation on the Product Detail page"
      ],
      "then": [
        "the selected variation details are shown on the page"
      ],
      "evidence": "Selected variation shown on the Product Detail page; variation display on the Product Detail page inferred, SRC-012 documents variation products only",
      "sourceIds": [
        "SRC-004",
        "SRC-012"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-015-AC-03",
      "storyId": "US-015",
      "type": "Negative",
      "tags": [
        "@US-015-AC-03",
        "@negative",
        "@opt-cap016-01"
      ],
      "scenario": "Hide a product the buyer is not entitled to view",
      "given": [
        "a product exists that the buyer is not entitled to view"
      ],
      "when": [
        "the buyer opens the product's Product Detail page"
      ],
      "then": [
        "the product is not returned to the buyer"
      ],
      "evidence": "The product is not returned for the buyer",
      "sourceIds": [
        "SRC-012"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-016-AC-01",
      "storyId": "US-016",
      "type": "Positive",
      "tags": [
        "@US-016-AC-01",
        "@positive",
        "@opt-cap017-01",
        "@opt-cap017-02",
        "@opt-cap017-03"
      ],
      "scenario": "Display a product bundle",
      "given": [
        "a product bundle is configured",
        "product models and attributes exist",
        "Product Detail page components are configured"
      ],
      "when": [
        "the buyer opens the bundled product page"
      ],
      "then": [
        "the bundle shows its parent and child products in an expandable section"
      ],
      "evidence": "Product Detail page bundle section shows child products",
      "sourceIds": [
        "SRC-004",
        "SRC-103"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-016-AC-02",
      "storyId": "US-016",
      "type": "Positive",
      "tags": [
        "@US-016-AC-02",
        "@positive",
        "@opt-cap017-01"
      ],
      "scenario": "Add all or selected products from a product set",
      "given": [
        "a product set with related products is configured"
      ],
      "when": [
        "the buyer adds selected products from the set to the cart"
      ],
      "then": [
        "only the selected products are added to the cart"
      ],
      "evidence": "Product set page offers add all and individual product actions",
      "sourceIds": [
        "SRC-004",
        "SRC-103"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-017-AC-01",
      "storyId": "US-017",
      "type": "Positive",
      "tags": [
        "@US-017-AC-01",
        "@positive",
        "@opt-cap018-01",
        "@opt-cap018-02",
        "@opt-cap018-03",
        "@opt-cap018-04"
      ],
      "scenario": "Save a product to a wishlist",
      "given": [
        "wishlist feature configuration and components exist",
        "the buyer is authenticated"
      ],
      "when": [
        "the buyer saves a product to a wishlist"
      ],
      "then": [
        "the product appears in the buyer wishlist"
      ],
      "evidence": "Wishlist record and My Lists entry for the product",
      "sourceIds": [
        "SRC-004",
        "SRC-018"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-017-AC-02",
      "storyId": "US-017",
      "type": "Positive",
      "tags": [
        "@US-017-AC-02",
        "@positive",
        "@opt-cap018-01"
      ],
      "scenario": "Remove a product from a wishlist",
      "given": [
        "the buyer has a wishlist with products"
      ],
      "when": [
        "the buyer removes a product from the wishlist"
      ],
      "then": [
        "the product is no longer listed in the wishlist"
      ],
      "evidence": "Wishlist no longer contains the item",
      "sourceIds": [
        "SRC-018",
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-017-AC-03",
      "storyId": "US-017",
      "type": "Positive",
      "tags": [
        "@US-017-AC-03",
        "@positive",
        "@opt-cap018-01",
        "@opt-cap018-07"
      ],
      "scenario": "Show empty My Lists state",
      "given": [
        "the authenticated buyer has no saved wishlists"
      ],
      "when": [
        "the buyer opens the My Lists page"
      ],
      "then": [
        "the My Lists page shows the empty state"
      ],
      "evidence": "Empty state on the My Lists page; empty state from screen keyStates, not in excerpts",
      "sourceIds": [
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-014-AC-01",
      "storyId": "US-014",
      "type": "Positive",
      "tags": [
        "@US-014-AC-01",
        "@positive",
        "@opt-cap015-01",
        "@opt-cap015-03"
      ],
      "scenario": "Browse a product category",
      "given": [
        "a category has assigned products",
        "Results and Search components are configured",
        "the buyer is on the storefront"
      ],
      "when": [
        "the buyer opens the category page"
      ],
      "then": [
        "the product list shows the category products with product cards"
      ],
      "evidence": "Category page lists assigned products with product cards",
      "sourceIds": [
        "SRC-004",
        "SRC-012",
        "SRC-017",
        "SRC-076"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-014-AC-02",
      "storyId": "US-014",
      "type": "Positive",
      "tags": [
        "@US-014-AC-02",
        "@positive",
        "@opt-cap015-13",
        "@opt-cap015-02",
        "@opt-cap015-04",
        "@opt-cap015-05"
      ],
      "scenario": "Search products with filters and sorting",
      "given": [
        "searchable product data exists",
        "Results and Search components are configured",
        "search index settings are available"
      ],
      "when": [
        "the buyer submits a product search with filters"
      ],
      "then": [
        "search results show matching products with filters, sorting and product cards"
      ],
      "evidence": "Search Results page with matching product cards and applied filters",
      "sourceIds": [
        "SRC-004",
        "SRC-012",
        "SRC-017",
        "SRC-076"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-014-AC-03",
      "storyId": "US-014",
      "type": "Boundary",
      "tags": [
        "@US-014-AC-03",
        "@boundary",
        "@opt-cap015-13",
        "@opt-cap015-07"
      ],
      "scenario": "Display four product fields on search results",
      "given": [
        "the Results component is configured with 4 product fields"
      ],
      "when": [
        "the buyer views the search results page"
      ],
      "then": [
        "all 4 configured product fields are displayed on the product cards"
      ],
      "evidence": "Product cards show 4 configured product fields; the 4 field limit comes from the capability text, not the excerpts",
      "sourceIds": [
        "SRC-004",
        "SRC-076"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-014-AC-04",
      "storyId": "US-014",
      "type": "Negative",
      "tags": [
        "@US-014-AC-04",
        "@negative",
        "@opt-cap015-13",
        "@opt-cap015-14"
      ],
      "scenario": "Show no results state for a search",
      "given": [
        "the Search Results page is available",
        "no products match the search term"
      ],
      "when": [
        "the buyer searches for that term"
      ],
      "then": [
        "the Search Results page shows the no results state"
      ],
      "evidence": "No-results state on the Search Results page",
      "sourceIds": [
        "SRC-004",
        "SRC-076"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-017-AC-04",
      "storyId": "US-017",
      "type": "Negative",
      "tags": [
        "@US-017-AC-04",
        "@negative",
        "@opt-cap018-01"
      ],
      "scenario": "Bulk move all wishlist items is not supported in the Lightning Web Runtime (LWR) UI",
      "given": [
        "the buyer has wishlist items in the LWR storefront"
      ],
      "when": [
        "the buyer opens a wishlist page"
      ],
      "then": [
        "no action is offered to move all wishlist items to a cart"
      ],
      "evidence": "My Lists page has no move-all wishlist items to cart action",
      "sourceIds": [
        "SRC-018"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-016-AC-03",
      "storyId": "US-016",
      "type": "Negative",
      "tags": [
        "@US-016-AC-03",
        "@negative",
        "@opt-cap017-01"
      ],
      "scenario": "Do not offer an unsupported configurable bundle component",
      "given": [
        "a configurable bundle includes a subscription product"
      ],
      "when": [
        "the buyer opens the configurable bundle page"
      ],
      "then": [
        "the subscription product is not offered as a configurable bundle component"
      ],
      "evidence": "Bundle page does not show the subscription product as a configurable component; SRC-104 states a setup constraint, storefront behavior inferred",
      "sourceIds": [
        "SRC-104"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-016-AC-04",
      "storyId": "US-016",
      "type": "Positive",
      "tags": [
        "@US-016-AC-04",
        "@positive",
        "@opt-cap017-01"
      ],
      "scenario": "Update price as configurable product selections change",
      "given": [
        "a configurable product has dynamic attributes"
      ],
      "when": [
        "the buyer changes the product selections"
      ],
      "then": [
        "the total product price updates with the selections"
      ],
      "evidence": "Configurable product price updates after attribute selection",
      "sourceIds": [
        "SRC-104"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-024-AC-04",
      "storyId": "US-024",
      "type": "Negative",
      "tags": [
        "@US-024-AC-04",
        "@negative",
        "@opt-cap025-01"
      ],
      "scenario": "Buyer cannot change quote status",
      "given": [
        "a quote exists for the buyer"
      ],
      "when": [
        "the buyer reviews the Quote Details page"
      ],
      "then": [
        "no action to change the quote status is offered"
      ],
      "evidence": "Quote Details page shows quote status without a buyer status-edit action; SRC-091 assigns status updates to sales reps; absence of a buyer status action inferred",
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-025-AC-04",
      "storyId": "US-025",
      "type": "Positive",
      "tags": [
        "@US-025-AC-04",
        "@positive",
        "@opt-cap026-06"
      ],
      "scenario": "Decline an approved quote",
      "given": [
        "an approved quote exists for the buyer",
        "the Quote Summary Details page has the Renegotiate or Decline Quote component"
      ],
      "when": [
        "the buyer declines the quote"
      ],
      "then": [
        "the quote is not accepted and no items are added to the cart"
      ],
      "evidence": "Quote no longer awaits buyer action; resulting status per target org, not in excerpts",
      "sourceIds": [
        "SRC-080"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-028-AC-04",
      "storyId": "US-028",
      "type": "Negative",
      "tags": [
        "@US-028-AC-04",
        "@negative",
        "@opt-cap049-01"
      ],
      "scenario": "Guest shopper cannot use order templates",
      "given": [
        "a guest shopper is not authenticated"
      ],
      "when": [
        "the guest shopper opens the Order Templates list page"
      ],
      "then": [
        "order templates are not available to the guest"
      ],
      "evidence": "Guest session has no order template access; guest restriction inferred from buyer wording",
      "sourceIds": [
        "SRC-081"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-029-AC-04",
      "storyId": "US-029",
      "type": "Negative",
      "tags": [
        "@US-029-AC-04",
        "@negative",
        "@opt-cap033-02"
      ],
      "scenario": "Address validation fails without ship to countries",
      "given": [
        "native shipping is set up",
        "no ship to countries are selected"
      ],
      "when": [
        "a buyer enters a delivery address at checkout"
      ],
      "then": [
        "address validation fails"
      ],
      "evidence": "Checkout address validation failure",
      "sourceIds": [
        "SRC-095"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-033-AC-04",
      "storyId": "US-033",
      "type": "Positive",
      "tags": [
        "@US-033-AC-04",
        "@positive",
        "@opt-cap030-01"
      ],
      "scenario": "Cancel an active subscription",
      "given": [
        "the buyer has an active subscription"
      ],
      "when": [
        "the buyer cancels the subscription from the subscriptions page"
      ],
      "then": [
        "the subscription history shows the cancellation"
      ],
      "evidence": "Subscription history timeline shows the cancellation",
      "sourceIds": [
        "SRC-100"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-021-AC-04",
      "storyId": "US-021",
      "type": "Negative",
      "tags": [
        "@US-021-AC-04",
        "@negative",
        "@opt-cap022-01"
      ],
      "scenario": "Do not apply an inactive promotion",
      "given": [
        "a promotion is saved without Active selected"
      ],
      "when": [
        "an eligible buyer adds the targeted product"
      ],
      "then": [
        "the promotion is not applied"
      ],
      "evidence": "Cart shows no applied promotion for the inactive promotion",
      "sourceIds": [
        "SRC-029"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-035-AC-01",
      "storyId": "US-035",
      "type": "Positive",
      "tags": [
        "@US-035-AC-01",
        "@positive",
        "@opt-cap032-01",
        "@opt-cap032-02",
        "@opt-cap032-03"
      ],
      "scenario": "Create a shipment from fulfillment work",
      "given": [
        "a fulfillment order with fulfilled items exists",
        "shipping carriers and delivery methods are configured"
      ],
      "when": [
        "the inventory specialist creates the shipment for the fulfillment order"
      ],
      "then": [
        "a Shipment record and ShipmentItem records are created for the fulfilled order items"
      ],
      "evidence": "Shipment and ShipmentItem records linked to the fulfillment order",
      "sourceIds": [
        "SRC-119",
        "SRC-120",
        "SRC-034"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-035-AC-02",
      "storyId": "US-035",
      "type": "Positive",
      "tags": [
        "@US-035-AC-02",
        "@positive",
        "@opt-cap032-01",
        "@opt-cap032-04"
      ],
      "scenario": "Present shipment status progress",
      "given": [
        "a shipment exists",
        "the Shipment Tracking component is configured on the storefront page"
      ],
      "when": [
        "the buyer views the shipment tracking component"
      ],
      "then": [
        "the tracker shows shipment status progress"
      ],
      "evidence": "Shipment Tracking component showing status progress",
      "sourceIds": [
        "SRC-004",
        "SRC-119",
        "SRC-120"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-035-AC-03",
      "storyId": "US-035",
      "type": "Boundary",
      "tags": [
        "@US-035-AC-03",
        "@boundary",
        "@opt-cap032-01",
        "@opt-cap032-06"
      ],
      "scenario": "Limit tracking tracker to documented status count",
      "given": [
        "a shipment exists",
        "the Shipment Tracking component is configured with more than five statuses"
      ],
      "when": [
        "the buyer views the shipment tracking tracker"
      ],
      "then": [
        "the tracker shows five statuses"
      ],
      "evidence": "Shipment Tracking component shows five statuses",
      "sourceIds": [
        "SRC-004",
        "SRC-120"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-040-AC-01",
      "storyId": "US-040",
      "type": "Positive",
      "tags": [
        "@US-040-AC-01",
        "@positive",
        "@opt-cap038-01",
        "@opt-cap038-02",
        "@opt-cap038-03"
      ],
      "scenario": "Generate an invoice from a fulfillment order",
      "given": [
        "a fulfillment order exists without an invoice",
        "the Create an Invoice from Fulfillment Order flow action is configured"
      ],
      "when": [
        "the flow action runs for the fulfillment order"
      ],
      "then": [
        "an invoice is created and the action returns the invoice record ID"
      ],
      "evidence": "Invoice record for the fulfillment order and returned invoice ID",
      "sourceIds": [
        "SRC-121",
        "SRC-122",
        "SRC-034"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-040-AC-02",
      "storyId": "US-040",
      "type": "Positive",
      "tags": [
        "@US-040-AC-02",
        "@positive",
        "@opt-cap038-01"
      ],
      "scenario": "Record amounts owed on invoice lines",
      "given": [
        "an invoice exists for a fulfillment order with product, service or fee amounts"
      ],
      "when": [
        "the finance specialist opens the invoice's lines"
      ],
      "then": [
        "each invoice line represents a portion of the invoice amount and records charge and tax amounts"
      ],
      "evidence": "Invoice Line records with charge and tax amounts",
      "sourceIds": [
        "SRC-122",
        "SRC-123"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-040-AC-03",
      "storyId": "US-040",
      "type": "Negative",
      "tags": [
        "@US-040-AC-03",
        "@negative",
        "@opt-cap038-01",
        "@opt-cap038-04"
      ],
      "scenario": "Do not create another invoice when one exists",
      "given": [
        "a fulfillment order already has an invoice"
      ],
      "when": [
        "the Create an Invoice from Fulfillment Order flow action runs for the fulfillment order"
      ],
      "then": [
        "no additional invoice is created for that fulfillment order"
      ],
      "evidence": "No duplicate invoice for the fulfillment order; duplicate prevention inferred from the action's scope",
      "sourceIds": [
        "SRC-121",
        "SRC-122"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-048-AC-01",
      "storyId": "US-048",
      "type": "Positive",
      "tags": [
        "@US-048-AC-01",
        "@positive",
        "@opt-cap046-01",
        "@opt-cap046-02"
      ],
      "scenario": "Receive a change event when an OrderSummary record changes",
      "given": [
        "Change Data Capture change events are enabled for OrderSummary",
        "a subscriber is configured"
      ],
      "when": [
        "an OrderSummary record is created, updated, deleted or undeleted"
      ],
      "then": [
        "a change event containing record change data is published to the subscriber"
      ],
      "evidence": "Change event received by the subscriber",
      "sourceIds": [
        "SRC-139",
        "SRC-034"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-048-AC-02",
      "storyId": "US-048",
      "type": "Positive",
      "tags": [
        "@US-048-AC-02",
        "@positive",
        "@opt-cap046-01",
        "@opt-cap046-02"
      ],
      "scenario": "Notify subscribers when an order summary status changes",
      "given": [
        "an OrderSummary exists",
        "a flow, Apex trigger or Pub/Sub API subscriber is configured"
      ],
      "when": [
        "the OrderSummary status changes"
      ],
      "then": [
        "an OrderSumStatusChangedEvent notifies the subscriber with previous and new status values"
      ],
      "evidence": "OrderSumStatusChangedEvent received by the subscriber",
      "sourceIds": [
        "SRC-140",
        "SRC-034"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-048-AC-03",
      "storyId": "US-048",
      "type": "Positive",
      "tags": [
        "@US-048-AC-03",
        "@positive",
        "@opt-cap046-01",
        "@opt-cap046-04"
      ],
      "scenario": "Review setup changes in Setup Audit Trail",
      "given": [
        "the administrator has View Setup and Configuration permission"
      ],
      "when": [
        "the administrator opens View Setup Audit Trail"
      ],
      "then": [
        "recent setup changes show date, user and change details and past 180 days can be downloaded"
      ],
      "evidence": "Setup Audit Trail list and downloaded setup history",
      "sourceIds": [
        "SRC-141"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-041-AC-01",
      "storyId": "US-041",
      "type": "Positive",
      "tags": [
        "@US-041-AC-01",
        "@positive",
        "@opt-cap039-01",
        "@opt-cap039-02",
        "@opt-cap039-03"
      ],
      "scenario": "Generate a credit memo when a managed return merchandise authorization (RMA) return closes",
      "given": [
        "a managed RMA return order is activated",
        "Order Management returns flows are configured"
      ],
      "when": [
        "the managed return order closes"
      ],
      "then": [
        "a change order is created, a credit memo is generated and a refund is initiated"
      ],
      "evidence": "Credit memo, change order and updated order financials",
      "sourceIds": [
        "SRC-035",
        "SRC-126",
        "SRC-117"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-041-AC-02",
      "storyId": "US-041",
      "type": "Positive",
      "tags": [
        "@US-041-AC-02",
        "@positive",
        "@opt-cap039-01"
      ],
      "scenario": "View a credit memo and its line items",
      "given": [
        "a credit memo exists for a processed return"
      ],
      "when": [
        "the finance specialist opens the credit memo from the order summary or Credit Memo list and opens the Related tab"
      ],
      "then": [
        "credit memo details and line items are shown"
      ],
      "evidence": "Credit Memo Details tab and Related tab line items",
      "sourceIds": [
        "SRC-125",
        "SRC-124"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-041-AC-03",
      "storyId": "US-041",
      "type": "Positive",
      "tags": [
        "@US-041-AC-03",
        "@positive",
        "@opt-cap039-01",
        "@opt-cap039-04"
      ],
      "scenario": "Show the credit memo amount available for allocation",
      "given": [
        "a credit memo exists for an invoice"
      ],
      "when": [
        "the finance specialist opens the credit memo"
      ],
      "then": [
        "the credit memo balance shows the amount available for allocation"
      ],
      "evidence": "Credit memo balance field; allocation wording from capability text",
      "sourceIds": [
        "SRC-124"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-031-AC-04",
      "storyId": "US-031",
      "type": "Positive",
      "tags": [
        "@US-031-AC-04",
        "@positive",
        "@opt-cap028-13"
      ],
      "scenario": "Reorder items from a previous order",
      "given": [
        "the buyer is signed in and opens the Order List page",
        "Reorder Button component is configured"
      ],
      "when": [
        "the buyer starts a new order from a previous order"
      ],
      "then": [
        "a new order is started based on a previous order"
      ],
      "evidence": "Reorder Button starts a new order based on a previous order",
      "sourceIds": [
        "SRC-004"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-031-AC-05",
      "storyId": "US-031",
      "type": "Positive",
      "tags": [
        "@US-031-AC-05",
        "@positive",
        "@opt-cap028-01"
      ],
      "scenario": "Buyer manager sees orders placed for a managed account",
      "given": [
        "a buyer manager has switched to an external managed account",
        "an order was placed for that account"
      ],
      "when": [
        "the buyer manager opens the Orders page in that account context"
      ],
      "then": [
        "the order placed for the managed account is listed in its order history"
      ],
      "evidence": "Order List page in the managed account context",
      "sourceIds": [
        "SRC-032"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-039-AC-04",
      "storyId": "US-039",
      "type": "Positive",
      "tags": [
        "@US-039-AC-04",
        "@positive",
        "@opt-cap037-05",
        "@opt-cap037-07"
      ],
      "scenario": "Record received and rejected items and close a managed return merchandise authorization (RMA) return",
      "given": [
        "an activated managed RMA return order exists",
        "returned items are received"
      ],
      "when": [
        "the agent closes the return order with expected, received and rejected quantities"
      ],
      "then": [
        "item quantities and financial information are updated and a refund is processed"
      ],
      "evidence": "Return order line item quantities and updated order financials",
      "sourceIds": [
        "SRC-035",
        "SRC-126",
        "SRC-127"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-041-AC-04",
      "storyId": "US-041",
      "type": "Negative",
      "tags": [
        "@US-041-AC-04",
        "@negative",
        "@opt-cap039-01",
        "@opt-cap039-05"
      ],
      "scenario": "No credit memo before the return closes",
      "given": [
        "a managed return merchandise authorization (RMA) return order is not closed"
      ],
      "when": [
        "the return order is saved with items not yet returned"
      ],
      "then": [
        "no credit memo or refund is created"
      ],
      "evidence": "No credit memo or refund for the open return order",
      "sourceIds": [
        "SRC-035",
        "SRC-117"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-037-AC-03",
      "storyId": "US-037",
      "type": "Positive",
      "tags": [
        "@US-037-AC-03",
        "@positive",
        "@opt-cap035-07"
      ],
      "scenario": "Record a tax transaction after order summary creation",
      "given": [
        "the Create Tax Transaction flow is activated",
        "an order summary is created"
      ],
      "when": [
        "the Create Tax Transaction flow runs"
      ],
      "then": [
        "a tax transaction is recorded for the order"
      ],
      "evidence": "Tax transaction recorded after order summary creation",
      "sourceIds": [
        "SRC-035",
        "SRC-135"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-037-AC-04",
      "storyId": "US-037",
      "type": "Positive",
      "tags": [
        "@US-037-AC-04",
        "@positive",
        "@opt-cap035-07"
      ],
      "scenario": "Record a tax reversal when an item is returned or canceled",
      "given": [
        "the Record Tax Reversals flow is activated",
        "an order item is returned or canceled",
        "order events are enabled"
      ],
      "when": [
        "the Record Tax Reversals flow runs"
      ],
      "then": [
        "a tax reversal is sent to the external tax system"
      ],
      "evidence": "Tax reversal recorded in the external tax system; external system result not verified",
      "sourceIds": [
        "SRC-035",
        "SRC-135"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-043-AC-04",
      "storyId": "US-043",
      "type": "Positive",
      "tags": [
        "@US-043-AC-04",
        "@positive",
        "@opt-cap041-08"
      ],
      "scenario": "Ensure funds for an invoice",
      "given": [
        "an invoice exists",
        "an Order Management flow is configured with the Ensure Funds Async action"
      ],
      "when": [
        "the Ensure Funds Async action runs for the invoice"
      ],
      "then": [
        "funds are applied to the invoice"
      ],
      "evidence": "Invoice shows applied funds; background operation status",
      "sourceIds": [
        "SRC-136",
        "SRC-034"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-043-AC-05",
      "storyId": "US-043",
      "type": "Positive",
      "tags": [
        "@US-043-AC-05",
        "@positive",
        "@opt-cap041-08"
      ],
      "scenario": "Ensure refunds for a credit memo or excess funds",
      "given": [
        "a credit memo or excess funds exists",
        "an Order Management flow is configured with the Ensure Refunds Async action"
      ],
      "when": [
        "the Ensure Refunds Async action runs"
      ],
      "then": [
        "a refund request is sent to the payment provider"
      ],
      "evidence": "Background operation status and refund request record",
      "sourceIds": [
        "SRC-137",
        "SRC-034"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-045-AC-03",
      "storyId": "US-045",
      "type": "Positive",
      "tags": [
        "@US-045-AC-03",
        "@positive",
        "@opt-cap043-07"
      ],
      "scenario": "Close a solved case and notify the contact",
      "given": [
        "a solved case has a contact",
        "a case close template is configured"
      ],
      "when": [
        "the service agent closes the case and selects Notify contact on case close"
      ],
      "then": [
        "the case is closed and an email is sent to the contact"
      ],
      "evidence": "Closed case and sent case close email",
      "sourceIds": [
        "SRC-107",
        "SRC-143"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-047-AC-04",
      "storyId": "US-047",
      "type": "Positive",
      "tags": [
        "@US-047-AC-04",
        "@positive",
        "@opt-cap045-07"
      ],
      "scenario": "Create a process exception for a processing issue not identified automatically",
      "given": [
        "a processing issue exists that is not identified by order management processing logic",
        "the operations administrator has access to Process Exceptions"
      ],
      "when": [
        "the operations administrator creates a process exception and associates it with the order summary"
      ],
      "then": [
        "the process exception is saved and assigned to the creator or another owner"
      ],
      "evidence": "Saved Process Exception record with owner and order summary",
      "sourceIds": [
        "SRC-142"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-048-AC-04",
      "storyId": "US-048",
      "type": "Positive",
      "tags": [
        "@US-048-AC-04",
        "@positive",
        "@opt-cap046-01",
        "@opt-cap046-03"
      ],
      "scenario": "Record substantive order changes as change orders",
      "given": [
        "an order summary exists"
      ],
      "when": [
        "an item on the order summary is canceled"
      ],
      "then": [
        "a change order records the financial change and updates the order summary values"
      ],
      "evidence": "Change order record and updated order summary",
      "sourceIds": [
        "SRC-138"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-049-AC-01",
      "storyId": "US-049",
      "type": "Positive",
      "tags": [
        "@US-049-AC-01",
        "@positive",
        "@opt-cap050-01",
        "@opt-cap050-02",
        "@opt-cap050-03",
        "@opt-cap050-04",
        "@opt-cap050-05"
      ],
      "scenario": "Process an even exchange before fulfillment",
      "given": [
        "an order item is eligible for a same value exchange before fulfillment",
        "the Even Exchange flow is configured"
      ],
      "when": [
        "the service agent submits an even exchange for the item"
      ],
      "then": [
        "the original order items are canceled and the replacement items are added"
      ],
      "evidence": "Original items canceled and replacement items added",
      "sourceIds": [
        "SRC-035",
        "SRC-128"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-049-AC-02",
      "storyId": "US-049",
      "type": "Positive",
      "tags": [
        "@US-049-AC-02",
        "@positive",
        "@opt-cap050-01",
        "@opt-cap050-06"
      ],
      "scenario": "Process an uneven exchange after fulfillment with a return merchandise authorization (RMA) return",
      "given": [
        "an order item has been fulfilled",
        "the Exchanges with RMA flow is configured"
      ],
      "when": [
        "the service agent places an exchange with an RMA return"
      ],
      "then": [
        "a return order is created and funds for the replacement become available after it closes"
      ],
      "evidence": "Return order and new order with refund or additional funds",
      "sourceIds": [
        "SRC-035",
        "SRC-129"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-049-AC-03",
      "storyId": "US-049",
      "type": "Negative",
      "tags": [
        "@US-049-AC-03",
        "@negative",
        "@opt-cap050-01",
        "@opt-cap050-05"
      ],
      "scenario": "Even exchange unavailable after fulfillment",
      "given": [
        "the order item has already been fulfilled",
        "the requested replacement has a different value"
      ],
      "when": [
        "the service agent attempts an even exchange"
      ],
      "then": [
        "the even exchange is not available and an exchange with a return merchandise authorization (RMA) return is required"
      ],
      "evidence": "Even Exchange unavailable; RMA exchange path required",
      "sourceIds": [
        "SRC-128",
        "SRC-129"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-049-AC-04",
      "storyId": "US-049",
      "type": "Boundary",
      "tags": [
        "@US-049-AC-04",
        "@boundary",
        "@opt-cap050-01",
        "@opt-cap050-04"
      ],
      "scenario": "Limit items in one even exchange",
      "given": [
        "more than five items are selected for one even exchange"
      ],
      "when": [
        "the service agent attempts to exchange the items together"
      ],
      "then": [
        "only five items can be exchanged at one time"
      ],
      "evidence": "Exchange Items selection limited to five items",
      "sourceIds": [
        "SRC-128"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-050-AC-01",
      "storyId": "US-050",
      "type": "Positive",
      "tags": [
        "@US-050-AC-01",
        "@positive",
        "@opt-cap051-01",
        "@opt-cap051-02",
        "@opt-cap051-03"
      ],
      "scenario": "Create a reship fulfillment order",
      "given": [
        "a fulfilled order summary has missing or lost eligible items",
        "the Reship Order flow is configured"
      ],
      "when": [
        "the service agent completes the Reship Order flow for the items"
      ],
      "then": [
        "a reship fulfillment order is created for the selected items"
      ],
      "evidence": "Reship fulfillment order for selected items",
      "sourceIds": [
        "SRC-035",
        "SRC-130"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-050-AC-02",
      "storyId": "US-050",
      "type": "Positive",
      "tags": [
        "@US-050-AC-02",
        "@positive",
        "@opt-cap051-01"
      ],
      "scenario": "Ship reshipped items at no additional cost",
      "given": [
        "a reship fulfillment order has been created"
      ],
      "when": [
        "the reship fulfillment order is fulfilled"
      ],
      "then": [
        "the items are shipped at no additional cost to the buyer"
      ],
      "evidence": "Reship fulfillment order shipped without additional charge",
      "sourceIds": [
        "SRC-130"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-050-AC-03",
      "storyId": "US-050",
      "type": "Negative",
      "tags": [
        "@US-050-AC-03",
        "@negative",
        "@opt-cap051-01",
        "@opt-cap051-04"
      ],
      "scenario": "Ineligible items are not listed for reshipment",
      "given": [
        "an order item is not eligible for reshipment"
      ],
      "when": [
        "the service agent opens Create Reship Order"
      ],
      "then": [
        "the ineligible item is not listed"
      ],
      "evidence": "Create Reship Order lists eligible items only",
      "sourceIds": [
        "SRC-130"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-051-AC-01",
      "storyId": "US-051",
      "type": "Positive",
      "tags": [
        "@US-051-AC-01",
        "@positive",
        "@opt-cap052-01",
        "@opt-cap052-02",
        "@opt-cap052-03"
      ],
      "scenario": "Apply an amount discount to an eligible order item",
      "given": [
        "an order summary has eligible items",
        "the Discount flow is configured"
      ],
      "when": [
        "the service agent enters an amount discount and submits the discount"
      ],
      "then": [
        "the entered amount is applied as the discount to the item"
      ],
      "evidence": "Order item discount amount and updated totals",
      "sourceIds": [
        "SRC-035",
        "SRC-131"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-051-AC-02",
      "storyId": "US-051",
      "type": "Positive",
      "tags": [
        "@US-051-AC-02",
        "@positive",
        "@opt-cap052-01",
        "@opt-cap052-04"
      ],
      "scenario": "Update order summary totals through change orders",
      "given": [
        "eligible items are before allocation or after fulfillment"
      ],
      "when": [
        "the service agent submits the discount"
      ],
      "then": [
        "a change order is created for the discounted items and order summary totals are updated"
      ],
      "evidence": "Change order and updated order summary totals",
      "sourceIds": [
        "SRC-131"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-051-AC-03",
      "storyId": "US-051",
      "type": "Negative",
      "tags": [
        "@US-051-AC-03",
        "@negative",
        "@opt-cap052-01"
      ],
      "scenario": "Ineligible items are not listed for discount",
      "given": [
        "an order item is not eligible for a discount"
      ],
      "when": [
        "the service agent opens the Discount Items page"
      ],
      "then": [
        "the ineligible item is not listed"
      ],
      "evidence": "Discount Items lists eligible items only",
      "sourceIds": [
        "SRC-131"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-052-AC-01",
      "storyId": "US-052",
      "type": "Positive",
      "tags": [
        "@US-052-AC-01",
        "@positive",
        "@opt-cap053-01",
        "@opt-cap053-02",
        "@opt-cap053-03",
        "@opt-cap053-04"
      ],
      "scenario": "Place an order on behalf of a B2B buyer",
      "given": [
        "the Order on Behalf Of flow is configured",
        "a buyer account and buyer context exist"
      ],
      "when": [
        "the service agent completes the Order on Behalf Of flow for the buyer"
      ],
      "then": [
        "an order is created on behalf of the buyer"
      ],
      "evidence": "Order created for the buyer from the assisted order flow",
      "sourceIds": [
        "SRC-035",
        "SRC-132",
        "SRC-133"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-052-AC-02",
      "storyId": "US-052",
      "type": "Positive",
      "tags": [
        "@US-052-AC-02",
        "@positive",
        "@opt-cap053-01",
        "@opt-cap053-05"
      ],
      "scenario": "Generate a payment link for the amount owed",
      "given": [
        "Payments is configured for payment links",
        "an amount is owed by the buyer"
      ],
      "when": [
        "the service agent runs the Generate Payment Link flow with a predefined amount"
      ],
      "then": [
        "a payment link is generated with the chosen expiry setting"
      ],
      "evidence": "Generated payment link for the amount owed",
      "sourceIds": [
        "SRC-134"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-052-AC-03",
      "storyId": "US-052",
      "type": "Negative",
      "tags": [
        "@US-052-AC-03",
        "@negative",
        "@opt-cap053-01",
        "@opt-cap053-07"
      ],
      "scenario": "Unsupported store features are unavailable in assisted ordering",
      "given": [
        "the assisted order would include multiple payment types or multiple delivery groups"
      ],
      "when": [
        "the service agent opens the Order on Behalf Of flow"
      ],
      "then": [
        "multiple payment types and multiple delivery groups are not offered"
      ],
      "evidence": "Order on Behalf Of flow excludes unsupported store features",
      "sourceIds": [
        "SRC-133"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-052-AC-04",
      "storyId": "US-052",
      "type": "Positive",
      "tags": [
        "@US-052-AC-04",
        "@positive",
        "@opt-cap053-01",
        "@opt-cap053-06"
      ],
      "scenario": "Select a buyer owner for a B2B assisted order",
      "given": [
        "a B2B order is being placed on behalf of a buyer",
        "the buyer has a related buyer account"
      ],
      "when": [
        "the service agent places the B2B order"
      ],
      "then": [
        "the selected buyer is the order owner"
      ],
      "evidence": "Buyer selected as order owner on the assisted order",
      "sourceIds": [
        "SRC-133"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-053-AC-01",
      "storyId": "US-053",
      "type": "Positive",
      "tags": [
        "@US-053-AC-01",
        "@positive",
        "@opt-cap033-01",
        "@opt-cap033-02"
      ],
      "scenario": "Choose shipping address and delivery method",
      "given": [
        "the buyer has a valid cart",
        "shipping profiles and delivery methods are configured"
      ],
      "when": [
        "the buyer enters a shipping address and selects an available delivery method at checkout"
      ],
      "then": [
        "the selected delivery method is shown with its delivery cost and the checkout total updates"
      ],
      "evidence": "Checkout page shows selected shipping address, delivery method and delivery cost",
      "sourceIds": [
        "SRC-004",
        "SRC-095",
        "SRC-097"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-053-AC-02",
      "storyId": "US-053",
      "type": "Positive",
      "tags": [
        "@US-053-AC-02",
        "@positive",
        "@opt-cap033-01",
        "@opt-cap033-02"
      ],
      "scenario": "Show available delivery methods",
      "given": [
        "the buyer has entered a shipping address"
      ],
      "when": [
        "the buyer opens the delivery method choices at checkout"
      ],
      "then": [
        "configured delivery methods available for the address and cart are shown"
      ],
      "evidence": "Checkout page lists available delivery methods for the address",
      "sourceIds": [
        "SRC-095",
        "SRC-097"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-054-AC-01",
      "storyId": "US-054",
      "type": "Positive",
      "tags": [
        "@US-054-AC-01",
        "@positive",
        "@opt-cap041-01",
        "@opt-cap041-02",
        "@opt-cap041-03"
      ],
      "scenario": "Pay by card at checkout",
      "given": [
        "checkout payment processing is configured",
        "a card gateway is configured"
      ],
      "when": [
        "the buyer submits card payment details at checkout"
      ],
      "then": [
        "the card payment is accepted for the checkout"
      ],
      "evidence": "Checkout payment acceptance state",
      "sourceIds": [
        "SRC-019",
        "SRC-023"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-054-AC-02",
      "storyId": "US-054",
      "type": "Positive",
      "tags": [
        "@US-054-AC-02",
        "@positive",
        "@opt-cap041-01",
        "@opt-cap041-02"
      ],
      "scenario": "Show card payment option at checkout",
      "given": [
        "a card payment method is enabled for the store"
      ],
      "when": [
        "the buyer reaches the payment step at checkout"
      ],
      "then": [
        "the card payment option is shown for selection"
      ],
      "evidence": "Checkout page shows card payment option",
      "sourceIds": [
        "SRC-019"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-055-AC-01",
      "storyId": "US-055",
      "type": "Positive",
      "tags": [
        "@US-055-AC-01",
        "@positive",
        "@opt-cap025-01",
        "@opt-cap025-03"
      ],
      "scenario": "Seller approves a buyer quote",
      "given": [
        "a buyer has submitted a quote"
      ],
      "when": [
        "the seller reviews the quote and updates its status to Approved"
      ],
      "then": [
        "the quote is approved and the buyer sees the approved status in the store"
      ],
      "evidence": "Quote status Approved and buyer-visible status update",
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-055-AC-02",
      "storyId": "US-055",
      "type": "Positive",
      "tags": [
        "@US-055-AC-02",
        "@positive",
        "@opt-cap025-01",
        "@opt-cap025-02"
      ],
      "scenario": "Seller reviews quote details",
      "given": [
        "a buyer quote exists"
      ],
      "when": [
        "the seller opens the quote for review"
      ],
      "then": [
        "quote details and line items are shown to the seller"
      ],
      "evidence": "Quote details and line items visible to seller",
      "sourceIds": [
        "SRC-091"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-056-AC-01",
      "storyId": "US-056",
      "type": "Positive",
      "tags": [
        "@US-056-AC-01",
        "@positive",
        "@opt-cap037-01",
        "@opt-cap037-02"
      ],
      "scenario": "Buyer starts a return from order history",
      "given": [
        "the buyer has a delivered order in order history",
        "self service returns are enabled"
      ],
      "when": [
        "the buyer selects eligible items to return and submits the return request"
      ],
      "then": [
        "a return request is created and awaits store validation"
      ],
      "evidence": "Return request created from the buyer order",
      "sourceIds": [
        "SRC-144",
        "SRC-035"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-056-AC-02",
      "storyId": "US-056",
      "type": "Positive",
      "tags": [
        "@US-056-AC-02",
        "@positive",
        "@opt-cap037-04"
      ],
      "scenario": "Store validates return before refund",
      "given": [
        "a buyer submitted return request exists"
      ],
      "when": [
        "the store validates the return"
      ],
      "then": [
        "the refund is issued only after the return is validated"
      ],
      "evidence": "Store validation record before refund",
      "sourceIds": [
        "SRC-144"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-010-AC-04",
      "storyId": "US-010",
      "type": "Positive",
      "tags": [
        "@US-010-AC-04",
        "@positive",
        "@opt-cap010-01",
        "@opt-cap010-04"
      ],
      "scenario": "Place an order as a guest",
      "given": [
        "guest access and guest checkout are enabled",
        "the guest has items in the cart"
      ],
      "when": [
        "the guest enters contact and delivery details and submits the order at checkout"
      ],
      "then": [
        "the order is created",
        "the guest sees the order confirmation page"
      ],
      "evidence": "Order confirmation page and order record for the guest session",
      "sourceIds": [
        "SRC-084"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-058-AC-01",
      "storyId": "US-058",
      "type": "Positive",
      "tags": [
        "@US-058-AC-01",
        "@positive",
        "@opt-cap054-01",
        "@opt-cap054-02",
        "@opt-cap054-03"
      ],
      "scenario": "Install Commerce Analytics dashboards",
      "given": [
        "an administrator opens Commerce Setup Assistant",
        "the Salesforce Commerce Setup tile is visible"
      ],
      "when": [
        "the administrator opens Additional Setup under Dashboards and Reports and clicks Install Dashboards"
      ],
      "then": [
        "Commerce Analytics dashboard installation starts and its status can be checked by refreshing the page"
      ],
      "evidence": "Commerce Setup Assistant Additional Setup and dashboards installation status",
      "sourceIds": [
        "SRC-146"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-058-AC-02",
      "storyId": "US-058",
      "type": "Positive",
      "tags": [
        "@US-058-AC-02",
        "@positive",
        "@opt-cap054-01",
        "@opt-cap054-04"
      ],
      "scenario": "Open the Business Overview dashboard",
      "given": [
        "Commerce Analytics dashboards are installed",
        "the store home page is available"
      ],
      "when": [
        "the administrator opens Insights and selects Business Overview Dashboard"
      ],
      "then": [
        "the Business Overview Dashboard opens and its Time Range menu offers All to apply to the dashboard reports"
      ],
      "evidence": "Store Insights menu and Business Overview Dashboard Time Range control",
      "sourceIds": [
        "SRC-146"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-058-AC-03",
      "storyId": "US-058",
      "type": "Positive",
      "tags": [
        "@US-058-AC-03",
        "@positive",
        "@opt-cap054-01",
        "@opt-cap054-05"
      ],
      "scenario": "Open a dashboard report in Report Viewer",
      "given": [
        "the Business Overview Dashboard is open"
      ],
      "when": [
        "the administrator clicks a dashboard report"
      ],
      "then": [
        "the report opens in Report Viewer where the administrator can change the chart type or add filters"
      ],
      "evidence": "Report Viewer opened from a dashboard report",
      "sourceIds": [
        "SRC-146"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-059-AC-01",
      "storyId": "US-059",
      "type": "Positive",
      "tags": [
        "@US-059-AC-01",
        "@positive",
        "@opt-cap055-01",
        "@opt-cap055-02"
      ],
      "scenario": "Review order operations in Commerce Orders Dashboard",
      "given": [
        "the Commerce Orders Dashboard is available"
      ],
      "when": [
        "the administrator opens the Commerce Orders Dashboard"
      ],
      "then": [
        "the dashboard shows order volume, fulfillment efficiency, returns and refunds"
      ],
      "evidence": "Commerce Orders Dashboard",
      "sourceIds": [
        "SRC-145"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-059-AC-02",
      "storyId": "US-059",
      "type": "Positive",
      "tags": [
        "@US-059-AC-02",
        "@positive",
        "@opt-cap055-01",
        "@opt-cap055-03"
      ],
      "scenario": "Review promotional effectiveness",
      "given": [
        "the Commerce Promotions Dashboard is available"
      ],
      "when": [
        "the administrator opens the Commerce Promotions Dashboard"
      ],
      "then": [
        "the dashboard shows promotional effectiveness alongside the other preconfigured Commerce Analytics dashboards"
      ],
      "evidence": "Commerce Promotions Dashboard",
      "sourceIds": [
        "SRC-145"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-060-AC-01",
      "storyId": "US-060",
      "type": "Positive",
      "tags": [
        "@US-060-AC-01",
        "@positive",
        "@opt-cap056-01",
        "@opt-cap056-02"
      ],
      "scenario": "Open Commerce Payments dashboard",
      "given": [
        "Commerce Analytics dashboards are installed",
        "the finance persona can access the store dashboards"
      ],
      "when": [
        "the finance user opens the Commerce Payments dashboard"
      ],
      "then": [
        "the dashboard shows payment processing information for the store"
      ],
      "evidence": "Commerce Payments Dashboard",
      "sourceIds": [
        "SRC-145"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-060-AC-02",
      "storyId": "US-060",
      "type": "Positive",
      "tags": [
        "@US-060-AC-02",
        "@positive",
        "@opt-cap056-01",
        "@opt-cap056-03"
      ],
      "scenario": "Review financial well being in Commerce Finance dashboard",
      "given": [
        "the Commerce Finance Dashboard is available"
      ],
      "when": [
        "the finance user opens the Commerce Finance Dashboard"
      ],
      "then": [
        "the Commerce Finance Dashboard shows the store's overall financial well being"
      ],
      "evidence": "Commerce Finance Dashboard",
      "sourceIds": [
        "SRC-145"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-061-AC-01",
      "storyId": "US-061",
      "type": "Positive",
      "tags": [
        "@US-061-AC-01",
        "@positive",
        "@opt-cap057-01",
        "@opt-cap057-02"
      ],
      "scenario": "Connect store engagement data in Experience Builder",
      "given": [
        "an active B2B store site exists",
        "Data 360 is available for the org"
      ],
      "when": [
        "the administrator opens Builder Settings Integrations, selects Add to Site on the Data 360 card and turns on Share site data with Data Cloud"
      ],
      "then": [
        "the site is configured to share site data with Data Cloud for the selected data space"
      ],
      "evidence": "Experience Builder Data 360 integration settings",
      "sourceIds": [
        "SRC-149"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-061-AC-02",
      "storyId": "US-061",
      "type": "Positive",
      "tags": [
        "@US-061-AC-02",
        "@positive",
        "@opt-cap057-01",
        "@opt-cap057-03"
      ],
      "scenario": "Complete Data 360 prerequisites in Commerce Setup Assistant",
      "given": [
        "the administrator opens Commerce Setup Assistant and enables Commerce and Order Management features"
      ],
      "when": [
        "the administrator clicks Set Up for Data 360 Connections and completes setup"
      ],
      "then": [
        "Data 360 setup completes and the Data 360 Admin, Commerce Intelligence Admin and Einstein Analytics Admin permission sets are assigned to the logged in user"
      ],
      "evidence": "Commerce Setup Assistant Data 360 prerequisites and assigned permission sets",
      "sourceIds": [
        "SRC-149"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-061-AC-03",
      "storyId": "US-061",
      "type": "Positive",
      "tags": [
        "@US-061-AC-03",
        "@positive",
        "@opt-cap057-01",
        "@opt-cap057-04"
      ],
      "scenario": "Assign the store to a data space",
      "given": [
        "Data 360 setup is complete",
        "a store exists in Commerce Setup Assistant"
      ],
      "when": [
        "the administrator selects a data space and assigns the store"
      ],
      "then": [
        "the store is assigned to the data space and the same data space is available to Experience Builder and Commerce Setup Assistant"
      ],
      "evidence": "Store data space assignment",
      "sourceIds": [
        "SRC-149"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-061-AC-04",
      "storyId": "US-061",
      "type": "Positive",
      "tags": [
        "@US-061-AC-04",
        "@positive",
        "@opt-cap057-01",
        "@opt-cap057-05"
      ],
      "scenario": "Install Intelligence Analytics dashboards",
      "given": [
        "Data 360 features are deployed for the assigned data space"
      ],
      "when": [
        "the administrator clicks Install next to Install Intelligence Analytics and refreshes until installation completes"
      ],
      "then": [
        "View Intelligence Analytics becomes available and opens the Intelligence Analytics dashboards"
      ],
      "evidence": "Install Intelligence Analytics status and View Intelligence Analytics link",
      "sourceIds": [
        "SRC-149"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-062-AC-01",
      "storyId": "US-062",
      "type": "Positive",
      "tags": [
        "@US-062-AC-01",
        "@positive",
        "@opt-cap058-01",
        "@opt-cap058-02"
      ],
      "scenario": "View Advanced Insights Overview insights",
      "given": [
        "Data 360 for B2B Commerce is configured",
        "Intelligence Analytics dashboards are installed"
      ],
      "when": [
        "the administrator opens the Advanced Insights Overview dashboard"
      ],
      "then": [
        "the dashboard shows trends, calculated insights tied to goals and recommended actions plus real time visualizations of key performance indicators by store"
      ],
      "evidence": "Advanced Insights Overview dashboard",
      "sourceIds": [
        "SRC-147"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-062-AC-02",
      "storyId": "US-062",
      "type": "Positive",
      "tags": [
        "@US-062-AC-02",
        "@positive",
        "@opt-cap058-01",
        "@opt-cap058-03"
      ],
      "scenario": "Review Shopper Intelligence segments",
      "given": [
        "Intelligence Analytics dashboards are installed",
        "shopper data is available from connected stores"
      ],
      "when": [
        "the administrator opens the Shopper Intelligence Analytics Dashboard for B2B Stores"
      ],
      "then": [
        "the dashboard shows behavior for active, at risk and churned customers plus first time and repeat purchase behavior"
      ],
      "evidence": "Shopper Intelligence Analytics Dashboard for B2B Stores",
      "sourceIds": [
        "SRC-147"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-063-AC-01",
      "storyId": "US-063",
      "type": "Positive",
      "tags": [
        "@US-063-AC-01",
        "@positive",
        "@opt-cap059-01",
        "@opt-cap059-02"
      ],
      "scenario": "Review inventory performance",
      "given": [
        "Data 360 for B2B Commerce is configured",
        "Salesforce Omnichannel Inventory is connected for the dashboard"
      ],
      "when": [
        "the administrator opens the Inventory Intelligence Analytics Dashboard"
      ],
      "then": [
        "the dashboard shows inventory levels and orders across locations and location groups plus units sold"
      ],
      "evidence": "Inventory Intelligence Analytics Dashboard",
      "sourceIds": [
        "SRC-147",
        "SRC-149"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-063-AC-02",
      "storyId": "US-063",
      "type": "Positive",
      "tags": [
        "@US-063-AC-02",
        "@positive",
        "@opt-cap059-01",
        "@opt-cap059-03"
      ],
      "scenario": "Review product and category performance",
      "given": [
        "Intelligence Analytics dashboards are installed",
        "product data is available"
      ],
      "when": [
        "the administrator opens the Product Intelligence Analytics Dashboard"
      ],
      "then": [
        "the dashboard shows top selling categories across regions, low selling products, product searches and frequently bought together products"
      ],
      "evidence": "Product Intelligence Analytics Dashboard",
      "sourceIds": [
        "SRC-147"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-063-AC-03",
      "storyId": "US-063",
      "type": "Positive",
      "tags": [
        "@US-063-AC-03",
        "@positive",
        "@opt-cap059-01",
        "@opt-cap059-04"
      ],
      "scenario": "Review storefront search performance",
      "given": [
        "Intelligence Analytics dashboards are installed",
        "storefront engagement data is shared with Data 360"
      ],
      "when": [
        "the administrator opens the Search Intelligence Analytics Dashboard for B2B Stores"
      ],
      "then": [
        "the dashboard shows search terms that return no results, click through rates and search trends over time"
      ],
      "evidence": "Search Intelligence Analytics Dashboard for B2B Stores",
      "sourceIds": [
        "SRC-147",
        "SRC-149"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-064-AC-01",
      "storyId": "US-064",
      "type": "Positive",
      "tags": [
        "@US-064-AC-01",
        "@positive",
        "@opt-cap-060-01"
      ],
      "scenario": "Ask the Guided Shopping Agent for products",
      "given": [
        "a B2B store has the Guided Shopping Agent configured",
        "the messaging channel is available"
      ],
      "when": [
        "the buyer asks the Guided Shopping Agent to find products"
      ],
      "then": [
        "the agent returns product information in the conversation"
      ],
      "evidence": "Guided Shopping Agent conversation showing product results",
      "sourceIds": [
        "SRC-044",
        "SRC-150",
        "SRC-152"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-064-AC-02",
      "storyId": "US-064",
      "type": "Positive",
      "tags": [
        "@US-064-AC-02",
        "@positive",
        "@opt-cap-060-01"
      ],
      "scenario": "View product details in the conversation",
      "given": [
        "a buyer is in a product discovery conversation with the Guided Shopping Agent",
        "the buyer is identified"
      ],
      "when": [
        "the buyer asks to open a product"
      ],
      "then": [
        "the agent shows the product details in the conversation"
      ],
      "evidence": "Guided Shopping Agent conversation showing product details",
      "sourceIds": [
        "SRC-150",
        "SRC-151"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-064-AC-03",
      "storyId": "US-064",
      "type": "Positive",
      "tags": [
        "@US-064-AC-03",
        "@positive",
        "@opt-cap-060-01"
      ],
      "scenario": "Use guided shopping in the messaging channel",
      "given": [
        "the messaging channel is configured",
        "the store domain is added as a trusted site"
      ],
      "when": [
        "the buyer starts a conversation with the Guided Shopping Agent"
      ],
      "then": [
        "the conversation runs in the messaging channel"
      ],
      "evidence": "Messaging channel conversation with the Guided Shopping Agent",
      "sourceIds": [
        "SRC-044",
        "SRC-152"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-065-AC-01",
      "storyId": "US-065",
      "type": "Positive",
      "tags": [
        "@US-065-AC-01",
        "@positive",
        "@opt-cap-088-01",
        "@opt-cap-089-01"
      ],
      "scenario": "Turn on storefront activity tracking and semantic search",
      "given": [
        "Commerce Einstein is enabled",
        "the Content Security Policy trusted site for the Commerce Einstein domain is added",
        "shopper cookies and session storage are allowed"
      ],
      "when": [
        "the administrator turns on storefront activity tracking and semantic search"
      ],
      "then": [
        "storefront activity tracking and semantic search are enabled"
      ],
      "evidence": "Commerce Einstein settings showing storefront activity tracking and semantic search enabled",
      "sourceIds": [
        "SRC-189"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-065-AC-02",
      "storyId": "US-065",
      "type": "Positive",
      "tags": [
        "@US-065-AC-02",
        "@positive",
        "@opt-cap-088-01",
        "@opt-cap-089-01"
      ],
      "scenario": "Add product recommendations to a store page",
      "given": [
        "Commerce Einstein is enabled",
        "Experience Builder, Carousel and Product Card components are available",
        "the store is published"
      ],
      "when": [
        "the administrator adds a Carousel component with the Product Recommendations data source and selects the source and recommender"
      ],
      "then": [
        "the store page shows product recommendations from the selected source"
      ],
      "evidence": "Store page showing the recommendations Carousel",
      "sourceIds": [
        "SRC-189",
        "SRC-190",
        "SRC-191"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-065-AC-03",
      "storyId": "US-065",
      "type": "Boundary",
      "tags": [
        "@US-065-AC-03",
        "@boundary",
        "@opt-cap-089-01"
      ],
      "scenario": "Apply the minimum product count",
      "given": [
        "a Carousel component uses the Product Recommendations data source",
        "the Hide Fewer Than value is left at the default value of 1"
      ],
      "when": [
        "fewer than 1 product qualifies for recommendations"
      ],
      "then": [
        "recommendations may not appear or may show fallback recommendations"
      ],
      "evidence": "Store page recommendations Carousel state",
      "sourceIds": [
        "SRC-190"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-065-AC-04",
      "storyId": "US-065",
      "type": "Boundary",
      "tags": [
        "@US-065-AC-04",
        "@boundary",
        "@opt-cap-088-01"
      ],
      "scenario": "Respect catalog change timing",
      "given": [
        "Commerce Einstein is enabled"
      ],
      "when": [
        "catalog changes are made and a manual reindex is requested"
      ],
      "then": [
        "catalog changes are sent to Commerce Einstein every 7 days by default",
        "manual reindexing can take up to 24 hours"
      ],
      "evidence": "Commerce Einstein catalog sync and reindex status",
      "sourceIds": [
        "SRC-189"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-066-AC-01",
      "storyId": "US-066",
      "type": "Positive",
      "tags": [
        "@US-066-AC-01",
        "@positive",
        "@opt-cap-061-01"
      ],
      "scenario": "Reorder a previous order into the cart",
      "given": [
        "the buyer is identified through the Commerce Customer Verification subagent",
        "a previous order exists",
        "the Commerce Order and Commerce Cart Management subagents are available",
        "the standard Add Order to Cart action is available"
      ],
      "when": [
        "the buyer asks the Guided Shopping Agent to reorder the previous order"
      ],
      "then": [
        "the agent adds the previous order products to the cart",
        "the agent presents a cart URL (uniform resource locator)"
      ],
      "evidence": "Cart showing the added products and the cart URL (uniform resource locator) in the conversation",
      "sourceIds": [
        "SRC-043",
        "SRC-150",
        "SRC-151",
        "SRC-152"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-066-AC-02",
      "storyId": "US-066",
      "type": "Positive",
      "tags": [
        "@US-066-AC-02",
        "@positive",
        "@opt-cap-061-01"
      ],
      "scenario": "Return the cart without placing the order",
      "given": [
        "the Guided Shopping Agent has added products from a previous order to the cart"
      ],
      "when": [
        "the agent responds to the reorder request"
      ],
      "then": [
        "the agent presents the cart URL (uniform resource locator) so the buyer can review the cart and continue through standard checkout",
        "the agent does not place an order"
      ],
      "evidence": "Agent response with cart URL (uniform resource locator) and no order created",
      "sourceIds": [
        "SRC-150",
        "SRC-151",
        "SRC-152"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-066-AC-03",
      "storyId": "US-066",
      "type": "Negative",
      "tags": [
        "@US-066-AC-03",
        "@negative",
        "@opt-cap-061-01"
      ],
      "scenario": "Reject a product that is not a simple product",
      "given": [
        "a previous order contains a product that is not a simple product"
      ],
      "when": [
        "the buyer asks the Guided Shopping Agent to reorder the previous order"
      ],
      "then": [
        "the Commerce Cart Management subagent does not add that product to the cart"
      ],
      "evidence": "Cart missing the non-simple product",
      "sourceIds": [
        "SRC-152"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-067-AC-01",
      "storyId": "US-067",
      "type": "Positive",
      "tags": [
        "@US-067-AC-01",
        "@positive",
        "@opt-cap-062-01"
      ],
      "scenario": "Look up an existing order",
      "given": [
        "the buyer is identified",
        "an existing order exists",
        "the Commerce Order subagent is configured with the store URL (uniform resource locator) and order summary URL",
        "the standard Look Up Order Summary for Commerce action is available"
      ],
      "when": [
        "the buyer asks the Guided Shopping Agent for the status of the order"
      ],
      "then": [
        "the agent returns the order status",
        "the agent returns an order URL"
      ],
      "evidence": "Agent response showing order status and order URL",
      "sourceIds": [
        "SRC-043",
        "SRC-150",
        "SRC-152"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-067-AC-02",
      "storyId": "US-067",
      "type": "Positive",
      "tags": [
        "@US-067-AC-02",
        "@positive",
        "@opt-cap-062-01"
      ],
      "scenario": "Open the order from the returned URL",
      "given": [
        "the agent returned an order URL (uniform resource locator) for an existing order"
      ],
      "when": [
        "the buyer opens the order URL"
      ],
      "then": [
        "the order summary page opens for that order"
      ],
      "evidence": "Order summary page opened from the agent response",
      "sourceIds": [
        "SRC-150",
        "SRC-151"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-068-AC-01",
      "storyId": "US-068",
      "type": "Positive",
      "tags": [
        "@US-068-AC-01",
        "@positive",
        "@opt-cap-066-01",
        "@opt-cap-070-01",
        "@opt-cap-043-01"
      ],
      "scenario": "Configure a custom action that creates a case",
      "given": [
        "the agent is in draft state",
        "a flow that creates a case is available",
        "the user has Manage AI Agents and Manage Flow permissions"
      ],
      "when": [
        "the administrator creates a custom agent action using the flow and enables Require user confirmation"
      ],
      "then": [
        "the custom agent action is available in the agent with user confirmation required"
      ],
      "evidence": "Agent action settings showing Require user confirmation",
      "sourceIds": [
        "SRC-160"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-068-AC-02",
      "storyId": "US-068",
      "type": "Positive",
      "tags": [
        "@US-068-AC-02",
        "@positive",
        "@opt-cap-066-01",
        "@opt-cap-070-01",
        "@opt-cap-043-01"
      ],
      "scenario": "Ask for confirmation before creating the case",
      "given": [
        "the custom action for case creation has Require user confirmation enabled"
      ],
      "when": [
        "the buyer reports a damaged product and the agent proposes to create a case"
      ],
      "then": [
        "the agent asks the buyer to confirm before the case is created",
        "the case is not created before confirmation"
      ],
      "evidence": "Confirmation prompt in the agent conversation and no case before confirmation",
      "sourceIds": [
        "SRC-160"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-068-AC-03",
      "storyId": "US-068",
      "type": "Positive",
      "tags": [
        "@US-068-AC-03",
        "@positive",
        "@opt-cap-066-01",
        "@opt-cap-070-01",
        "@opt-cap-043-01"
      ],
      "scenario": "Create the order linked case after confirmation",
      "given": [
        "the buyer reports a post-order issue",
        "Service setup, case assignment and buyer access are configured",
        "order data is available",
        "the buyer confirms the action"
      ],
      "when": [
        "the custom agent action runs"
      ],
      "then": [
        "a case is created",
        "the case is linked to the buyer and the order context"
      ],
      "evidence": "Case record linked to the buyer and order created after confirmation",
      "sourceIds": [
        "SRC-107",
        "SRC-160"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-069-AC-01",
      "storyId": "US-069",
      "type": "Positive",
      "tags": [
        "@US-069-AC-01",
        "@positive",
        "@opt-cap-075-01",
        "@opt-cap-077-01",
        "@opt-cap-078-01"
      ],
      "scenario": "Connect ERP and store data sources",
      "given": [
        "the org is entitled to Data 360",
        "enterprise resource planning (ERP) and store data sources are configured",
        "a data space exists"
      ],
      "when": [
        "the administrator connects the ERP and store data sources and maps the data streams to data lake objects and data model objects"
      ],
      "then": [
        "the data streams ingest ERP and store source data into data lake objects"
      ],
      "evidence": "Data streams and data lake objects showing ingested ERP and store data",
      "sourceIds": [
        "SRC-045",
        "SRC-168",
        "SRC-169",
        "SRC-174"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-069-AC-02",
      "storyId": "US-069",
      "type": "Positive",
      "tags": [
        "@US-069-AC-02",
        "@positive",
        "@opt-cap-075-01",
        "@opt-cap-077-01",
        "@opt-cap-078-01"
      ],
      "scenario": "Map account data to a data model object",
      "given": [
        "data lake objects and data streams exist for account data"
      ],
      "when": [
        "the administrator maps data lake object fields to a data model object and relates it to related data model objects"
      ],
      "then": [
        "the account data is organized in the data model object for segmentation and activation"
      ],
      "evidence": "Data model object mapping and relationships showing account data",
      "sourceIds": [
        "SRC-045",
        "SRC-171"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-069-AC-03",
      "storyId": "US-069",
      "type": "Positive",
      "tags": [
        "@US-069-AC-03",
        "@positive",
        "@opt-cap-075-01",
        "@opt-cap-077-01",
        "@opt-cap-078-01"
      ],
      "scenario": "Unify accounts with identity resolution",
      "given": [
        "source profile data exists",
        "data model objects exist",
        "an identity resolution ruleset exists",
        "a unified profile data space exists"
      ],
      "when": [
        "the identity resolution ruleset runs"
      ],
      "then": [
        "unified profiles are generated across the source records for the accounts"
      ],
      "evidence": "Unified profile records for the accounts",
      "sourceIds": [
        "SRC-045",
        "SRC-170"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-070-AC-01",
      "storyId": "US-070",
      "type": "Positive",
      "tags": [
        "@US-070-AC-01",
        "@positive",
        "@opt-cap-090-01"
      ],
      "scenario": "Create an account brief",
      "given": [
        "Agentforce Account Management is available with the required add-on for the user",
        "internal data such as opportunities, service cases, contacts and account plans is available"
      ],
      "when": [
        "the account rep requests an account brief for the account"
      ],
      "then": [
        "an account brief is created for the account"
      ],
      "evidence": "Account brief shown for the account",
      "sourceIds": [
        "SRC-153"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-070-AC-02",
      "storyId": "US-070",
      "type": "Positive",
      "tags": [
        "@US-070-AC-02",
        "@positive",
        "@opt-cap-090-01"
      ],
      "scenario": "Summarize recent interactions",
      "given": [
        "recent calls, emails and notes exist for the account"
      ],
      "when": [
        "the account rep requests a summary of recent interactions"
      ],
      "then": [
        "the summary includes recent calls, emails and notes"
      ],
      "evidence": "Interaction summary for the account",
      "sourceIds": [
        "SRC-153"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-070-AC-03",
      "storyId": "US-070",
      "type": "Positive",
      "tags": [
        "@US-070-AC-03",
        "@positive",
        "@opt-cap-090-01"
      ],
      "scenario": "Show recommended next steps",
      "given": [
        "an account brief exists"
      ],
      "when": [
        "the account rep views the account brief"
      ],
      "then": [
        "recommended next steps are shown"
      ],
      "evidence": "Next steps shown with the account brief",
      "sourceIds": [
        "SRC-153"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-071-AC-01",
      "storyId": "US-071",
      "type": "Positive",
      "tags": [
        "@US-071-AC-01",
        "@positive",
        "@opt-cap-079-01"
      ],
      "scenario": "Define a reorder cadence calculated insight",
      "given": [
        "Data 360 data and data model objects exist",
        "calculated insight authoring is available"
      ],
      "when": [
        "the operations administrator defines a calculated insight for reorder cadence using the visual builder or SQL (Structured Query Language)"
      ],
      "then": [
        "the calculated insight calculates the reorder cadence metric on the Data 360 data"
      ],
      "evidence": "Calculated insight definition showing the reorder cadence metric",
      "sourceIds": [
        "SRC-045",
        "SRC-172"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-071-AC-02",
      "storyId": "US-071",
      "type": "Positive",
      "tags": [
        "@US-071-AC-02",
        "@positive",
        "@opt-cap-079-01"
      ],
      "scenario": "Use the calculated insight as a metric",
      "given": [
        "the reorder cadence calculated insight is defined"
      ],
      "when": [
        "the operations administrator uses the insight for analysis"
      ],
      "then": [
        "the multidimensional metric is available for analysis, segmentation and activation"
      ],
      "evidence": "Calculated insight available in analysis, segmentation and activation",
      "sourceIds": [
        "SRC-172"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-071-AC-03",
      "storyId": "US-071",
      "type": "Boundary",
      "tags": [
        "@US-071-AC-03",
        "@boundary",
        "@opt-cap-079-01"
      ],
      "scenario": "Limit streaming insights in segmentation and activation",
      "given": [
        "a streaming insight is defined"
      ],
      "when": [
        "the operations administrator tries to use the streaming insight in segmentation or activation"
      ],
      "then": [
        "the streaming insight is not supported in segmentation and activation"
      ],
      "evidence": "Streaming insight unavailable in segmentation and activation",
      "sourceIds": [
        "SRC-172"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-072-AC-01",
      "storyId": "US-072",
      "type": "Positive",
      "tags": [
        "@US-072-AC-01",
        "@positive",
        "@opt-cap-086-01"
      ],
      "scenario": "Open a Tableau Next dashboard on Data 360",
      "given": [
        "Tableau Next, Tableau Semantics and Data 360 are licensed and set up",
        "semantic models exist",
        "the Tableau Next Platform Analyst permission set is assigned"
      ],
      "when": [
        "the sales manager opens a Tableau Next dashboard built on Data 360"
      ],
      "then": [
        "the dashboard shows visualizations from the Data 360 data"
      ],
      "evidence": "Tableau Next dashboard showing Data 360 visualizations",
      "sourceIds": [
        "SRC-182"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-072-AC-02",
      "storyId": "US-072",
      "type": "Positive",
      "tags": [
        "@US-072-AC-02",
        "@positive",
        "@opt-cap-086-01"
      ],
      "scenario": "Ask a question with conversational analytics",
      "given": [
        "a Tableau Next workspace and Data 360 data are available"
      ],
      "when": [
        "the sales manager asks a question with conversational analytics"
      ],
      "then": [
        "a conversational analytics response is returned"
      ],
      "evidence": "Conversational analytics response in Tableau Next",
      "sourceIds": [
        "SRC-182"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-072-AC-03",
      "storyId": "US-072",
      "type": "Boundary",
      "tags": [
        "@US-072-AC-03",
        "@boundary",
        "@opt-cap-086-01"
      ],
      "scenario": "Deploy Tableau Next assets in dependency order",
      "given": [
        "a DevOps data kit contains semantic models, workspaces, visualizations and dashboards"
      ],
      "when": [
        "the Data Cloud Architect deploys the data kit"
      ],
      "then": [
        "the assets deploy in the order semantic models, workspaces, visualizations and dashboards"
      ],
      "evidence": "Data kit deployment results showing Tableau Next asset order",
      "sourceIds": [
        "SRC-183"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-072-AC-04",
      "storyId": "US-072",
      "type": "Failure",
      "tags": [
        "@US-072-AC-04",
        "@failure",
        "@opt-cap-086-01"
      ],
      "scenario": "Fail when the publishing sequence is not updated",
      "given": [
        "the publishing sequence for a data kit is not updated"
      ],
      "when": [
        "the data kit deploys Tableau Next assets"
      ],
      "then": [
        "the deployment fails"
      ],
      "evidence": "Data kit deployment failure state",
      "sourceIds": [
        "SRC-183"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-073-AC-01",
      "storyId": "US-073",
      "type": "Positive",
      "tags": [
        "@US-073-AC-01",
        "@positive",
        "@opt-cap-081-01",
        "@opt-cap-082-01"
      ],
      "scenario": "Create a predictive model",
      "given": [
        "Data 360 is available",
        "training data exists",
        "AI Models is available"
      ],
      "when": [
        "the operations administrator creates a predictive model using clicks or a template for forecasting"
      ],
      "then": [
        "the predictive model is created in Data 360"
      ],
      "evidence": "Predictive model in Data 360",
      "sourceIds": [
        "SRC-175"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-073-AC-02",
      "storyId": "US-073",
      "type": "Positive",
      "tags": [
        "@US-073-AC-02",
        "@positive",
        "@opt-cap-081-01",
        "@opt-cap-082-01"
      ],
      "scenario": "Activate the predictive model",
      "given": [
        "a predictive model exists in Data 360"
      ],
      "when": [
        "the operations administrator activates the model"
      ],
      "then": [
        "the model is active for inference"
      ],
      "evidence": "Activated predictive model state",
      "sourceIds": [
        "SRC-175"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-073-AC-03",
      "storyId": "US-073",
      "type": "Positive",
      "tags": [
        "@US-073-AC-03",
        "@positive",
        "@opt-cap-081-01",
        "@opt-cap-082-01"
      ],
      "scenario": "Consume predictions for accounts",
      "given": [
        "the predictive model is activated",
        "Flow, Apex or REST access is available",
        "model permissions are present"
      ],
      "when": [
        "the operations administrator gets predictions for accounts in a batch or on demand"
      ],
      "then": [
        "predictions are returned for the accounts"
      ],
      "evidence": "Prediction output for the accounts",
      "sourceIds": [
        "SRC-176",
        "SRC-187"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-073-AC-04",
      "storyId": "US-073",
      "type": "Boundary",
      "tags": [
        "@US-073-AC-04",
        "@boundary",
        "@opt-cap-081-01",
        "@opt-cap-082-01"
      ],
      "scenario": "Consume Data 360 credits for inference",
      "given": [
        "predictions are consumed from an activated model"
      ],
      "when": [
        "inference runs"
      ],
      "then": [
        "inference usage consumes Data 360 credits"
      ],
      "evidence": "Data 360 usage showing inference credit consumption",
      "sourceIds": [
        "SRC-176",
        "SRC-187"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-074-AC-01",
      "storyId": "US-074",
      "type": "Positive",
      "tags": [
        "@US-074-AC-01",
        "@positive",
        "@opt-cap-083-01"
      ],
      "scenario": "Trigger the flow on a qualifying record change",
      "given": [
        "a data model object is mapped as part of a data stream",
        "a calculated insight object exists",
        "the flow has start conditions",
        "the user has the required Flow and Data 360 permissions"
      ],
      "when": [
        "a new or changed record meets the start conditions"
      ],
      "then": [
        "the Data Cloud-triggered flow runs"
      ],
      "evidence": "Flow run record showing the triggered execution",
      "sourceIds": [
        "SRC-177"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-074-AC-02",
      "storyId": "US-074",
      "type": "Positive",
      "tags": [
        "@US-074-AC-02",
        "@positive",
        "@opt-cap-083-01"
      ],
      "scenario": "Trigger from a data stream refresh",
      "given": [
        "a data stream refresh, connector or Ingestion API (application programming interface) load runs"
      ],
      "when": [
        "the load produces a qualifying record change"
      ],
      "then": [
        "the triggered flow runs"
      ],
      "evidence": "Flow run record after a qualifying load",
      "sourceIds": [
        "SRC-177"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-074-AC-03",
      "storyId": "US-074",
      "type": "Boundary",
      "tags": [
        "@US-074-AC-03",
        "@boundary",
        "@opt-cap-083-01"
      ],
      "scenario": "Ignore existing records",
      "given": [
        "records exist before flow activation or before the data model object is mapped"
      ],
      "when": [
        "the flow is activated or the data model object is mapped"
      ],
      "then": [
        "the flow does not run for the existing records"
      ],
      "evidence": "No flow run for existing records after activation or mapping",
      "sourceIds": [
        "SRC-177"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-074-AC-04",
      "storyId": "US-074",
      "type": "Negative",
      "tags": [
        "@US-074-AC-04",
        "@negative",
        "@opt-cap-083-01"
      ],
      "scenario": "Do not trigger from non-accelerated external objects",
      "given": [
        "a non-accelerated external object is selected as the start object"
      ],
      "when": [
        "the start conditions are met"
      ],
      "then": [
        "the flow does not trigger"
      ],
      "evidence": "No flow run from the non-accelerated external object",
      "sourceIds": [
        "SRC-177"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-075-AC-01",
      "storyId": "US-075",
      "type": "Positive",
      "tags": [
        "@US-075-AC-01",
        "@positive",
        "@opt-cap-074-01",
        "@opt-cap-061-01",
        "@opt-cap-066-01"
      ],
      "scenario": "Create a grounded prompt template",
      "given": [
        "Prompt Builder is available with a supported add-on",
        "the user has Prompt Template Manager or Customize Application permission"
      ],
      "when": [
        "the operations administrator creates a prompt template grounded with customer relationship management (CRM) merge fields and Data 360 data model objects"
      ],
      "then": [
        "the prompt template is created with the grounded inputs"
      ],
      "evidence": "Prompt template in Prompt Builder showing grounded inputs",
      "sourceIds": [
        "SRC-164",
        "SRC-165",
        "SRC-167"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-075-AC-02",
      "storyId": "US-075",
      "type": "Positive",
      "tags": [
        "@US-075-AC-02",
        "@positive",
        "@opt-cap-074-01",
        "@opt-cap-061-01",
        "@opt-cap-066-01"
      ],
      "scenario": "Retrieve Data 360 data with a template-triggered prompt flow",
      "given": [
        "a prompt template has a template-triggered prompt flow",
        "flow inputs match the prompt template inputs",
        "Data Cloud permission for retrievers is present"
      ],
      "when": [
        "the prompt template runs"
      ],
      "then": [
        "the flow retrieves Data 360 objects and adds prompt instructions"
      ],
      "evidence": "Prompt template run output showing Data 360 data",
      "sourceIds": [
        "SRC-166"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-075-AC-03",
      "storyId": "US-075",
      "type": "Positive",
      "tags": [
        "@US-075-AC-03",
        "@positive",
        "@opt-cap-074-01",
        "@opt-cap-061-01",
        "@opt-cap-066-01"
      ],
      "scenario": "Reference the prompt template from a custom agent action",
      "given": [
        "the agent is in draft state",
        "the prompt template exists",
        "the custom agent action uses the prompt template as the reference action",
        "at least one output is used"
      ],
      "when": [
        "the custom agent action runs"
      ],
      "then": [
        "the action returns the prompt template response"
      ],
      "evidence": "Agent action response generated from the prompt template",
      "sourceIds": [
        "SRC-042",
        "SRC-160"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-076-AC-01",
      "storyId": "US-076",
      "type": "Positive",
      "tags": [
        "@US-076-AC-01",
        "@positive",
        "@opt-cap-070-01"
      ],
      "scenario": "Prompt for confirmation before a record change",
      "given": [
        "a custom agent action makes a change to a record",
        "Require user confirmation is enabled in the action settings"
      ],
      "when": [
        "the agent proposes the record change to the account rep"
      ],
      "then": [
        "the account rep is asked to confirm before the change executes"
      ],
      "evidence": "Confirmation prompt in the agent conversation",
      "sourceIds": [
        "SRC-160"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-076-AC-02",
      "storyId": "US-076",
      "type": "Positive",
      "tags": [
        "@US-076-AC-02",
        "@positive",
        "@opt-cap-070-01"
      ],
      "scenario": "Execute the record change after confirmation",
      "given": [
        "the account rep is asked to confirm a record change"
      ],
      "when": [
        "the account rep confirms"
      ],
      "then": [
        "the record change executes"
      ],
      "evidence": "Record changed after confirmation",
      "sourceIds": [
        "SRC-160"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-076-AC-03",
      "storyId": "US-076",
      "type": "Positive",
      "tags": [
        "@US-076-AC-03",
        "@positive",
        "@opt-cap-070-01"
      ],
      "scenario": "Keep the record unchanged until confirmation",
      "given": [
        "the action requires user confirmation and the confirmation is pending"
      ],
      "when": [
        "the account rep has not confirmed"
      ],
      "then": [
        "the record change does not execute"
      ],
      "evidence": "Record unchanged while confirmation is pending",
      "sourceIds": [
        "SRC-160"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-077-AC-01",
      "storyId": "US-077",
      "type": "Positive",
      "tags": [
        "@US-077-AC-01",
        "@positive",
        "@opt-cap-075-01",
        "@opt-cap-084-01"
      ],
      "scenario": "Send an event with a data action",
      "given": [
        "a data action target exists for a Salesforce Platform Event, Marketing Cloud Engagement, Webhook or Amazon Kinesis target",
        "data action conditions are defined"
      ],
      "when": [
        "a monitored data model object or calculated insight object changes and meets the conditions"
      ],
      "then": [
        "a data action sends an event to the target"
      ],
      "evidence": "Event received at the data action target",
      "sourceIds": [
        "SRC-178",
        "SRC-179"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-077-AC-02",
      "storyId": "US-077",
      "type": "Positive",
      "tags": [
        "@US-077-AC-02",
        "@positive",
        "@opt-cap-075-01",
        "@opt-cap-084-01"
      ],
      "scenario": "Ingest follow-up outcome records into Data 360",
      "given": [
        "a data source for follow-up outcomes is configured",
        "data streams are mapped to data lake objects and data model objects"
      ],
      "when": [
        "the data stream ingests the outcome records"
      ],
      "then": [
        "the outcome records are ingested into Data 360"
      ],
      "evidence": "Data lake object records showing follow-up outcomes",
      "sourceIds": [
        "SRC-045",
        "SRC-168",
        "SRC-169"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-077-AC-03",
      "storyId": "US-077",
      "type": "Boundary",
      "tags": [
        "@US-077-AC-03",
        "@boundary",
        "@opt-cap-075-01",
        "@opt-cap-084-01"
      ],
      "scenario": "Read-only data action targets",
      "given": [
        "a data action target was created by an integration user"
      ],
      "when": [
        "the administrator tries to edit, disable or delete the target"
      ],
      "then": [
        "the target is read-only and cannot be changed"
      ],
      "evidence": "Data action target read-only state",
      "sourceIds": [
        "SRC-179"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-077-AC-04",
      "storyId": "US-077",
      "type": "Boundary",
      "tags": [
        "@US-077-AC-04",
        "@boundary",
        "@opt-cap-075-01",
        "@opt-cap-084-01"
      ],
      "scenario": "Consume Data 360 credits for data actions",
      "given": [
        "data actions and streaming are used"
      ],
      "when": [
        "events are sent from Data 360"
      ],
      "then": [
        "data actions and streaming usage consume Data 360 credits"
      ],
      "evidence": "Data 360 usage showing data action credit consumption",
      "sourceIds": [
        "SRC-178",
        "SRC-179"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-078-AC-01",
      "storyId": "US-078",
      "type": "Positive",
      "tags": [
        "@US-078-AC-01",
        "@positive",
        "@opt-cap-063-01"
      ],
      "scenario": "Create an agent from the B2B template",
      "given": [
        "Agentforce Studio is available",
        "the Agentforce for Guided Shopping - B2B template is available",
        "a user is selected for the agent"
      ],
      "when": [
        "the administrator creates the Guided Shopping Agent from the template"
      ],
      "then": [
        "the agent is created with the template standard subagents"
      ],
      "evidence": "Agent created from the B2B template with standard subagents",
      "sourceIds": [
        "SRC-152"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-078-AC-02",
      "storyId": "US-078",
      "type": "Positive",
      "tags": [
        "@US-078-AC-02",
        "@positive",
        "@opt-cap-063-01"
      ],
      "scenario": "Configure the messaging channel, store URLs and trusted site",
      "given": [
        "Messaging Settings is enabled with an Enhanced Chat channel",
        "the webstore ID (identifier) and store URL (uniform resource locator) are available",
        "the store domain is added as a trusted site"
      ],
      "when": [
        "the administrator configures the messaging channel, store URLs and trusted site"
      ],
      "then": [
        "the Guided Shopping Agent uses the store context in the messaging channel"
      ],
      "evidence": "Agent channel, store URL (uniform resource locator) and trusted site configuration",
      "sourceIds": [
        "SRC-150",
        "SRC-152"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-079-AC-01",
      "storyId": "US-079",
      "type": "Positive",
      "tags": [
        "@US-079-AC-01",
        "@positive",
        "@opt-cap-064-01",
        "@opt-cap-065-01"
      ],
      "scenario": "Define a subagent with instructions and actions",
      "given": [
        "an agent exists in Agentforce Studio or Builder",
        "the subagent is added or customized",
        "reasoning actions and agent actions are configured"
      ],
      "when": [
        "the administrator defines the subagent name, description, reasoning instructions, reasoning actions and agent actions"
      ],
      "then": [
        "the subagent is available",
        "its reasoning instructions resolve top to bottom before reasoning"
      ],
      "evidence": "Subagent definition showing name, instructions and actions",
      "sourceIds": [
        "SRC-154",
        "SRC-155"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-079-AC-02",
      "storyId": "US-079",
      "type": "Positive",
      "tags": [
        "@US-079-AC-02",
        "@positive",
        "@opt-cap-064-01",
        "@opt-cap-065-01"
      ],
      "scenario": "Run a one-way transition between subagents",
      "given": [
        "an Agent Script agent uses the start_agent router and configured subagents"
      ],
      "when": [
        "the conversation transitions from one subagent to another"
      ],
      "then": [
        "the transition is one-way",
        "the previous subagent prompt is discarded"
      ],
      "evidence": "Agent Script session showing a one-way transition",
      "sourceIds": [
        "SRC-157",
        "SRC-159"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-079-AC-03",
      "storyId": "US-079",
      "type": "Boundary",
      "tags": [
        "@US-079-AC-03",
        "@boundary",
        "@opt-cap-064-01",
        "@opt-cap-065-01"
      ],
      "scenario": "Skip after_reasoning when a subagent transitions away",
      "given": [
        "a subagent has an after_reasoning block"
      ],
      "when": [
        "the subagent transitions to another subagent"
      ],
      "then": [
        "after_reasoning does not run"
      ],
      "evidence": "Agent Script trace showing after_reasoning skipped",
      "sourceIds": [
        "SRC-158"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-079-AC-04",
      "storyId": "US-079",
      "type": "Boundary",
      "tags": [
        "@US-079-AC-04",
        "@boundary",
        "@opt-cap-064-01",
        "@opt-cap-065-01"
      ],
      "scenario": "Unsupported reasoning blocks by model configuration",
      "given": [
        "a subagent model configuration does not support before_reasoning or after_reasoning"
      ],
      "when": [
        "the administrator configures the block"
      ],
      "then": [
        "the block is not supported for that configuration"
      ],
      "evidence": "Agent Script configuration validation",
      "sourceIds": [
        "SRC-158"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-080-AC-01",
      "storyId": "US-080",
      "type": "Positive",
      "tags": [
        "@US-080-AC-01",
        "@positive",
        "@opt-cap-067-01"
      ],
      "scenario": "Call an external service from a custom agent action",
      "given": [
        "a custom agent action exists",
        "an external service is configured",
        "the agent is in draft state",
        "the user has Manage AI Agents permission"
      ],
      "when": [
        "the administrator configures the action to call the external service and defines inputs and outputs"
      ],
      "then": [
        "the action calls the external service",
        "the response is exposed as action outputs"
      ],
      "evidence": "Agent action response from the external service",
      "sourceIds": [
        "SRC-160"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-080-AC-02",
      "storyId": "US-080",
      "type": "Positive",
      "tags": [
        "@US-080-AC-02",
        "@positive",
        "@opt-cap-067-01"
      ],
      "scenario": "Call a MuleSoft application programming interface (API) from a custom agent action",
      "given": [
        "a custom agent action exists",
        "a MuleSoft API is configured",
        "the agent is in draft state"
      ],
      "when": [
        "the administrator configures the action to call the MuleSoft API and defines inputs and outputs"
      ],
      "then": [
        "the action calls the MuleSoft API",
        "the response is exposed as action outputs"
      ],
      "evidence": "Agent action response from the MuleSoft API",
      "sourceIds": [
        "SRC-160"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-080-AC-03",
      "storyId": "US-080",
      "type": "Permission",
      "tags": [
        "@US-080-AC-03",
        "@permission",
        "@opt-cap-067-01"
      ],
      "scenario": "Apply permissions and sharing to the custom action",
      "given": [
        "the referenced external service or MuleSoft API (application programming interface) access depends on permissions, field-level security and sharing"
      ],
      "when": [
        "a user without access to the referenced functionality uses the action"
      ],
      "then": [
        "access to the custom action is denied"
      ],
      "evidence": "Custom action unavailable to a user without access",
      "sourceIds": [
        "SRC-160"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-081-AC-01",
      "storyId": "US-081",
      "type": "Positive",
      "tags": [
        "@US-081-AC-01",
        "@positive",
        "@opt-cap-068-01"
      ],
      "scenario": "Extend an action with custom user interface components",
      "given": [
        "a custom agent action exists",
        "Apex classes and metadata exist",
        "Agentforce Builder is available"
      ],
      "when": [
        "the administrator extends the action with a custom Lightning Web Component, Lightning type or global copy"
      ],
      "then": [
        "the action response shows the custom UI content"
      ],
      "evidence": "Agent action showing custom Lightning Web Component content",
      "sourceIds": [
        "SRC-042"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-081-AC-02",
      "storyId": "US-081",
      "type": "Positive",
      "tags": [
        "@US-081-AC-02",
        "@positive",
        "@opt-cap-068-01"
      ],
      "scenario": "Cite knowledge articles, Portable Document Format (PDF) data or external uniform resource locators (URLs)",
      "given": [
        "a custom agent action is configured with Apex citations for knowledge articles, PDF data or external URLs"
      ],
      "when": [
        "the action returns a response with citations"
      ],
      "then": [
        "the response shows citations with source URLs"
      ],
      "evidence": "Agent response showing citation source URLs",
      "sourceIds": [
        "SRC-042",
        "SRC-156"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-081-AC-03",
      "storyId": "US-081",
      "type": "Boundary",
      "tags": [
        "@US-081-AC-03",
        "@boundary",
        "@opt-cap-068-01"
      ],
      "scenario": "Show citation uniform resource locators (URLs) outside trusted URLs",
      "given": [
        "a citation source URL has a domain that is not in trusted URLs"
      ],
      "when": [
        "the action returns the citation in an agent response"
      ],
      "then": [
        "the source URL is shown in the agent response"
      ],
      "evidence": "Citation source URL shown for a domain not in trusted URLs",
      "sourceIds": [
        "SRC-156"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-082-AC-01",
      "storyId": "US-082",
      "type": "Positive",
      "tags": [
        "@US-082-AC-01",
        "@positive",
        "@opt-cap-069-01"
      ],
      "scenario": "Open the standard action catalog",
      "given": [
        "the user has permission to access Agentforce",
        "add-on licenses or permissions for B2B Commerce standard actions are present"
      ],
      "when": [
        "the administrator opens the standard action catalog in the agent"
      ],
      "then": [
        "Add Order to Cart and Look Up Order Summary for Commerce are available as standard actions"
      ],
      "evidence": "Standard action catalog showing Add Order to Cart and Look Up Order Summary for Commerce",
      "sourceIds": [
        "SRC-043",
        "SRC-156"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-082-AC-02",
      "storyId": "US-082",
      "type": "Positive",
      "tags": [
        "@US-082-AC-02",
        "@positive",
        "@opt-cap-069-01"
      ],
      "scenario": "Use a standard action in the agent",
      "given": [
        "a standard action is available in the agent"
      ],
      "when": [
        "the agent uses the standard action and Einstein Requests are enabled and used"
      ],
      "then": [
        "the standard action is used",
        "Einstein Requests are consumed"
      ],
      "evidence": "Agent session showing standard action use and Einstein Request consumption",
      "sourceIds": [
        "SRC-043",
        "SRC-156"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-083-AC-01",
      "storyId": "US-083",
      "type": "Positive",
      "tags": [
        "@US-083-AC-01",
        "@positive",
        "@opt-cap-071-01"
      ],
      "scenario": "Apply Trust Layer protections to agent requests",
      "given": [
        "generative artificial intelligence (AI) features are enabled",
        "Einstein Trust Layer setup is complete",
        "org settings for guardrails and trusted URLs are configured",
        "the user has appropriate Agentforce permissions"
      ],
      "when": [
        "an agent processes a request"
      ],
      "then": [
        "zero-data retention, dynamic grounding, prompt defense, toxicity detection, audit and feedback, instruction adherence, trusted URLs and Salesforce access controls apply"
      ],
      "evidence": "Einstein Trust Layer audit record for the agent request",
      "sourceIds": [
        "SRC-156",
        "SRC-184"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-083-AC-02",
      "storyId": "US-083",
      "type": "Boundary",
      "tags": [
        "@US-083-AC-02",
        "@boundary",
        "@opt-cap-071-01"
      ],
      "scenario": "Keep data masking disabled for agents",
      "given": [
        "an agent handles a request that pattern-based or field-based masking would otherwise match"
      ],
      "when": [
        "the agent sends the prompt to the language model"
      ],
      "then": [
        "pattern-based and field-based data masking is disabled for the agent",
        "the data is not masked by those methods"
      ],
      "evidence": "Agent request not masked by pattern-based or field-based masking",
      "sourceIds": [
        "SRC-185",
        "SRC-186"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-083-AC-03",
      "storyId": "US-083",
      "type": "Boundary",
      "tags": [
        "@US-083-AC-03",
        "@boundary",
        "@opt-cap-071-01"
      ],
      "scenario": "Keep data masking disabled for prompt templates in agent actions",
      "given": [
        "a prompt template is invoked through an agent action"
      ],
      "when": [
        "the prompt template sends a prompt"
      ],
      "then": [
        "pattern-based and field-based data masking is disabled for the prompt template"
      ],
      "evidence": "Prompt template invocation without pattern-based or field-based masking",
      "sourceIds": [
        "SRC-186"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-083-AC-04",
      "storyId": "US-083",
      "type": "Boundary",
      "tags": [
        "@US-083-AC-04",
        "@boundary",
        "@opt-cap-071-01"
      ],
      "scenario": "Replace unapproved uniform resource locators (URLs) with URL_Redacted",
      "given": [
        "an agent response includes a URL that is not in trusted URLs"
      ],
      "when": [
        "the response is returned"
      ],
      "then": [
        "the URL is replaced with URL_Redacted"
      ],
      "evidence": "Agent response showing URL_Redacted",
      "sourceIds": [
        "SRC-156"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-084-AC-01",
      "storyId": "US-084",
      "type": "Positive",
      "tags": [
        "@US-084-AC-01",
        "@positive",
        "@opt-cap-072-01"
      ],
      "scenario": "Run a batch test of an agent",
      "given": [
        "Testing Center access is available in Agentforce Studio or Setup",
        "test scenarios are generated or uploaded"
      ],
      "when": [
        "the administrator runs a batch test of the agent"
      ],
      "then": [
        "the test results show response accuracy, subagent and action recognition and knowledge retrieval"
      ],
      "evidence": "Testing Center batch test results",
      "sourceIds": [
        "SRC-161"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-084-AC-02",
      "storyId": "US-084",
      "type": "Positive",
      "tags": [
        "@US-084-AC-02",
        "@positive",
        "@opt-cap-072-01"
      ],
      "scenario": "Review quality metrics",
      "given": [
        "a batch test has run"
      ],
      "when": [
        "the administrator opens the test results"
      ],
      "then": [
        "quality metrics include completeness, coherence, conciseness, latency and instruction adherence"
      ],
      "evidence": "Quality metrics shown in Testing Center results",
      "sourceIds": [
        "SRC-161",
        "SRC-163"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-085-AC-01",
      "storyId": "US-085",
      "type": "Positive",
      "tags": [
        "@US-085-AC-01",
        "@positive",
        "@opt-cap-073-01"
      ],
      "scenario": "Enable Session Tracing and review agent sessions",
      "given": [
        "Agentforce Observability is available",
        "Session Tracing is enabled from Setup"
      ],
      "when": [
        "the administrator opens the session and intent views"
      ],
      "then": [
        "the views show agent session data"
      ],
      "evidence": "Observability session and intent views",
      "sourceIds": [
        "SRC-162",
        "SRC-163"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-085-AC-02",
      "storyId": "US-085",
      "type": "Positive",
      "tags": [
        "@US-085-AC-02",
        "@positive",
        "@opt-cap-073-01"
      ],
      "scenario": "Review Agent Analytics and Agent Health",
      "given": [
        "Session Tracing is enabled and observability data exists"
      ],
      "when": [
        "the administrator opens Agent Analytics, intent clustering and tagging and Agent Health alerts"
      ],
      "then": [
        "agent performance analytics, intent clusters and tags and health alerts are shown"
      ],
      "evidence": "Agent Analytics dashboard and Agent Health alerts",
      "sourceIds": [
        "SRC-162",
        "SRC-163"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-085-AC-03",
      "storyId": "US-085",
      "type": "Boundary",
      "tags": [
        "@US-085-AC-03",
        "@boundary",
        "@opt-cap-073-01"
      ],
      "scenario": "Require Session Tracing before other tools have data",
      "given": [
        "Session Tracing is not enabled"
      ],
      "when": [
        "the administrator opens other observability tools"
      ],
      "then": [
        "those observability tools do not have data"
      ],
      "evidence": "Observability tools without data before Session Tracing is enabled",
      "sourceIds": [
        "SRC-162",
        "SRC-163"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-086-AC-01",
      "storyId": "US-086",
      "type": "Positive",
      "tags": [
        "@US-086-AC-01",
        "@positive",
        "@opt-cap-076-01"
      ],
      "scenario": "Run a Data 360 application programming interface (API) query",
      "given": [
        "a Data 360 tenant exists",
        "API access is available"
      ],
      "when": [
        "the operations administrator runs a query with the Data 360 API"
      ],
      "then": [
        "the query returns Data 360 results"
      ],
      "evidence": "Data 360 API query response",
      "sourceIds": [
        "SRC-045",
        "SRC-169"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-086-AC-02",
      "storyId": "US-086",
      "type": "Positive",
      "tags": [
        "@US-086-AC-02",
        "@positive",
        "@opt-cap-076-01"
      ],
      "scenario": "Access profiles, insights, rulesets and metadata",
      "given": [
        "Data 360 profiles, calculated insights, identity resolution rulesets and data source records exist",
        "application programming interface (API) or software development kit (SDK) access is available"
      ],
      "when": [
        "the operations administrator requests them through the Data 360 API or SDKs"
      ],
      "then": [
        "the API or SDK returns the requested profiles, calculated insights, rulesets, records or metadata"
      ],
      "evidence": "API or SDK response for Data 360 objects",
      "sourceIds": [
        "SRC-045",
        "SRC-169"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-086-AC-03",
      "storyId": "US-086",
      "type": "Positive",
      "tags": [
        "@US-086-AC-03",
        "@positive",
        "@opt-cap-076-01"
      ],
      "scenario": "Use Connect API with Apex classes",
      "given": [
        "Connect API (application programming interface) access is available",
        "Apex classes exist for a supported subset of operations"
      ],
      "when": [
        "the operations administrator calls the Connect API for a supported operation"
      ],
      "then": [
        "the operation returns the Data 360 result"
      ],
      "evidence": "Connect API response from Apex",
      "sourceIds": [
        "SRC-045",
        "SRC-169"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-087-AC-01",
      "storyId": "US-087",
      "type": "Positive",
      "tags": [
        "@US-087-AC-01",
        "@positive",
        "@opt-cap-080-01"
      ],
      "scenario": "Create and publish a standard segment",
      "given": [
        "data model objects exist",
        "an activation target exists",
        "permissions to create and publish segments are present"
      ],
      "when": [
        "the operations administrator creates a standard segment on a data model object and publishes it"
      ],
      "then": [
        "the segment is published to the activation target on a schedule or on demand"
      ],
      "evidence": "Segment published to the activation target",
      "sourceIds": [
        "SRC-173"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-087-AC-02",
      "storyId": "US-087",
      "type": "Positive",
      "tags": [
        "@US-087-AC-02",
        "@positive",
        "@opt-cap-080-01"
      ],
      "scenario": "Create a waterfall or dynamic segment",
      "given": [
        "data model objects exist"
      ],
      "when": [
        "the operations administrator creates a waterfall or dynamic segment"
      ],
      "then": [
        "the segment is created on the data model objects"
      ],
      "evidence": "Waterfall or dynamic segment definition",
      "sourceIds": [
        "SRC-173"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-087-AC-03",
      "storyId": "US-087",
      "type": "Boundary",
      "tags": [
        "@US-087-AC-03",
        "@boundary",
        "@opt-cap-080-01"
      ],
      "scenario": "Limit real-time segment capabilities",
      "given": [
        "a real-time segment is created"
      ],
      "when": [
        "the operations administrator configures the segment"
      ],
      "then": [
        "exclusion criteria and nested batch segments cannot be used",
        "segment counts and manual publish are not supported"
      ],
      "evidence": "Real-time segment configuration limits",
      "sourceIds": [
        "SRC-173"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-087-AC-04",
      "storyId": "US-087",
      "type": "Boundary",
      "tags": [
        "@US-087-AC-04",
        "@boundary",
        "@opt-cap-080-01"
      ],
      "scenario": "Require manual queries for composite keys",
      "given": [
        "a segment uses data model objects with composite keys"
      ],
      "when": [
        "the operations administrator builds the segment in Segment Canvas"
      ],
      "then": [
        "manual queries are required because Segment Canvas joins on a single field"
      ],
      "evidence": "Segment Canvas manual query requirement",
      "sourceIds": [
        "SRC-173"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-088-AC-01",
      "storyId": "US-088",
      "type": "Positive",
      "tags": [
        "@US-088-AC-01",
        "@positive",
        "@opt-cap-085-01"
      ],
      "scenario": "Deploy data kit components in publisher order",
      "given": [
        "a managed package with a data kit is installed",
        "the Data Cloud Architect permission set is assigned",
        "the deployment sequence is defined in the publisher org"
      ],
      "when": [
        "the operations administrator deploys the data kit components"
      ],
      "then": [
        "data streams, batch data transforms, calculated insights and data graphs deploy in the publisher-defined order"
      ],
      "evidence": "Data kit deployment results showing component order",
      "sourceIds": [
        "SRC-180",
        "SRC-181"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-088-AC-02",
      "storyId": "US-088",
      "type": "Failure",
      "tags": [
        "@US-088-AC-02",
        "@failure",
        "@opt-cap-085-01"
      ],
      "scenario": "Stop deployment on failure",
      "given": [
        "a data kit component deployment encounters a failure"
      ],
      "when": [
        "the deployment reaches the failed component"
      ],
      "then": [
        "the deployment stops"
      ],
      "evidence": "Data kit deployment halted at the failed component",
      "sourceIds": [
        "SRC-181"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-088-AC-03",
      "storyId": "US-088",
      "type": "Failure",
      "tags": [
        "@US-088-AC-03",
        "@failure",
        "@opt-cap-085-01"
      ],
      "scenario": "Fail when project, database, dataset, schema or table names do not match",
      "given": [
        "the source and target project, database, dataset, schema or table names do not match"
      ],
      "when": [
        "the operations administrator deploys the data kit"
      ],
      "then": [
        "deployment fails"
      ],
      "evidence": "Data kit deployment failure state",
      "sourceIds": [
        "SRC-181"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-088-AC-04",
      "storyId": "US-088",
      "type": "Boundary",
      "tags": [
        "@US-088-AC-04",
        "@boundary",
        "@opt-cap-085-01"
      ],
      "scenario": "Respect data kit data space scope",
      "given": [
        "a standard data kit or a DevOps data kit is available"
      ],
      "when": [
        "the operations administrator deploys it to a target data space"
      ],
      "then": [
        "a standard data kit deploys to any data space",
        "a DevOps data kit deploys only to the same data space"
      ],
      "evidence": "Data kit deployment target data space",
      "sourceIds": [
        "SRC-180"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-089-AC-01",
      "storyId": "US-089",
      "type": "Positive",
      "tags": [
        "@US-089-AC-01",
        "@positive",
        "@opt-cap-087-01"
      ],
      "scenario": "Review Data 360 usage in Digital Wallet",
      "given": [
        "the org has a Data 360 license and contract",
        "Digital Wallet access is available"
      ],
      "when": [
        "the operations administrator opens the Data 360 consumption card in Digital Wallet"
      ],
      "then": [
        "Data 360 usage types are shown in Digital Wallet"
      ],
      "evidence": "Digital Wallet Data 360 consumption card",
      "sourceIds": [
        "SRC-187",
        "SRC-188"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-089-AC-02",
      "storyId": "US-089",
      "type": "Positive",
      "tags": [
        "@US-089-AC-02",
        "@positive",
        "@opt-cap-087-01"
      ],
      "scenario": "Map usage to Data Services credits or Flex Credits",
      "given": [
        "the org has a Data 360 license and contract"
      ],
      "when": [
        "the operations administrator reviews consumed usage types"
      ],
      "then": [
        "usage types map to Data Services credits or Flex Credits based on the license and contract"
      ],
      "evidence": "Consumption card showing Data Services credits or Flex Credits mapping",
      "sourceIds": [
        "SRC-187",
        "SRC-188"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-089-AC-04",
      "storyId": "US-089",
      "type": "Boundary",
      "tags": [
        "@US-089-AC-04",
        "@boundary",
        "@opt-cap-087-01"
      ],
      "scenario": "Leave some usage types unmetered with Profiles licenses",
      "given": [
        "the org has Data 360 Profiles licenses"
      ],
      "when": [
        "the operations administrator reviews usage"
      ],
      "then": [
        "some usage types are unmetered"
      ],
      "evidence": "Consumption card showing unmetered usage types",
      "sourceIds": [
        "SRC-187",
        "SRC-188"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-090-AC-01",
      "storyId": "US-090",
      "type": "Positive",
      "tags": [
        "@US-090-AC-01",
        "@positive",
        "@opt-cap-091-01"
      ],
      "scenario": "Update an account field automatically",
      "given": [
        "the Agentforce Account Management add-on is available",
        "the administrator set an account text field to update automatically"
      ],
      "when": [
        "recent notes, calls or emails change the account text field value"
      ],
      "then": [
        "the account text field is updated automatically in the Account Intelligence view"
      ],
      "evidence": "Account text field updated in the Account Intelligence view",
      "sourceIds": [
        "SRC-153"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-090-AC-02",
      "storyId": "US-090",
      "type": "Positive",
      "tags": [
        "@US-090-AC-02",
        "@positive",
        "@opt-cap-091-01"
      ],
      "scenario": "Review a suggested field update",
      "given": [
        "the administrator set an account text field to require review"
      ],
      "when": [
        "a field update is suggested from recent notes, calls or emails"
      ],
      "then": [
        "the user can accept, decline or edit the suggestion in the Account Intelligence view"
      ],
      "evidence": "Field update suggestion in the Account Intelligence view",
      "sourceIds": [
        "SRC-153"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-090-AC-03",
      "storyId": "US-090",
      "type": "Positive",
      "tags": [
        "@US-090-AC-03",
        "@positive",
        "@opt-cap-091-01"
      ],
      "scenario": "Apply an edited suggestion",
      "given": [
        "a field update suggestion is shown"
      ],
      "when": [
        "the user accepts or edits the suggestion"
      ],
      "then": [
        "the account text field shows the accepted or edited value"
      ],
      "evidence": "Account text field value after accepting or editing a suggestion",
      "sourceIds": [
        "SRC-153"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    },
    {
      "id": "US-090-AC-04",
      "storyId": "US-090",
      "type": "Boundary",
      "tags": [
        "@US-090-AC-04",
        "@boundary",
        "@opt-cap-091-01"
      ],
      "scenario": "No Slack notification for account field updates",
      "given": [
        "account field updates occur"
      ],
      "when": [
        "the user checks for notifications"
      ],
      "then": [
        "notifications for account field updates are not available in Slack"
      ],
      "evidence": "No account field update notification in Slack",
      "sourceIds": [
        "SRC-153"
      ],
      "verificationStatus": "NOT RUN",
      "status": ""
    }
  ],
  "screens": [
    {
      "id": "SCR-001",
      "title": "Cart page",
      "route": "/cart",
      "primaryStageId": "STG-CART",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "Review cart lines and product subtotal; change a valid quantity or remove a line; show empty-cart state.",
      "keyStates": [
        "loading",
        "empty",
        "populated",
        "invalid-quantity",
        "denied"
      ],
      "relatedCapabilityIds": [
        "CAP-005",
        "CAP-023",
        "CAP-024"
      ],
      "dataEntityIds": [
        "J002",
        "J006",
        "J007",
        "J013",
        "J017"
      ],
      "sourceIds": [
        "SRC-001",
        "SRC-002",
        "SRC-004"
      ],
      "status": "active",
      "storyIds": [
        "US-001",
        "US-002",
        "US-022",
        "US-023"
      ]
    },
    {
      "id": "SCR-002",
      "title": "Checkout page",
      "route": "/checkout",
      "primaryStageId": "STG-CART",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "Capture a purchase-order reference and review delivery, tax, shipping and final totals before submission.",
      "keyStates": [
        "loading",
        "ready",
        "recalculating",
        "validation-error",
        "submitted"
      ],
      "relatedCapabilityIds": [
        "CAP-006",
        "CAP-033",
        "CAP-034",
        "CAP-040",
        "CAP-041",
        "CAP-023"
      ],
      "dataEntityIds": [
        "J002",
        "J003",
        "J004",
        "J005",
        "J006",
        "J007"
      ],
      "sourceIds": [
        "SRC-002",
        "SRC-003"
      ],
      "status": "active",
      "storyIds": [
        "US-003",
        "US-022"
      ]
    },
    {
      "id": "SCR-003",
      "title": "Order confirmation page",
      "route": "/checkout/confirmation",
      "primaryStageId": "STG-CART",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "Show the order confirmation reference after a successful purchase-order checkout.",
      "keyStates": [
        "confirmed",
        "pending",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-006",
        "CAP-027"
      ],
      "dataEntityIds": [
        "J090",
        "J103"
      ],
      "sourceIds": [
        "SRC-002",
        "SRC-003"
      ],
      "status": "active",
      "storyIds": [
        "US-003"
      ]
    },
    {
      "id": "SCR-004",
      "title": "Login page",
      "route": "Experience Builder login page",
      "primaryStageId": "STG-ACCESS",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "Authenticate a buyer or administrator to access the storefront and account pages.",
      "keyStates": [
        "signed-out",
        "authenticating",
        "validation-error",
        "redirected"
      ],
      "relatedCapabilityIds": [
        "CAP-012"
      ],
      "dataEntityIds": [
        "J021",
        "J031"
      ],
      "sourceIds": [
        "SRC-083"
      ],
      "status": "draft",
      "storyIds": [
        "US-011"
      ]
    },
    {
      "id": "SCR-005",
      "title": "Register / Self-Registration page",
      "route": "Experience Builder login page",
      "primaryStageId": "STG-ACCESS",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "Create a buyer account through self-registration when enabled for the store.",
      "keyStates": [
        "form",
        "validating",
        "submitting",
        "verification-pending",
        "error",
        "success"
      ],
      "relatedCapabilityIds": [
        "CAP-009"
      ],
      "dataEntityIds": [
        "J021",
        "J022",
        "J031"
      ],
      "sourceIds": [
        "SRC-030",
        "SRC-083"
      ],
      "status": "draft",
      "storyIds": [
        "US-009"
      ]
    },
    {
      "id": "SCR-006",
      "title": "Forgot Password page",
      "route": "Experience Builder login page",
      "primaryStageId": "STG-ACCESS",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "Request a password reset for a buyer account.",
      "keyStates": [
        "form",
        "validation-error",
        "submitted",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-012"
      ],
      "dataEntityIds": [
        "J031"
      ],
      "sourceIds": [
        "SRC-083"
      ],
      "status": "draft",
      "storyIds": [
        "US-011"
      ]
    },
    {
      "id": "SCR-007",
      "title": "Change Password page",
      "route": "Experience Builder login page",
      "primaryStageId": "STG-ACCESS",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "Change or set the account password from the profile area.",
      "keyStates": [
        "form",
        "validation-error",
        "submitting",
        "success"
      ],
      "relatedCapabilityIds": [
        "CAP-011",
        "CAP-012"
      ],
      "dataEntityIds": [
        "J031"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-083"
      ],
      "status": "draft",
      "storyIds": [
        "US-006"
      ]
    },
    {
      "id": "SCR-008",
      "title": "My Account page",
      "route": "Experience Builder My Account page",
      "primaryStageId": "STG-ACCESS",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "Account dashboard with persistent navigation to profile, addresses, orders, lists and other account areas.",
      "keyStates": [
        "loading",
        "ready",
        "empty",
        "denied",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-011",
        "CAP-028",
        "CAP-030"
      ],
      "dataEntityIds": [
        "J021",
        "J022",
        "J031"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-076",
        "SRC-083"
      ],
      "status": "draft",
      "storyIds": [
        "US-006"
      ]
    },
    {
      "id": "SCR-009",
      "title": "Profile page",
      "route": "Experience Builder My Account page",
      "primaryStageId": "STG-ACCESS",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "View and edit the buyer profile details and password option.",
      "keyStates": [
        "loading",
        "view",
        "edit",
        "validation-error",
        "saved"
      ],
      "relatedCapabilityIds": [
        "CAP-011"
      ],
      "dataEntityIds": [
        "J021",
        "J031"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-076",
        "SRC-083"
      ],
      "status": "draft",
      "storyIds": [
        "US-006"
      ]
    },
    {
      "id": "SCR-010",
      "title": "Address List page",
      "route": "Experience Builder My Account page",
      "primaryStageId": "STG-ACCESS",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "View saved shipping and billing addresses and edit or remove them.",
      "keyStates": [
        "loading",
        "empty",
        "populated",
        "delete-confirm",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-011"
      ],
      "dataEntityIds": [
        "J021",
        "J032"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-076"
      ],
      "status": "draft",
      "storyIds": [
        "US-007",
        "US-008"
      ]
    },
    {
      "id": "SCR-011",
      "title": "Address Form page",
      "route": "Experience Builder My Account page",
      "primaryStageId": "STG-ACCESS",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "Add or edit a shipping or billing address.",
      "keyStates": [
        "form",
        "validating",
        "save-error",
        "saved"
      ],
      "relatedCapabilityIds": [
        "CAP-011"
      ],
      "dataEntityIds": [
        "J021",
        "J032"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-076"
      ],
      "status": "draft",
      "storyIds": [
        "US-007"
      ]
    },
    {
      "id": "SCR-012",
      "title": "Commerce Storefront (Home) page",
      "route": "Experience Builder standard page",
      "primaryStageId": "STG-CATALOG",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "Storefront landing page with navigation, featured categories and product collections.",
      "keyStates": [
        "loading",
        "ready",
        "empty",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-014",
        "CAP-015",
        "CAP-010"
      ],
      "dataEntityIds": [
        "J019",
        "J011",
        "J020",
        "J012",
        "J013"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-006",
        "SRC-075"
      ],
      "status": "draft",
      "storyIds": [
        "US-010",
        "US-014"
      ]
    },
    {
      "id": "SCR-013",
      "title": "Category / Product List Page (PLP)",
      "route": "Experience Builder object page",
      "primaryStageId": "STG-CATALOG",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "Browse products in a category with filters, sorting and product cards.",
      "keyStates": [
        "loading",
        "populated",
        "empty",
        "no-results",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-014",
        "CAP-015",
        "CAP-010"
      ],
      "dataEntityIds": [
        "J012",
        "J015",
        "J013",
        "J019"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-075",
        "SRC-076"
      ],
      "status": "draft",
      "storyIds": [
        "US-010",
        "US-014"
      ]
    },
    {
      "id": "SCR-014",
      "title": "Search Results page",
      "route": "Experience Builder standard page",
      "primaryStageId": "STG-CATALOG",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "Search the catalog and refine results with filters and sorting.",
      "keyStates": [
        "loading",
        "results",
        "no-results",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-015"
      ],
      "dataEntityIds": [
        "J013",
        "J012",
        "J019"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-076"
      ],
      "status": "draft",
      "storyIds": [
        "US-014"
      ]
    },
    {
      "id": "SCR-015",
      "title": "Product Detail Page (PDP)",
      "route": "Experience Builder object page",
      "primaryStageId": "STG-CATALOG",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "View product details, media, pricing, variations, attachments and purchase actions.",
      "keyStates": [
        "loading",
        "available",
        "out-of-stock",
        "invalid-quantity",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-016",
        "CAP-017",
        "CAP-019",
        "CAP-024",
        "CAP-005"
      ],
      "dataEntityIds": [
        "J013",
        "J016",
        "J017",
        "J129"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-076"
      ],
      "status": "draft",
      "storyIds": [
        "US-001",
        "US-015",
        "US-016",
        "US-023"
      ]
    },
    {
      "id": "SCR-016",
      "title": "My Lists / Wishlist page",
      "route": "Experience Builder standard page",
      "primaryStageId": "STG-CATALOG",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "View and manage saved wishlists or product lists.",
      "keyStates": [
        "loading",
        "empty",
        "populated",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-018"
      ],
      "dataEntityIds": [
        "J013"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-075"
      ],
      "status": "draft",
      "storyIds": [
        "US-017"
      ]
    },
    {
      "id": "SCR-017",
      "title": "Cart List page",
      "route": "Experience Builder page",
      "primaryStageId": "STG-CART",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "List saved carts and open, create, sort or manage them when advanced cart management is enabled.",
      "keyStates": [
        "loading",
        "empty",
        "populated",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-047"
      ],
      "dataEntityIds": [
        "J002",
        "J006",
        "J029"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-077"
      ],
      "status": "draft",
      "storyIds": [
        "US-026"
      ]
    },
    {
      "id": "SCR-018",
      "title": "Cart Detail page",
      "route": "Experience Builder object page",
      "primaryStageId": "STG-CART",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "View and edit one saved cart, including lines, sharing, import/export and checkout actions.",
      "keyStates": [
        "loading",
        "ready",
        "empty",
        "locked",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-005",
        "CAP-047"
      ],
      "dataEntityIds": [
        "J002",
        "J006",
        "J007",
        "J029"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-075",
        "SRC-077"
      ],
      "status": "draft",
      "storyIds": [
        "US-026"
      ]
    },
    {
      "id": "SCR-019",
      "title": "Quick Order page",
      "route": "Experience Builder standard page",
      "primaryStageId": "STG-CART",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "Enter SKUs or product lines to add multiple items to the cart quickly.",
      "keyStates": [
        "form",
        "validating",
        "partial-success",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-048"
      ],
      "dataEntityIds": [
        "J013",
        "J002",
        "J006"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-075"
      ],
      "status": "draft",
      "storyIds": [
        "US-027"
      ]
    },
    {
      "id": "SCR-020",
      "title": "Split Shipment page",
      "route": "Experience Builder page",
      "primaryStageId": "STG-CART",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "Split cart items across multiple delivery addresses and shipping groups during checkout.",
      "keyStates": [
        "loading",
        "editing",
        "validating",
        "error",
        "ready"
      ],
      "relatedCapabilityIds": [
        "CAP-033"
      ],
      "dataEntityIds": [
        "J002",
        "J004",
        "J005",
        "J006"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-082"
      ],
      "status": "draft",
      "storyIds": []
    },
    {
      "id": "SCR-021",
      "title": "Order Templates list page",
      "route": "Experience Builder page",
      "primaryStageId": "STG-CART",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "List saved order templates, rename or describe them and add templates to the cart.",
      "keyStates": [
        "loading",
        "empty",
        "populated",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-049"
      ],
      "dataEntityIds": [
        "J013",
        "J002",
        "J006"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-081"
      ],
      "status": "draft",
      "storyIds": [
        "US-028"
      ]
    },
    {
      "id": "SCR-022",
      "title": "Order Template Detail page",
      "route": "Experience Builder page",
      "primaryStageId": "STG-CART",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "View and edit products and configurations saved in one order template.",
      "keyStates": [
        "loading",
        "ready",
        "empty",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-049"
      ],
      "dataEntityIds": [
        "J013",
        "J002",
        "J006"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-081"
      ],
      "status": "draft",
      "storyIds": [
        "US-028"
      ]
    },
    {
      "id": "SCR-023",
      "title": "Quote List page",
      "route": "Experience Builder page",
      "primaryStageId": "STG-QUOTES",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "List buyer quote requests and open their details and status.",
      "keyStates": [
        "loading",
        "empty",
        "populated",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-025"
      ],
      "dataEntityIds": [
        "J162",
        "J164",
        "J163"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-080"
      ],
      "status": "draft",
      "storyIds": [
        "US-024"
      ]
    },
    {
      "id": "SCR-024",
      "title": "Quote Details page",
      "route": "Experience Builder page",
      "primaryStageId": "STG-QUOTES",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "View a quote request with line items, notes and current quote status.",
      "keyStates": [
        "loading",
        "open",
        "pending",
        "renegotiated",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-025"
      ],
      "dataEntityIds": [
        "J162",
        "J164",
        "J166"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-080"
      ],
      "status": "draft",
      "storyIds": [
        "US-024"
      ]
    },
    {
      "id": "SCR-025",
      "title": "Quote Summary Details page",
      "route": "Experience Builder page",
      "primaryStageId": "STG-QUOTES",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "Review a quote summary and accept and buy, copy to cart, renegotiate or decline it.",
      "keyStates": [
        "loading",
        "ready",
        "accepting",
        "renegotiating",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-025",
        "CAP-026"
      ],
      "dataEntityIds": [
        "J162",
        "J164",
        "J166"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-080"
      ],
      "status": "draft",
      "storyIds": [
        "US-024",
        "US-025"
      ]
    },
    {
      "id": "SCR-026",
      "title": "Quote Confirmation page",
      "route": "Experience Builder page",
      "primaryStageId": "STG-QUOTES",
      "personaIds": [
        "PER-BUYER",
        "PER-ADMIN"
      ],
      "purpose": "Confirm a submitted quote request to the buyer.",
      "keyStates": [
        "submitted",
        "pending",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-024"
      ],
      "dataEntityIds": [
        "J162",
        "J164"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-080"
      ],
      "status": "draft",
      "storyIds": [
        "US-023"
      ]
    },
    {
      "id": "SCR-027",
      "title": "Orders / Order History page",
      "route": "Experience Builder page",
      "primaryStageId": "STG-ORDERCAPTURE",
      "personaIds": [
        "PER-BUYER",
        "PER-SERVICE"
      ],
      "purpose": "List previous orders with filtering, sorting and reorder actions.",
      "keyStates": [
        "loading",
        "empty",
        "populated",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-028"
      ],
      "dataEntityIds": [
        "J090",
        "J095",
        "J103",
        "J097"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-076"
      ],
      "status": "draft",
      "storyIds": [
        "US-031"
      ]
    },
    {
      "id": "SCR-028",
      "title": "Order Details page",
      "route": "Experience Builder page",
      "primaryStageId": "STG-ORDERCAPTURE",
      "personaIds": [
        "PER-BUYER",
        "PER-SERVICE"
      ],
      "purpose": "Show details for one previous order including delivery groups, amounts, status and products.",
      "keyStates": [
        "loading",
        "ready",
        "denied",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-028"
      ],
      "dataEntityIds": [
        "J090",
        "J091",
        "J095",
        "J103",
        "J097"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-076"
      ],
      "status": "draft",
      "storyIds": [
        "US-031"
      ]
    },
    {
      "id": "SCR-030",
      "title": "Subscriptions page",
      "route": "Experience Builder page",
      "primaryStageId": "STG-ORDERCAPTURE",
      "personaIds": [
        "PER-BUYER",
        "PER-FINANCE"
      ],
      "purpose": "View and manage subscription products and terms from the store account area.",
      "keyStates": [
        "loading",
        "empty",
        "active",
        "change-pending",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-030"
      ],
      "dataEntityIds": [
        "J013",
        "J090",
        "J095"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-080"
      ],
      "status": "draft",
      "storyIds": [
        "US-033"
      ]
    },
    {
      "id": "SCR-031",
      "title": "Profile menu (Account Switcher)",
      "route": "site header profile menu",
      "primaryStageId": "STG-ACCESS",
      "personaIds": [
        "PER-BUYER"
      ],
      "purpose": "Switch the effective account to an external managed account from the profile menu.",
      "keyStates": [
        "closed",
        "open",
        "switching",
        "switched",
        "error"
      ],
      "relatedCapabilityIds": [
        "CAP-013"
      ],
      "dataEntityIds": [
        "J021"
      ],
      "sourceIds": [
        "SRC-004",
        "SRC-090"
      ],
      "status": "draft",
      "storyIds": [
        "US-012"
      ]
    }
  ],
  "dataEntities": [
    {
      "id": "J021",
      "name": "Account",
      "apiName": "Account",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Buyer accounts and groups",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One organization the business deals with; here, the hospital customer.",
      "example": "North Valley Hospital.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm",
      "status": "active",
      "screenIds": [
        "SCR-004",
        "SCR-005",
        "SCR-008",
        "SCR-009",
        "SCR-010",
        "SCR-011",
        "SCR-031"
      ]
    },
    {
      "id": "J022",
      "name": "Buyer Account",
      "apiName": "BuyerAccount",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Buyer accounts and groups",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Marks one account as enabled to buy in the store, with its buyer settings.",
      "example": "North Valley Hospital enabled as a B2B buyer.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyeraccount.htm",
      "status": "active",
      "screenIds": [
        "SCR-005",
        "SCR-008"
      ]
    },
    {
      "id": "J024",
      "name": "Buyer Group",
      "apiName": "BuyerGroup",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Buyer accounts and groups",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One group of buyers that share pricing, entitlement and promotion rules.",
      "example": "Regional Hospitals buyer group.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergroup.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J027",
      "name": "Buyer Group Related Object",
      "apiName": "BuyerGroupRelatedObject",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Buyer accounts and groups",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Associates a currency or a supported ship-to country with a buyer group.",
      "example": "US dollars and United States assigned to Regional Hospitals.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergrouprelatedobject.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J039",
      "name": "External Managed Account",
      "apiName": "DelegatedAccount",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Buyer accounts and groups",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One delegated relationship that lets an external user manage another account.",
      "example": "A purchasing-group contact authorized to buy for North Valley Hospital.",
      "notes": "Applies only if delegated account management is used; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_delegatedaccount.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J025",
      "name": "Buyer Group Member",
      "apiName": "BuyerGroupMember",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Buyer accounts and groups",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Places one buyer in one buyer group.",
      "example": "North Valley Hospital added to Regional Hospitals.",
      "notes": "Flagged for review, though group membership is usually how buyers get access; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergroupmember.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J031",
      "name": "Contact",
      "apiName": "Contact",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Customer accounts and contacts",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One person at an account, such as a buyer or a receiving contact.",
      "example": "Alex Morgan, materials manager at North Valley Hospital.",
      "notes": "Flagged for review. Buyer users are normally tied to a person record; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contact.htm",
      "status": "active",
      "screenIds": [
        "SCR-004",
        "SCR-005",
        "SCR-006",
        "SCR-007",
        "SCR-008",
        "SCR-009"
      ]
    },
    {
      "id": "J032",
      "name": "Contact Point Address",
      "apiName": "ContactPointAddress",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Customer accounts and contacts",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One saved billing or shipping address for a buyer.",
      "example": "Ship-to: 102 Spring Valley Road, Receiving Dock B.",
      "notes": "The definition cites individual or person accounts; verify for business buyers.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactpointaddress.htm",
      "status": "active",
      "screenIds": [
        "SCR-010",
        "SCR-011"
      ]
    },
    {
      "id": "J035",
      "name": "Entitlement Buyer Group",
      "apiName": "CommerceEntitlementBuyerGroup",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Store access and entitlements",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Applies one entitlement policy to one buyer group.",
      "example": "Hospital Products policy applied to Regional Hospitals.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_commerceentitlementbuyergroup.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J036",
      "name": "Entitlement Policy",
      "apiName": "CommerceEntitlementPolicy",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Store access and entitlements",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One policy controlling which products and prices a buyer group can see.",
      "example": "Hospital Products policy covering wound-care items.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_commerceentitlementpolicy.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J042",
      "name": "Store Buyer Group",
      "apiName": "WebStoreBuyerGroup",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Store access and entitlements",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Gives one buyer group access to one store.",
      "example": "Regional Hospitals assigned to ABC Hospital Supply Store.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/sforce-api-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J038",
      "name": "Entitlement Product",
      "apiName": "CommerceEntitlementProduct",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Store access and entitlements",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Adds one product to one entitlement policy.",
      "example": "Surgical Dressing Box included in the Hospital Products policy.",
      "notes": "Flagged for review, though policies normally list products this way; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_commerceentitlementproduct.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J041",
      "name": "Sales Organization",
      "apiName": "Sales_Organization__c",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Customer sales relationships",
      "classification": "Custom / packaged",
      "role": "Supporting",
      "meaning": "Custom, reusable sales organization referenced by customer sales areas.",
      "example": "Sales organization ABC US West.",
      "notes": "Custom; confirm relevance. API name is a captured candidate; verify in target org. Captured custom/packaged object from the DataModel snapshot; not a recommendation — use only if unavoidable and owner-approved.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J034",
      "name": "Customer Sales Area",
      "apiName": "Customer_Sales_Area__c",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Customer sales relationships",
      "classification": "Custom / packaged",
      "role": "Supporting",
      "meaning": "Custom sales-area context for a sold-to customer, with sales organization, distribution channel and division codes.",
      "example": "Sales org 1000, channel 10, division 00 for North Valley Hospital.",
      "notes": "Custom ERP-style record; confirm use. API name is a captured candidate; verify in target org. Captured custom/packaged object from the DataModel snapshot; not a recommendation — use only if unavoidable and owner-approved.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J033",
      "name": "Customer Partner Assignment",
      "apiName": "Customer_Partner_Assignment__c",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "Customer sales relationships",
      "classification": "Custom / packaged",
      "role": "Supporting",
      "meaning": "Custom assignment of one partner function to a customer's sales area.",
      "example": "Ship-to partner North Valley Hospital Main Campus for the hospital's sales area.",
      "notes": "Custom; verify fields and whether order processing uses it. API name is a captured candidate; verify in target org. Captured custom/packaged object from the DataModel snapshot; not a recommendation — use only if unavoidable and owner-approved.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J028",
      "name": "Buyer Group Share",
      "apiName": "BuyerGroupShare",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one buyer group. Not a business transaction.",
      "example": "Merchandising team granted access to Regional Hospitals.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J040",
      "name": "External Managed Account Share",
      "apiName": "DelegatedAccountShare",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one delegated-account record. Not a business transaction.",
      "example": "Partner admins granted access to the delegated relationship.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J023",
      "name": "Buyer Account Share",
      "apiName": "BuyerAccountShare",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting a user or group visibility of one buyer record. Not a business transaction.",
      "example": "Account team granted read access to the hospital's buyer record.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J026",
      "name": "Buyer Group Member Share",
      "apiName": "BuyerGroupMemberShare",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one buyer-group membership. Not a business transaction.",
      "example": "Commerce admins granted access to the hospital's group membership.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J037",
      "name": "Entitlement Policy History",
      "apiName": "CommerceEntitlementPolicyHistory",
      "primaryStageId": "STG-ACCESS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on an entitlement policy. Not a business transaction.",
      "example": "Policy description updated to include dressings.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J019",
      "name": "Store",
      "apiName": "WebStore",
      "primaryStageId": "STG-CATALOG",
      "subcategory": "Stores and catalogs",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One B2B storefront where buyers browse, price and order.",
      "example": "ABC Hospital Supply Store.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstore.htm",
      "status": "active",
      "screenIds": [
        "SCR-012",
        "SCR-013",
        "SCR-014"
      ]
    },
    {
      "id": "J011",
      "name": "Catalog",
      "apiName": "ProductCatalog",
      "primaryStageId": "STG-CATALOG",
      "subcategory": "Stores and catalogs",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One catalog holding the category hierarchy shown to buyers.",
      "example": "Hospital Supplies Catalog.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productcatalog.htm",
      "status": "active",
      "screenIds": [
        "SCR-012"
      ]
    },
    {
      "id": "J018",
      "name": "Sales Store Catalog",
      "apiName": "SalesStoreCatalog",
      "primaryStageId": "STG-CATALOG",
      "subcategory": "Stores and catalogs",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One association between a store and a catalog in the sales-store model.",
      "example": "Hospital Supplies Catalog associated with the ABC hospital store.",
      "notes": "Overlaps with J020; verify which one this store uses.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_salesstorecatalog.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J020",
      "name": "Store Catalog",
      "apiName": "WebStoreCatalog",
      "primaryStageId": "STG-CATALOG",
      "subcategory": "Stores and catalogs",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Assigns one catalog to one store.",
      "example": "Hospital Supplies Catalog assigned to ABC Hospital Supply Store.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstorecatalog.htm",
      "status": "active",
      "screenIds": [
        "SCR-012"
      ]
    },
    {
      "id": "J012",
      "name": "Category",
      "apiName": "ProductCategory",
      "primaryStageId": "STG-CATALOG",
      "subcategory": "Categories and products",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One category in a catalog's hierarchy.",
      "example": "Wound Care > Dressings.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productcategory.htm",
      "status": "active",
      "screenIds": [
        "SCR-012",
        "SCR-013",
        "SCR-014"
      ]
    },
    {
      "id": "J015",
      "name": "Product Category Product",
      "apiName": "ProductCategoryProduct",
      "primaryStageId": "STG-CATALOG",
      "subcategory": "Categories and products",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Assigns one product to one category.",
      "example": "Surgical Dressing Box placed in Wound Care > Dressings.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productcategoryproduct.htm",
      "status": "active",
      "screenIds": [
        "SCR-013"
      ]
    },
    {
      "id": "J013",
      "name": "Product",
      "apiName": "Product2",
      "primaryStageId": "STG-CATALOG",
      "subcategory": "Categories and products",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One product the company sells.",
      "example": "Surgical Dressing Box (50 sterile dressings).",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm",
      "status": "active",
      "screenIds": [
        "SCR-001",
        "SCR-012",
        "SCR-013",
        "SCR-014",
        "SCR-015",
        "SCR-016",
        "SCR-019",
        "SCR-021",
        "SCR-022",
        "SCR-030"
      ]
    },
    {
      "id": "J016",
      "name": "Product Quantity Rule",
      "apiName": "ProductQuantityRule",
      "primaryStageId": "STG-CATALOG",
      "subcategory": "Purchase quantity rules",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Links one purchase-quantity rule to one product.",
      "example": "Box quantity limits applied to Surgical Dressing Box.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productquantityrule.htm",
      "status": "active",
      "screenIds": [
        "SCR-015"
      ]
    },
    {
      "id": "J017",
      "name": "Quantity Rule",
      "apiName": "PurchaseQuantityRule",
      "primaryStageId": "STG-CATALOG",
      "subcategory": "Purchase quantity rules",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One rule restricting how many units of a product can be bought.",
      "example": "Minimum 1, maximum 20, in steps of 1 box.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_purchasequantityrule.htm",
      "status": "active",
      "screenIds": [
        "SCR-001",
        "SCR-015"
      ]
    },
    {
      "id": "J030",
      "name": "Catalog Share",
      "apiName": "ProductCatalogShare",
      "primaryStageId": "STG-CATALOG",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one catalog. Not a business transaction.",
      "example": "Catalog managers granted edit access to Hospital Supplies Catalog.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J014",
      "name": "Product Catalog History",
      "apiName": "ProductCatalogHistory",
      "primaryStageId": "STG-CATALOG",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a catalog. Not a business transaction.",
      "example": "Catalog name changed from Hospital Supplies to Hospital Supplies 2026.",
      "notes": "Requires field history tracking; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J127",
      "name": "Buyer Group Price Book",
      "apiName": "BuyerGroupPricebook",
      "primaryStageId": "STG-PRICING",
      "subcategory": "Price books and assignments",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Assigns one price book to one buyer group.",
      "example": "Hospital Contract Prices assigned to Regional Hospitals.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergrouppricebook.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J131",
      "name": "Store Price Book",
      "apiName": "WebStorePricebook",
      "primaryStageId": "STG-PRICING",
      "subcategory": "Price books and assignments",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Assigns one price book to one store.",
      "example": "Hospital Contract Prices assigned to ABC Hospital Supply Store.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstorepricebook.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J128",
      "name": "Price Book",
      "apiName": "Pricebook2",
      "primaryStageId": "STG-PRICING",
      "subcategory": "Price books and assignments",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One price book listing products and their prices.",
      "example": "Hospital Contract Prices 2026.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebook2.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J145",
      "name": "Price Adjustment Schedule",
      "apiName": "PriceAdjustmentSchedule",
      "primaryStageId": "STG-PRICING",
      "subcategory": "Price adjustments and tiers",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One schedule of tiered discounts based on quantity, configuration or product combinations.",
      "example": "Dressing volume tiers.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_priceadjustmentschedule.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J147",
      "name": "Price Adjustment Tier",
      "apiName": "PriceAdjustmentTier",
      "primaryStageId": "STG-PRICING",
      "subcategory": "Price adjustments and tiers",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One discount tier in a tiered discount schedule.",
      "example": "10–49 boxes: 5% off.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_priceadjustmenttier.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J149",
      "name": "Price Book Entry Adjustment",
      "apiName": "PricebookEntryAdjustment",
      "primaryStageId": "STG-PRICING",
      "subcategory": "Price adjustments and tiers",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Read-only link between a product price and a tiered discount schedule.",
      "example": "Dressing volume tiers linked to the $45.00 dressing-box price.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebookentryadjustment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J148",
      "name": "Price Adjustment Tier History",
      "apiName": "PriceAdjustmentTierHistory",
      "primaryStageId": "STG-PRICING",
      "subcategory": "Price adjustments and tiers",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a discount tier. Not a business transaction.",
      "example": "Tier discount changed from 4% to 5%.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J129",
      "name": "Price Book Entry",
      "apiName": "PricebookEntry",
      "primaryStageId": "STG-PRICING",
      "subcategory": "Product prices",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One product's price in one price book.",
      "example": "Surgical Dressing Box at $45.00.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebookentry.htm",
      "status": "active",
      "screenIds": [
        "SCR-015"
      ]
    },
    {
      "id": "J146",
      "name": "Price Adjustment Schedule History",
      "apiName": "PriceAdjustmentScheduleHistory",
      "primaryStageId": "STG-PRICING",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a tiered discount schedule. Not a business transaction.",
      "example": "Schedule renamed to Dressing Volume 2026.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J130",
      "name": "Price Book Entry History",
      "apiName": "PricebookEntryHistory",
      "primaryStageId": "STG-PRICING",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a product price. Not a business transaction.",
      "example": "List price changed from $46.00 to $45.00.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J150",
      "name": "Promotion",
      "apiName": "Promotion",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Promotion setup and eligibility",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One promotion offered in a store.",
      "example": "10% off wound-care dressings.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotion.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J159",
      "name": "Promotion Tier",
      "apiName": "PromotionTier",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Promotion setup and eligibility",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One tier of a multi-tier promotion.",
      "example": "Spend $500+: 5% off; $1,000+: 8% off.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotiontier.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J153",
      "name": "Promotion Qualifier",
      "apiName": "PromotionQualifier",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Promotion setup and eligibility",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "The product, category or order a buyer must purchase to qualify for a promotion.",
      "example": "Qualifies when buying any Wound Care item.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionqualifier.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J151",
      "name": "Promotion Line Item Rule",
      "apiName": "PromotionLineItemRule",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Promotion setup and eligibility",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Compound conditions that decide when a promotion applies.",
      "example": "Applies when the cart has 2 or more wound-care items.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionlineitemrule.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J154",
      "name": "Promotion Segment",
      "apiName": "PromotionSegment",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Promotion audience and targets",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One segment that makes promotions available to stores or buyer groups.",
      "example": "Regional Hospitals promotion segment.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionsegment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J155",
      "name": "Promotion Segment Buyer Group",
      "apiName": "PromotionSegmentBuyerGroup",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Promotion audience and targets",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Adds one buyer group to one promotion segment.",
      "example": "Regional Hospitals added to its promotion segment.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionsegmentbuyergroup.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J156",
      "name": "Promotion Segment Sales Store",
      "apiName": "PromotionSegmentSalesStore",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Promotion audience and targets",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Adds one store to one promotion segment.",
      "example": "ABC Hospital Supply Store added to the segment.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionsegmentsalesstore.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J152",
      "name": "Promotion Market Segment",
      "apiName": "PromotionMarketSegment",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Promotion audience and targets",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One B2B market segment that promotions can be assigned to.",
      "example": "Hospital market segment.",
      "notes": "Relationship to J154 is unclear; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionmarketsegment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J158",
      "name": "Promotion Target",
      "apiName": "PromotionTarget",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Promotion audience and targets",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "The product, category or order that receives a promotion's discount.",
      "example": "10% off Surgical Dressing Box.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotiontarget.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J135",
      "name": "Cart Item Price Adjustment",
      "apiName": "CartItemPriceAdjustment",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Cart discounts",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One price adjustment, such as a promotion discount, on a cart line.",
      "example": "−$9.00 on the two-box line.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartitempriceadjustment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J133",
      "name": "Cart Adjustment Group",
      "apiName": "WebCartAdjustmentGroup",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Cart discounts",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Groups related price adjustments applied to a cart.",
      "example": "Wound-care promotion adjustments on the hospital's cart.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcartadjustmentgroup.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J134",
      "name": "Cart Delivery Group Method Adjustment",
      "apiName": "CartDeliveryGroupMethodAdj",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Cart discounts",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One shipping-promotion discount on a delivery method.",
      "example": "$12.00 ground shipping waived.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartdeliverygroupmethodadj.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J136",
      "name": "Coupon",
      "apiName": "Coupon",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Coupons and redemption",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One coupon code used to unlock an eligible promotion.",
      "example": "WOUND10.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_coupon.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J137",
      "name": "Coupon Code Redemption",
      "apiName": "CouponCodeRedemption",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Coupons and redemption",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One recorded use of a coupon code.",
      "example": "WOUND10 redeemed once by North Valley Hospital.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_couponcoderedemption.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J132",
      "name": "Cart Adjustment Basis",
      "apiName": "WebCartAdjustmentBasis",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Coupons and redemption",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Records the coupon behind a cart price adjustment.",
      "example": "Coupon WOUND10 behind a 10% cart discount.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcartadjustmentbasis.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J139",
      "name": "Order Adjustment Group",
      "apiName": "OrderAdjustmentGroup",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Order and fulfillment adjustments",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Groups the price adjustments applied to an order.",
      "example": "Wound-care promotion adjustments on the hospital's order.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderadjustmentgroup.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J141",
      "name": "Order Adjustment Group Summary",
      "apiName": "OrderAdjustmentGroupSummary",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Order and fulfillment adjustments",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Current state of one group of order price adjustments after changes.",
      "example": "Order-level discount group after the return.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderadjustmentgroupsummary.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J142",
      "name": "Order Product Adjustment Line Item",
      "apiName": "OrderItemAdjustmentLineItem",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Order and fulfillment adjustments",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One price adjustment applied to an order line.",
      "example": "−$9.00 on the two-box order line.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemadjustmentlineitem.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J144",
      "name": "Order Product Adjustment Line Item Summary",
      "apiName": "OrderItemAdjustmentLineSummary",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Order and fulfillment adjustments",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Current state of the price adjustments on an ordered line after changes.",
      "example": "Discount on the one remaining box: −$4.50.",
      "notes": "How discounts are prorated after a return depends on configuration.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemadjustmentlinesummary.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J138",
      "name": "Fulfillment Order Item Adjustment",
      "apiName": "FulfillmentOrderItemAdjustment",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "Order and fulfillment adjustments",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One price adjustment carried onto a fulfillment line.",
      "example": "−$9.00 discount on the two-box fulfillment line.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fulfillmentorderitemadjustment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J157",
      "name": "Promotion Share",
      "apiName": "PromotionShare",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one promotion. Not a business transaction.",
      "example": "Marketing team granted edit access to the dressing promotion.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J140",
      "name": "Order Adjustment Group History",
      "apiName": "OrderAdjustmentGroupHistory",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on an order's adjustment group. Not a business transaction.",
      "example": "Adjustment group description edited.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J143",
      "name": "Order Product Adjustment Line Item History",
      "apiName": "OrderItemAdjustmentLineItemHistory",
      "primaryStageId": "STG-PROMOTIONS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on an order-line adjustment. Not a business transaction.",
      "example": "Adjustment description edited.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J161",
      "name": "Opportunity",
      "apiName": "Opportunity",
      "primaryStageId": "STG-QUOTES",
      "subcategory": "Sales opportunities",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One sales deal being pursued.",
      "example": "North Valley Hospital annual dressing supply deal.",
      "notes": "Flagged for review; may not be part of store buying.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunity.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J162",
      "name": "Quote",
      "apiName": "Quote",
      "primaryStageId": "STG-QUOTES",
      "subcategory": "Quote and quote lines",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One proposal of prices for products and services.",
      "example": "Quote for 200 Surgical Dressing Boxes at $42.00 each.",
      "notes": "Whether quotes turn into store orders here is unverified.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quote.htm",
      "status": "active",
      "screenIds": [
        "SCR-023",
        "SCR-024",
        "SCR-025",
        "SCR-026"
      ]
    },
    {
      "id": "J164",
      "name": "Quote Line Item",
      "apiName": "QuoteLineItem",
      "primaryStageId": "STG-QUOTES",
      "subcategory": "Quote and quote lines",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One product, quantity and price proposed on a quote.",
      "example": "Surgical Dressing Box × 200 at $42.00.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotelineitem.htm",
      "status": "active",
      "screenIds": [
        "SCR-023",
        "SCR-024",
        "SCR-025",
        "SCR-026"
      ]
    },
    {
      "id": "J166",
      "name": "Quote PDF",
      "apiName": "QuoteDocument",
      "primaryStageId": "STG-QUOTES",
      "subcategory": "Generated quote documents",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One generated document version of a quote.",
      "example": "PDF of the dressing quote sent to the hospital.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotedocument.htm",
      "status": "active",
      "screenIds": [
        "SCR-024",
        "SCR-025"
      ]
    },
    {
      "id": "J163",
      "name": "Quote History",
      "apiName": "QuoteHistory",
      "primaryStageId": "STG-QUOTES",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a quote. Not a business transaction.",
      "example": "Quote expiration date extended by 30 days.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": [
        "SCR-023"
      ]
    },
    {
      "id": "J165",
      "name": "Quote Line Item History",
      "apiName": "QuoteLineItemHistory",
      "primaryStageId": "STG-QUOTES",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a quote line. Not a business transaction.",
      "example": "Quoted unit price changed from $43.00 to $42.00.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J167",
      "name": "Quote Share",
      "apiName": "QuoteShare",
      "primaryStageId": "STG-QUOTES",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one quote. Not a business transaction.",
      "example": "Sales manager granted access to the hospital's quote.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J002",
      "name": "Cart",
      "apiName": "WebCart",
      "primaryStageId": "STG-CART",
      "subcategory": "Cart and products",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One buyer's shopping cart in the store, with product, shipping and tax totals.",
      "example": "North Valley Hospital's cart: 2 Surgical Dressing Boxes, $90.00 subtotal plus shipping.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcart.htm",
      "status": "active",
      "screenIds": [
        "SCR-001",
        "SCR-002",
        "SCR-017",
        "SCR-018",
        "SCR-019",
        "SCR-020",
        "SCR-021",
        "SCR-022"
      ]
    },
    {
      "id": "J006",
      "name": "Cart Item",
      "apiName": "CartItem",
      "primaryStageId": "STG-CART",
      "subcategory": "Cart and products",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One product or charge line in a cart, with its quantity and price.",
      "example": "Surgical Dressing Box × 2 at $45.00 each.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartitem.htm",
      "status": "active",
      "screenIds": [
        "SCR-001",
        "SCR-002",
        "SCR-017",
        "SCR-018",
        "SCR-019",
        "SCR-020",
        "SCR-021",
        "SCR-022"
      ]
    },
    {
      "id": "J003",
      "name": "Cart Checkout Session",
      "apiName": "CartCheckoutSession",
      "primaryStageId": "STG-CART",
      "subcategory": "Checkout sessions and validation",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One checkout attempt that carries a cart through checkout toward an order.",
      "example": "Session started when the hospital's buyer clicks Checkout on the two-box cart.",
      "notes": "Checkout steps depend on store configuration; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartcheckoutsession.htm",
      "status": "active",
      "screenIds": [
        "SCR-002"
      ]
    },
    {
      "id": "J007",
      "name": "Cart Message",
      "apiName": "CartValidationOutput",
      "primaryStageId": "STG-CART",
      "subcategory": "Checkout sessions and validation",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One error or warning message attached to part of a cart, such as a line or delivery group.",
      "example": "Warning on the dressing-box line: requested quantity exceeds available stock.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartvalidationoutput.htm",
      "status": "active",
      "screenIds": [
        "SCR-001",
        "SCR-002",
        "SCR-018"
      ]
    },
    {
      "id": "J005",
      "name": "Cart Delivery Group Method",
      "apiName": "CartDeliveryGroupMethod",
      "primaryStageId": "STG-CART",
      "subcategory": "Delivery and inventory",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "The delivery option selected for one cart delivery group.",
      "example": "Ground delivery, 3–5 business days, $12.00.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartdeliverygroupmethod.htm",
      "status": "active",
      "screenIds": [
        "SCR-002",
        "SCR-020"
      ]
    },
    {
      "id": "J004",
      "name": "Cart Delivery Group",
      "apiName": "CartDeliveryGroup",
      "primaryStageId": "STG-CART",
      "subcategory": "Delivery and inventory",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Groups the cart lines going to one delivery address.",
      "example": "Both boxes going to North Valley Hospital, Receiving Dock B.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartdeliverygroup.htm",
      "status": "active",
      "screenIds": [
        "SCR-002",
        "SCR-020"
      ]
    },
    {
      "id": "J009",
      "name": "Inventory Reservation",
      "apiName": "InventoryReservation",
      "primaryStageId": "STG-CART",
      "subcategory": "Delivery and inventory",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Tracks inventory held for one cart while checkout completes.",
      "example": "2 dressing boxes held while the hospital completes checkout.",
      "notes": "Applies only if inventory reservation is configured.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_inventoryreservation.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J029",
      "name": "Cart Share",
      "apiName": "WebCartShare",
      "primaryStageId": "STG-CART",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting a user or group visibility of one cart. Not a business transaction.",
      "example": "Second hospital buyer granted access to the shared dressing cart.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": [
        "SCR-017",
        "SCR-018"
      ]
    },
    {
      "id": "J109",
      "name": "Sales Channel",
      "apiName": "SalesChannel",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "Order source and buyer",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Identifies where an order came from.",
      "example": "B2B Store channel.",
      "notes": "Flagged for review; module fit uncertain.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_saleschannel.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J090",
      "name": "Order",
      "apiName": "Order",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "Original orders and order products",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One order: either the original purchase or a later change order.",
      "example": "Original order for 2 boxes; a later change order records −1 for the return.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_order.htm",
      "status": "active",
      "screenIds": [
        "SCR-003",
        "SCR-027",
        "SCR-028",
        "SCR-030"
      ]
    },
    {
      "id": "J095",
      "name": "Order Product",
      "apiName": "OrderItem",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "Original orders and order products",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One product, service or charge line on an order or change order.",
      "example": "Surgical Dressing Box × 2 at $45.00; on the change order, quantity −1.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitem.htm",
      "status": "active",
      "screenIds": [
        "SCR-027",
        "SCR-028",
        "SCR-030"
      ]
    },
    {
      "id": "J102",
      "name": "Order Product Type",
      "apiName": "OrderItemType",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "Original orders and order products",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Shows whether an order line is a product line or a charge line.",
      "example": "Product line for the boxes; charge line for shipping.",
      "notes": "Exact role is unclear; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemtype.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J091",
      "name": "Order Delivery Group",
      "apiName": "OrderDeliveryGroup",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "Delivery groups",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Groups the order lines that share one delivery method and address.",
      "example": "Both boxes by ground to Receiving Dock B.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderdeliverygroup.htm",
      "status": "active",
      "screenIds": [
        "SCR-028"
      ]
    },
    {
      "id": "J092",
      "name": "Order Delivery Group Summary",
      "apiName": "OrderDeliveryGroupSummary",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "Delivery groups",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Current state of the products that share one recipient and delivery method.",
      "example": "Ground delivery group showing 1 box kept after the return.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderdeliverygroupsummary.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J098",
      "name": "Order Product Summary Relationship",
      "apiName": "OrderItemSummaryRelationship",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "Order summaries, summary lines and changes",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Connects a main ordered line to an associated line, such as a bundle component.",
      "example": "Wound-care kit line linked to the dressing box it includes.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemsummaryrelationship.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J103",
      "name": "Order Summary",
      "apiName": "OrderSummary",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "Order summaries, summary lines and changes",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Current view of one order: the original order plus later changes.",
      "example": "The hospital's order now showing 1 box kept and 1 returned.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ordersummary.htm",
      "status": "active",
      "screenIds": [
        "SCR-003",
        "SCR-027",
        "SCR-028"
      ]
    },
    {
      "id": "J104",
      "name": "Order Summary Additional Info",
      "apiName": "OrderSummaryAdditionalInfo",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "Order summaries, summary lines and changes",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Extra context stored for an order, such as inventory reservation details.",
      "example": "Reservation details kept for the hospital's order.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ordersummaryadditionalinfo.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J097",
      "name": "Order Product Summary",
      "apiName": "OrderItemSummary",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "Order summaries, summary lines and changes",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Current quantities and state of one ordered line after later changes.",
      "example": "Ordered 2, returned 1, current quantity 1.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemsummary.htm",
      "status": "active",
      "screenIds": [
        "SCR-027",
        "SCR-028"
      ]
    },
    {
      "id": "J089",
      "name": "ABC PO Confirmation (anonymized API)",
      "apiName": "ABC_PO_Confirmation__c",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "Confirmations and related data",
      "classification": "Custom / packaged",
      "role": "Supporting",
      "meaning": "Custom tracker for one confirmation-email attempt on an approved test order.",
      "example": "Confirmation email attempt for the hospital's test order.",
      "notes": "Proof-of-concept; confirm production relevance. API name is a captured candidate; verify in target org. Captured custom/packaged object from the DataModel snapshot; not a recommendation — use only if unavoidable and owner-approved.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J096",
      "name": "Order Product History",
      "apiName": "OrderItemHistory",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on an order line. Not a business transaction.",
      "example": "Line description edited before activation.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J105",
      "name": "Order Summary Additional Info Share",
      "apiName": "OrderSummaryAdditionalInfoShare",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of an order's extra-context record. Not a business transaction.",
      "example": "Fulfillment team granted access to the reservation details.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J108",
      "name": "Order Summary Share",
      "apiName": "OrderSummaryShare",
      "primaryStageId": "STG-ORDERCAPTURE",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one order's current view. Not a business transaction.",
      "example": "Service team granted read access to the hospital's order.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J064",
      "name": "Shipping Configuration Set",
      "apiName": "ShippingConfigurationSet",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Routing and delivery setup",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One shipping configuration for a set of products in a store.",
      "example": "Standard shipping rules for wound-care products.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shippingconfigurationset.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J043",
      "name": "Delivery Estimation Setup",
      "apiName": "DeliveryEstimationSetup",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Routing and delivery setup",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One configuration for the delivery estimates a store shows.",
      "example": "Estimated delivery shown as 3–5 business days at checkout.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_deliveryestimationsetup.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J107",
      "name": "Order Summary Routing Schedule",
      "apiName": "OrderSummaryRoutingSchedule",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Routing and delivery setup",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One attempt to route an order to inventory locations for fulfillment.",
      "example": "Routing attempt assigning both boxes to the Reno warehouse.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ordersummaryroutingschedule.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J062",
      "name": "Shipping Carrier",
      "apiName": "ShippingCarrier",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Shipping carriers and methods",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One shipping company in the carrier setup.",
      "example": "Valley Freight Lines.",
      "notes": "Salesforce setup only, separate from the carrier's own systems.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shippingcarrier.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J053",
      "name": "Location Shipping Carrier Method",
      "apiName": "LocationShippingCarrierMethod",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Shipping carriers and methods",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One carrier service available at a location or location group.",
      "example": "Ground service available from the Reno warehouse.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_locationshippingcarriermethod.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J054",
      "name": "Order Delivery Method",
      "apiName": "OrderDeliveryMethod",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Shipping carriers and methods",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One delivery method, with the options a buyer chose for it.",
      "example": "Standard Ground.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderdeliverymethod.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J063",
      "name": "Shipping Carrier Method",
      "apiName": "ShippingCarrierMethod",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Shipping carriers and methods",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One service offered by a shipping carrier.",
      "example": "Valley Freight Ground, 3–5 days.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shippingcarriermethod.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J051",
      "name": "Location Group",
      "apiName": "LocationGroup",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Locations and inventory",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One group of locations treated together for inventory availability.",
      "example": "West Region Warehouses.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_locationgroup.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J065",
      "name": "Web Store Inventory Source",
      "apiName": "WebStoreInventorySource",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Locations and inventory",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Sets where a store reads inventory availability from.",
      "example": "Store availability drawn from West Region Warehouses.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstoreinventorysource.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J052",
      "name": "Location Group Assignment",
      "apiName": "LocationGroupAssignment",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Locations and inventory",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Places one location in one location group.",
      "example": "Reno warehouse added to West Region Warehouses.",
      "notes": "Flagged for review.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_locationgroupassignment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J050",
      "name": "Location",
      "apiName": "Location",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Locations and inventory",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One physical place, such as a warehouse, used for inventory or fulfillment.",
      "example": "Reno Distribution Warehouse.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_location.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J049",
      "name": "Inventory Item Reservation",
      "apiName": "InventoryItemReservation",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Locations and inventory",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Inventory reserved for one product at one location.",
      "example": "2 dressing boxes reserved at the Reno warehouse.",
      "notes": "Depends on the inventory service in use; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_inventoryitemreservation.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J160",
      "name": "Address",
      "apiName": "Address",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Locations and inventory",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One mailing, billing or home address belonging to a location.",
      "example": "Reno warehouse: 50 Industrial Way.",
      "notes": "Defined as a location address; buyer addresses are J032. Verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_address.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J044",
      "name": "Fulfillment Order",
      "apiName": "FulfillmentOrder",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Fulfillment orders and fulfillment order products",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One unit of fulfillment work for lines that share a location, delivery method and recipient.",
      "example": "Ship 2 dressing boxes from the Reno warehouse by ground to the hospital.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fulfillmentorder.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J047",
      "name": "Fulfillment Order Product",
      "apiName": "FulfillmentOrderLineItem",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Fulfillment orders and fulfillment order products",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One product or delivery-charge quantity assigned to fulfillment work.",
      "example": "Surgical Dressing Box, quantity 2.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fulfillmentorderlineitem.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J056",
      "name": "Pick Ticket Assignment",
      "apiName": "PickTicketAssignment",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Picking and packing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Links one piece of fulfillment work to one pick list.",
      "example": "The hospital's shipment work added to the morning pick list.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pickticketassignment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J055",
      "name": "Pick Ticket",
      "apiName": "PickTicket",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Picking and packing",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One list of product quantities for staff to pick at a location.",
      "example": "Morning pick list at the Reno warehouse.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pickticket.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J057",
      "name": "Pick Ticket Product",
      "apiName": "PickTicketProduct",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Picking and packing",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One product quantity to pick on a pick list.",
      "example": "Surgical Dressing Box × 2 from aisle 4.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pickticketproduct.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J060",
      "name": "Shipment Item",
      "apiName": "ShipmentItem",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Shipments and shipment items",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One product quantity included in a shipment.",
      "example": "2 Surgical Dressing Boxes in the carton.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shipmentitem.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J058",
      "name": "Shipment",
      "apiName": "Shipment",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "Shipments and shipment items",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One shipment of order products, with carrier and tracking details.",
      "example": "One carton by ground, tracking number TRACK-DEMO-001.",
      "notes": "Field Service also uses this record type; this page covers its order shipment use.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shipment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J045",
      "name": "Fulfillment Order History",
      "apiName": "FulfillmentOrderHistory",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on fulfillment work. Not a business transaction.",
      "example": "Fulfillment location changed from Reno to Sacramento.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J048",
      "name": "Fulfillment Order Product History",
      "apiName": "FulfillmentOrderLineItemHistory",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a fulfillment line. Not a business transaction.",
      "example": "Fulfillment quantity edited from 2 to 1.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J059",
      "name": "Shipment History",
      "apiName": "ShipmentHistory",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a shipment. Not a business transaction.",
      "example": "Tracking number added to the carton.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J061",
      "name": "Shipment Item History",
      "apiName": "ShipmentItemHistory",
      "primaryStageId": "STG-FULFILLMENT",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a shipment item. Not a business transaction.",
      "example": "Shipped quantity corrected from 1 to 2.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J182",
      "name": "Tax Engine",
      "apiName": "TaxEngine",
      "primaryStageId": "STG-TAX",
      "subcategory": "Tax setup and rates",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One configured tax-engine provider instance and its merchant credentials.",
      "example": "Connection to an external tax provider's sandbox.",
      "notes": "Salesforce setup only; transactions at the provider are external.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxengine.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J183",
      "name": "Tax Policy",
      "apiName": "TaxPolicy",
      "primaryStageId": "STG-TAX",
      "subcategory": "Tax setup and rates",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "A group of tax treatments that decide how products are taxed.",
      "example": "US Medical Supplies tax policy.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxpolicy.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J184",
      "name": "Tax Rate",
      "apiName": "TaxRate",
      "primaryStageId": "STG-TAX",
      "subcategory": "Tax setup and rates",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One tax rate for a tax code and country.",
      "example": "Illustrative 8% rate for a general-goods code.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxrate.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J185",
      "name": "Tax Treatment",
      "apiName": "TaxTreatment",
      "primaryStageId": "STG-TAX",
      "subcategory": "Tax setup and rates",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Details of how tax is calculated, including which tax engine to use.",
      "example": "Surgical supplies taxed through the external engine.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxtreatment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J008",
      "name": "Cart Tax",
      "apiName": "CartTax",
      "primaryStageId": "STG-TAX",
      "subcategory": "Cart tax",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One tax amount calculated for a cart line before the order is placed.",
      "example": "Estimated tax of $7.20 on the two-box line.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_carttax.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J046",
      "name": "Fulfillment Order Item Tax",
      "apiName": "FulfillmentOrderItemTax",
      "primaryStageId": "STG-TAX",
      "subcategory": "Order and fulfillment tax",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Tax on one fulfillment line or its adjustment.",
      "example": "$7.20 tax on the two-box fulfillment line.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fulfillmentorderitemtax.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J099",
      "name": "Order Product Tax Line Item",
      "apiName": "OrderItemTaxLineItem",
      "primaryStageId": "STG-TAX",
      "subcategory": "Order and fulfillment tax",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One tax amount applied to an order line.",
      "example": "$7.20 tax on the two-box line.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemtaxlineitem.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J101",
      "name": "Order Product Tax Line Item Summary",
      "apiName": "OrderItemTaxLineItemSummary",
      "primaryStageId": "STG-TAX",
      "subcategory": "Order and fulfillment tax",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Current tax on an ordered line or its adjustment, after later changes.",
      "example": "Line tax now $3.60 after one box is returned.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemtaxlineitemsummary.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "EXT01",
      "name": "Stripe tax transaction",
      "apiName": "",
      "primaryStageId": "STG-TAX",
      "subcategory": "Return and provider tax",
      "classification": "External record",
      "role": "Main",
      "meaning": "A tax transaction recorded by Stripe outside Salesforce, with a reversal recorded separately when applicable.",
      "example": "A provider tax transaction; a reversal was not verified.",
      "notes": "External provider record, not a Salesforce object.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J171",
      "name": "Return Order Item Tax",
      "apiName": "ReturnOrderItemTax",
      "primaryStageId": "STG-TAX",
      "subcategory": "Return and provider tax",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Tax on one return line or return adjustment.",
      "example": "$3.60 tax on the returned box.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorderitemtax.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J100",
      "name": "Order Product Tax Line Item History",
      "apiName": "OrderItemTaxLineItemHistory",
      "primaryStageId": "STG-TAX",
      "subcategory": "History and audit",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on an order-line tax amount. Not a business transaction.",
      "example": "Tax rate field corrected.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J001",
      "name": "Order Product Summary Change",
      "apiName": "OrderItemSummaryChange",
      "primaryStageId": "STG-RETURNS",
      "subcategory": "Cancellation and order changes",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Records one change to an ordered line's current state, such as a quantity reduced by a cancellation or return.",
      "example": "Return of 1 of 2 Surgical Dressing Boxes reduces the line's current quantity from 2 to 1.",
      "notes": "System-generated. It records the effect on the order, not the return itself.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemsummarychange.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J168",
      "name": "Return Order",
      "apiName": "ReturnOrder",
      "primaryStageId": "STG-RETURNS",
      "subcategory": "Return orders and products",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One authorized return of ordered products; it can also cover a repair return.",
      "example": "Return authorization for 1 Surgical Dressing Box.",
      "notes": "No direct link to the resulting change order is asserted.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorder.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J172",
      "name": "Return Order Line Item",
      "apiName": "ReturnOrderLineItem",
      "primaryStageId": "STG-RETURNS",
      "subcategory": "Return orders and products",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One product and the quantities expected, received, rejected and returned on a return.",
      "example": "Surgical Dressing Box: expected 1, received 1, rejected 0.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorderlineitem.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J106",
      "name": "Order Summary Relationship",
      "apiName": "OrderSummaryRelationship",
      "primaryStageId": "STG-RETURNS",
      "subcategory": "Return adjustments and exchanges",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Connects an original order to a related exchange order.",
      "example": "Original order linked to an exchange order shipping a replacement box.",
      "notes": "The scenario is a return, not an exchange.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ordersummaryrelationship.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J170",
      "name": "Return Order Item Adjustment",
      "apiName": "ReturnOrderItemAdjustment",
      "primaryStageId": "STG-RETURNS",
      "subcategory": "Return adjustments and exchanges",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One price adjustment on a return line, such as a fee or a reversed discount.",
      "example": "$5.00 restocking fee on the returned box.",
      "notes": "Fees were not demonstrated.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorderitemadjustment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J169",
      "name": "Return Order History",
      "apiName": "ReturnOrderHistory",
      "primaryStageId": "STG-RETURNS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a return. Not a business transaction.",
      "example": "Return reason edited to Damaged in transit.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J173",
      "name": "Return Order Line Item History",
      "apiName": "ReturnOrderLineItemHistory",
      "primaryStageId": "STG-RETURNS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a return line. Not a business transaction.",
      "example": "Received quantity updated from 0 to 1.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J174",
      "name": "Return Order Share",
      "apiName": "ReturnOrderShare",
      "primaryStageId": "STG-RETURNS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one return. Not a business transaction.",
      "example": "Warehouse receiving team granted access to the return.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J074",
      "name": "Invoice Line",
      "apiName": "InvoiceLine",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "Invoices and lines",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One amount owed for a product, service or fee on an invoice.",
      "example": "Surgical Dressing Box × 2, $90.00.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_invoiceline.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J072",
      "name": "Invoice",
      "apiName": "Invoice",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "Invoices and lines",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One bill stating the total the buyer must pay.",
      "example": "$90.00 for 2 boxes + $7.20 tax + $12.00 shipping = $109.20.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_invoice.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J069",
      "name": "Credit Memo Line",
      "apiName": "CreditMemoLine",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "Credit memos and lines",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One product, adjustment or tax line on a credit memo.",
      "example": "Surgical Dressing Box × 1, $45.00 credit.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_creditmemoline.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J066",
      "name": "Credit Memo",
      "apiName": "CreditMemo",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "Credit memos and lines",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One document reducing what the buyer owes under an earlier invoice.",
      "example": "Credit of $45.00 plus $3.60 tax for the returned box.",
      "notes": "A credit is not a refund of money.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_creditmemo.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J068",
      "name": "Credit Memo Invoice Application",
      "apiName": "CreditMemoInvApplication",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "Credit applications",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Applies an amount from one credit memo to one invoice.",
      "example": "$48.60 credit applied to the hospital's invoice.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_creditmemoinvapplication.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J077",
      "name": "Payment Line Invoice",
      "apiName": "PaymentLineInvoice",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "Payment applications",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One application, or reversal of an application, of a payment amount to an invoice.",
      "example": "$109.20 card payment applied to the hospital's invoice.",
      "notes": "This applies a payment to an invoice. It is not a refund link.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentlineinvoice.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J067",
      "name": "Credit Memo History",
      "apiName": "CreditMemoHistory",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a credit memo. Not a business transaction.",
      "example": "Credit description edited.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J070",
      "name": "Credit Memo Line History",
      "apiName": "CreditMemoLineHistory",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a credit memo line. Not a business transaction.",
      "example": "Line amount corrected from $46.00 to $45.00.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J071",
      "name": "Credit Memo Share",
      "apiName": "CreditMemoShare",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one credit memo. Not a business transaction.",
      "example": "Accounts receivable team granted access to the credit.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J073",
      "name": "Invoice History",
      "apiName": "InvoiceHistory",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on an invoice. Not a business transaction.",
      "example": "Invoice due date moved by 15 days.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J075",
      "name": "Invoice Line History",
      "apiName": "InvoiceLineHistory",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on an invoice line. Not a business transaction.",
      "example": "Line description edited.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J076",
      "name": "Invoice Share",
      "apiName": "InvoiceShare",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one invoice. Not a business transaction.",
      "example": "Hospital finance contact granted read access to the invoice.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J078",
      "name": "Payment Line Invoice History",
      "apiName": "PaymentLineInvoiceHistory",
      "primaryStageId": "STG-INVOICES",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a payment-to-invoice application. Not a business transaction.",
      "example": "Applied amount edited.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J111",
      "name": "Gateway Provider Payment Method Type",
      "apiName": "GtwyProvPaymentMethodType",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Payment setup and methods",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Describes one payment method a gateway provider can process.",
      "example": "Card processing mapped for the test gateway provider.",
      "notes": "Salesforce setup for an external provider.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_gtwyprovpaymentmethodtype.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J112",
      "name": "Merchant Account Payment Method Type",
      "apiName": "MerchAccPaymentMethodType",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Payment setup and methods",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One payment method within a store's set of payment methods.",
      "example": "Card listed first in the store's payment options.",
      "notes": "Flagged for review.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_merchaccpaymentmethodtype.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J010",
      "name": "Merchant Account Payment Method Set",
      "apiName": "MerchAccPaymentMethodSet",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Payment setup and methods",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One ordered list of the payment methods a store offers at checkout.",
      "example": "Store payment options, in order: card, then bank transfer.",
      "notes": "Verify which methods are actually configured.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_merchaccpaymentmethodset.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J123",
      "name": "Payment Method",
      "apiName": "PaymentMethod",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Payment setup and methods",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "The payment instrument a buyer uses to pay.",
      "example": "Hospital purchasing card on file.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentmethod.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J110",
      "name": "Card Payment Method",
      "apiName": "CardPaymentMethod",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Payment setup and methods",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One saved credit or debit card used as a payment method.",
      "example": "Hospital purchasing card ending 1234.",
      "notes": "Applies only if card payment is used.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cardpaymentmethod.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J122",
      "name": "Payment Link",
      "apiName": "PaymentLink",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Payment setup and methods",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One shareable link a customer can use to pay.",
      "example": "Link emailed to the hospital to pay an outstanding balance.",
      "notes": "Flagged for review.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentlink.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J113",
      "name": "Order Payment Summary",
      "apiName": "OrderPaymentSummary",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Checkout and payment summaries",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Current payment amounts for one payment method on one order.",
      "example": "Card: $109.20 captured, $48.60 refunded.",
      "notes": "Gateway results may be simulated.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderpaymentsummary.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J115",
      "name": "Payment Authorization",
      "apiName": "PaymentAuthorization",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Authorizations and payments",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One authorization reserving funds that can later be captured or reversed.",
      "example": "$109.20 authorized on the hospital's card at checkout.",
      "notes": "An authorization is not a capture. Invoiced or offline terms may skip it.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentauthorization.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J121",
      "name": "Payment Group",
      "apiName": "PaymentGroup",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Authorizations and payments",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Groups the payment transactions processed for one order or invoice.",
      "example": "All payment activity for the hospital's order.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgroup.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J114",
      "name": "Payment",
      "apiName": "Payment",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Authorizations and payments",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One recorded payment event, such as a capture.",
      "example": "$109.20 captured from the hospital's card.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_payment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J116",
      "name": "Payment Authorization Adjustment",
      "apiName": "PaymentAuthAdjustment",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Authorizations and payments",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One adjustment to an earlier authorization.",
      "example": "Authorization reduced by $48.60 after a pre-shipment change.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentauthadjustment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J124",
      "name": "Refund",
      "apiName": "Refund",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Credits and refunds",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One return of funds against an earlier payment, with its processing state.",
      "example": "$48.60 refunded to the hospital's card for the returned box.",
      "notes": "A pending refund is not processed. A simulated gateway does not move real money.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_refund.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J118",
      "name": "Payment Credit Transaction",
      "apiName": "PaymentCreditTransaction",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Credits and refunds",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One transaction against a payment credit.",
      "example": "Transaction recording $48.60 against the hospital's payment credit.",
      "notes": "Definition is thin; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentcredittransaction.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J117",
      "name": "Payment Credit",
      "apiName": "PaymentCredit",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Credits and refunds",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Tracks an amount of money returned to the customer.",
      "example": "$48.60 returned to the hospital for one box.",
      "notes": "Overlaps with refunds (J124); verify which records this org creates.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentcredit.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J125",
      "name": "Refund Line Payment",
      "apiName": "RefundLinePayment",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Credits and refunds",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Allocates part of a refund to one earlier payment.",
      "example": "$48.60 of the refund allocated to the original $109.20 capture.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_refundlinepayment.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J119",
      "name": "Payment Gateway",
      "apiName": "PaymentGateway",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Gateway and provider evidence",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "The configured connection to one external payment gateway.",
      "example": "Test gateway connection for the hospital store.",
      "notes": "The provider is external. A simulated gateway does not move real money.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgateway.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J120",
      "name": "Payment Gateway Log",
      "apiName": "PaymentGatewayLog",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "Gateway and provider evidence",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One log of a request and response exchanged with a payment gateway.",
      "example": "Log of the $48.60 refund request and the gateway's reply.",
      "notes": "Logs a request; it does not prove bank settlement.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgatewaylog.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J093",
      "name": "Order Payment Summary Reference",
      "apiName": "OrderPaymentSummaryReference",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Lets one order's payment state be shared with another order.",
      "example": "Original order's card payment also referenced by an exchange order.",
      "notes": "Flagged for review; relevant mainly to exchanges.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderpaymentsummaryreference.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J094",
      "name": "Order Payment Summary Share",
      "apiName": "OrderPaymentSummaryShare",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one order's payment state. Not a business transaction.",
      "example": "Finance team granted access to the order's payment record.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J126",
      "name": "Refund Line Payment History",
      "apiName": "RefundLinePaymentHistory",
      "primaryStageId": "STG-PAYMENTS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a refund allocation. Not a business transaction.",
      "example": "Allocated amount edited.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J175",
      "name": "Asset",
      "apiName": "Asset",
      "primaryStageId": "STG-SERVICE",
      "subcategory": "Customer assets",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One purchased item the customer owns, tracked for service.",
      "example": "Surgical Dressing Box lot recorded as purchased by the hospital.",
      "notes": "Consumables are rarely tracked this way; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J180",
      "name": "Product Warranty Term",
      "apiName": "ProductWarrantyTerm",
      "primaryStageId": "STG-SERVICE",
      "subcategory": "Warranty terms and coverage",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Links a product or product family to a warranty term.",
      "example": "Surgical Dressing Box covered by the 90-day defect term.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productwarrantyterm.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J181",
      "name": "Warranty Term",
      "apiName": "WarrantyTerm",
      "primaryStageId": "STG-SERVICE",
      "subcategory": "Warranty terms and coverage",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One set of warranty coverage terms, including any exchange options.",
      "example": "Defect coverage: replacement within 90 days.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_warrantyterm.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J176",
      "name": "Asset Warranty",
      "apiName": "AssetWarranty",
      "primaryStageId": "STG-SERVICE",
      "subcategory": "Warranty terms and coverage",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "Warranty terms that apply to one owned item, including exclusions and extensions.",
      "example": "90-day defect coverage on the hospital's box lot.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetwarranty.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J178",
      "name": "Entitlement",
      "apiName": "Entitlement",
      "primaryStageId": "STG-SERVICE",
      "subcategory": "Service cases and support",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "The customer support an account or contact is eligible to receive.",
      "example": "Standard support: response within 1 business day.",
      "notes": "A support entitlement, not commerce visibility (J036).",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitlement.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J177",
      "name": "Case",
      "apiName": "Case",
      "primaryStageId": "STG-SERVICE",
      "subcategory": "Service cases and support",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One customer issue or request.",
      "example": "Hospital reports that one box arrived damaged and asks to return it.",
      "notes": "No direct link from cases to returns is assumed.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J179",
      "name": "Entitlement History",
      "apiName": "EntitlementHistory",
      "primaryStageId": "STG-SERVICE",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Audit entry for one tracked field change on a support entitlement. Not a business transaction.",
      "example": "Support end date extended by one year.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J088",
      "name": "Registered External Service",
      "apiName": "RegisteredExternalService",
      "primaryStageId": "STG-OPERATIONS",
      "subcategory": "Processing and integrations",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Registers one external service, such as tax or shipping, that a store calls during checkout.",
      "example": "External tax calculation service registered for the store.",
      "notes": "This is a registration in Salesforce. The service runs at an external provider.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_registeredexternalservice.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J080",
      "name": "Async Operation Tracker",
      "apiName": "AsyncOperationTracker",
      "primaryStageId": "STG-OPERATIONS",
      "subcategory": "Processing and integrations",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Tracks the status of one background request started from a quote, order or credit memo.",
      "example": "Background request to turn the hospital's quote into an order.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asyncoperationtracker.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J079",
      "name": "Async Operation Log",
      "apiName": "AsyncOperationLog",
      "primaryStageId": "STG-OPERATIONS",
      "subcategory": "Processing and integrations",
      "classification": "Standard / system",
      "role": "Main",
      "meaning": "One progress and status log for a sync with the inventory service.",
      "example": "Nightly availability sync for West Region Warehouses.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asyncoperationlog.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J085",
      "name": "Process Exception",
      "apiName": "ProcessException",
      "primaryStageId": "STG-OPERATIONS",
      "subcategory": "Exceptions and recovery",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "One recorded business-process failure, such as on an order, that needs attention.",
      "example": "Exception: payment capture failed for the hospital's order.",
      "notes": "Created only where processing is set up to raise one.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processexception.htm",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J087",
      "name": "Process Exception Share",
      "apiName": "ProcessExceptionShare",
      "primaryStageId": "STG-OPERATIONS",
      "subcategory": "History and sharing",
      "classification": "Standard / system",
      "role": "Supporting",
      "meaning": "Access entry granting visibility of one process exception. Not a business transaction.",
      "example": "Order operations queue granted access to the exception.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J081",
      "name": "Order Payment Summary Change Event",
      "apiName": "OrderPaymentSummaryChangeEvent",
      "primaryStageId": "STG-OPERATIONS",
      "subcategory": "Change events and audit",
      "classification": "Change event (not record)",
      "role": "Supporting",
      "meaning": "Change-event message reporting a change to an order's payment state. A notification, not a stored record.",
      "example": "Event sent when the captured amount for the hospital's order changes.",
      "notes": "Requires change data capture subscribers; verify.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J082",
      "name": "Order Product Summary Change Event",
      "apiName": "OrderItemSummaryChangeEvent",
      "primaryStageId": "STG-OPERATIONS",
      "subcategory": "Change events and audit",
      "classification": "Change event (not record)",
      "role": "Supporting",
      "meaning": "Change-event message reporting a change to an ordered line's current state. A notification, not a stored record.",
      "example": "Event sent when the dressing line's quantity drops after the return.",
      "notes": "Different from J001, which is a stored change record.",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J083",
      "name": "Order Product Tax Line Item Summary Change Event",
      "apiName": "OrderItemTaxLineItemSummaryChangeEvent",
      "primaryStageId": "STG-OPERATIONS",
      "subcategory": "Change events and audit",
      "classification": "Change event (not record)",
      "role": "Supporting",
      "meaning": "Change-event message reporting a change to a line's current tax. A notification, not a stored record.",
      "example": "Event sent when line tax drops from $7.20 to $3.60.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J084",
      "name": "Order Summary Change Event",
      "apiName": "OrderSummaryChangeEvent",
      "primaryStageId": "STG-OPERATIONS",
      "subcategory": "Change events and audit",
      "classification": "Change event (not record)",
      "role": "Supporting",
      "meaning": "Change-event message reporting a change to an order's current view. A notification, not a stored record.",
      "example": "Event sent when the order's total drops after the return.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    },
    {
      "id": "J086",
      "name": "Process Exception Change Event",
      "apiName": "ProcessExceptionChangeEvent",
      "primaryStageId": "STG-OPERATIONS",
      "subcategory": "Change events and audit",
      "classification": "Change event (not record)",
      "role": "Supporting",
      "meaning": "Change-event message reporting that a process exception was created or changed. A notification, not a stored record.",
      "example": "Event sent when the capture exception is resolved.",
      "notes": "",
      "sourceIds": [
        "SRC-074"
      ],
      "sourceUrl": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "status": "active",
      "screenIds": []
    }
  ],
  "decisions": [
    {
      "id": "DEC-001",
      "statement": "Use Cart & checkout as the first thin-slice stage for the fictional ABC Med worked example.",
      "owner": "Rajeev (BA + SA)",
      "date": "2026-12-27",
      "status": "Superseded by DEC-004",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-002",
      "statement": "The DeliveryGuide is a reusable industry reference asset. ABC Med rows are fictional illustrative examples with synthetic data, not approved customer requirements.",
      "owner": "Rajeev (BA + SA)",
      "date": "2026-12-27",
      "status": "Accepted",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-003",
      "statement": "Use Buyer access as the next DeliveryGuide capability slice for the reusable reference asset.",
      "owner": "Rajeev (BA + SA)",
      "date": "2026-12-27",
      "status": "Superseded by DEC-004",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-004",
      "statement": "Complete the reusable DeliveryGuide capability catalogue across all buying-journey stages using official Salesforce documentation.",
      "owner": "Rajeev (BA + SA)",
      "date": "2026-12-27",
      "status": "Accepted",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-005",
      "statement": "Use Buyer access as the second story slice for the fictional ABC Med worked example; stories are illustrative and unverified.",
      "owner": "Rajeev (BA + SA)",
      "date": "2026-12-27",
      "status": "Superseded by DEC-006",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-006",
      "statement": "Draft fictional ABC Med example stories for all remaining buying-journey stages; stories are illustrative and unverified.",
      "owner": "Rajeev (BA + SA)",
      "date": "2026-12-27",
      "status": "Accepted",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-007",
      "statement": "Bound the buying-journey coverage: B2C Concierge bots and external finance reconciliation are out of scope; standard guest checkout is in scope; guest Order Lookup is out of scope (owner, 2026-12-28); the Order Management journey scenarios are a coverage checklist mapped to stories, gaps or out-of-scope rather than one story each.",
      "owner": "Rajeev (BA + SA)",
      "date": "2026-12-27",
      "status": "Accepted",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-008",
      "statement": "Is a B2B Commerce-enabled Salesforce org with buyer context and API access available for ABC Med verification?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-009",
      "statement": "Which hospital and clinic accounts order online, in which regions, and which workflows are in scope?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-010",
      "statement": "How are buyer organizations and users provisioned, and who can purchase, approve or delegate access?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-011",
      "statement": "Which systems and effective contract rules own catalogs, prices, pack sizes, eligibility and customer-specific terms?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-012",
      "statement": "Which systems are authoritative for orders, inventory, shipping, invoicing and cancellation, and which APIs are accessible?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-013",
      "statement": "For which products and markets are compatibility, UDI or lot/serial, recall or field-action and documentation workflows relevant?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-014",
      "statement": "When are buyer approvals, purchase orders, credit checks, payment authorization and RFQs required?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-015",
      "statement": "May the proof of concept inspect a real authorized buyer journey and use a B2B Commerce-enabled Salesforce org?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-016",
      "statement": "Which incoming product complaints need capture or forwarding from B2B commerce, and which quality systems perform intake, investigation and field action?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-017",
      "statement": "Which event systems and owners can produce reliable timestamps, source identifiers, channel tags and buyer-scoped joins for all KPIs, and which values are measurable in the proof of concept versus production only?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-018",
      "statement": "Which order channels qualify for portal self-service versus EDI-only, and who approves each KPI population, baseline, target, freshness threshold and reporting owner?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-019",
      "statement": "Which authoritative product, ERP, WMS and QMS records determine SKU and market authorization, labeling, lot or serial, expiry, quarantine or recall and quality-release status before publication, allocation and shipment?",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-020",
      "statement": "What the buyer sees after an agent creates a case",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    },
    {
      "id": "DEC-021",
      "statement": "Who owns the reorder prediction threshold and what counts as past due",
      "owner": "Owner (TBC)",
      "date": "2026-12-28",
      "status": "Open",
      "authority": "Owner decision"
    }
  ],
  "sources": [
    {
      "id": "SRC-001",
      "title": "Purchase Quantity Rules for a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_products_qr_intro.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-26",
      "supports": "Quantity rule minimum, maximum and increment; assignment to simple products or variations.",
      "limits": "Documentation only; target org setup and tests are not verified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "catalog",
        "quantity-rules",
        "cart",
        "validation"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-002",
      "title": "B2B Commerce Developer Guide",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-dev-guide.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-26",
      "supports": "B2B Commerce development context and storefront extension boundaries.",
      "limits": "Documentation only; not proof of org implementation.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "verification"
      ],
      "topics": [
        "storefront",
        "development",
        "extensibility"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-003",
      "title": "Standard B2B Checkout",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-how-standard-works.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-26",
      "supports": "Standard cart and checkout flow, calculators, delivery, payment authorization and order placement.",
      "limits": "Documented API sequence; configured org behavior and payment methods remain unverified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "checkout",
        "cart",
        "calculators",
        "delivery",
        "payment"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-004",
      "title": "LWR Store Components",
      "url": "https://help.salesforce.com/s/articleView?id=sf.comm_components.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-26",
      "supports": "Standard LWR storefront components including product, cart and quantity-related components.",
      "limits": "Documentation only; exact org component setup unverified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "lwr-storefront",
        "components",
        "product",
        "cart",
        "quantity"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-005",
      "title": "Checkout Flow Setup",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-setup-checkout-flow.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-26",
      "supports": "Checkout flow orchestration and calculator extension points.",
      "limits": "Candidate setup guidance; store configuration and order remain unverified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "checkout",
        "flow-orchestration",
        "calculators"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-006",
      "title": "Salesforce B2B Commerce Overview",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_intro.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "B2B Commerce platform overview, store templates, Experience Builder, checkout/payment setup and store settings.",
      "limits": "Documentation only; edition, licensing and org configuration must be verified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "industry-context"
      ],
      "topics": [
        "b2b-commerce",
        "storefront",
        "overview"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-007",
      "title": "Get Started with Salesforce Commerce",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_get_started.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Starting points for store setup, buyer experiences and commerce capabilities.",
      "limits": "Documentation only; not org-specific implementation evidence.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "industry-context"
      ],
      "topics": [
        "b2b-commerce",
        "store-setup"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-008",
      "title": "Commerce Resources",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_resources.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Index of Salesforce Commerce learning, setup and extension resources.",
      "limits": "Index/entry point; review linked pages for authoritative detail.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog"
      ],
      "topics": [
        "documentation-index"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-009",
      "title": "B2B Commerce Developer Guide Overview",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/overview",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Developer overview of Commerce storefront templates, APIs and extension points.",
      "limits": "Documentation only; check current release and org setup.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "storefront",
        "apis",
        "extensibility"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-010",
      "title": "Salesforce B2B Commerce Data Model",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-dev-data-model.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "BuyerAccount, BuyerGroup, ProductCatalog, entitlements, price books and commerce relationships.",
      "limits": "Documentation only; object and license applicability requires target-org verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model",
        "solution-design"
      ],
      "topics": [
        "buyer",
        "entitlements",
        "price-books",
        "catalog"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-011",
      "title": "Salesforce Pricing Data Model",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-pricing.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Contract and buyer-group price representation and price-book relationships.",
      "limits": "Actual pricing ownership and effective contract rules remain unverified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model",
        "solution-design"
      ],
      "topics": [
        "pricing",
        "price-books",
        "buyer-groups"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-012",
      "title": "Salesforce Product and Category APIs",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-product-category-apis.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Buyer-entitled product retrieval, catalog management, categories and search.",
      "limits": "Version, entitlement and storefront implementation must be verified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "catalog",
        "products",
        "categories",
        "search"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-013",
      "title": "Salesforce Cart and Checkout APIs",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-cart-checkout.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Cart, checkout initiation, payment and place-order workflow; asynchronous and concurrency states.",
      "limits": "Feature availability and custom orchestration depend on org and release.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "cart",
        "checkout",
        "payment",
        "order-placement",
        "async"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-014",
      "title": "B2B and D2C Commerce Cart Data Model",
      "url": "https://developer.salesforce.com/docs/platform/data-models/guide/b2b-commerce-d2c-commerce-cart.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Cart, cart items, delivery groups and checkout session data model.",
      "limits": "Documentation only; configured store behavior and object use must be verified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "data-model",
        "solution-design"
      ],
      "topics": [
        "cart",
        "cart-items",
        "checkout-session",
        "delivery-groups"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-015",
      "title": "B2B and D2C Commerce Inventory Data Model",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-inventory.html",
      "versionOrState": "Current",
      "lastChecked": "2026-11-01",
      "supports": "Inventory availability and product stock modeling context.",
      "limits": "Does not prove live stock, allocation or fulfillment behavior.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model"
      ],
      "topics": [
        "inventory",
        "availability",
        "catalog"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-016",
      "title": "Salesforce B2B Commerce Headless API Resources",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-storefront-apis-parent.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Buyer-specific catalog, cart, checkout and headless API integration options.",
      "limits": "Documentation only; API version and supported operations must be verified in the org.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "headless",
        "apis",
        "catalog",
        "cart",
        "checkout"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-017",
      "title": "Commerce Search Settings API",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-search-settings-apis.html",
      "versionOrState": "Current",
      "lastChecked": "2026-11-01",
      "supports": "Search configuration, facets, sorting and search settings APIs.",
      "limits": "Indexing, storefront component behavior and org licensing require verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "search",
        "facets",
        "sorting"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-018",
      "title": "Commerce Wishlist APIs",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-wishlists-apis.html",
      "versionOrState": "Current",
      "lastChecked": "2026-11-01",
      "supports": "Wishlist creation and management APIs for buyers.",
      "limits": "Guest versus authenticated wishlist behavior and org enablement are unverified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "wishlist",
        "buyer"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-019",
      "title": "Commerce Payment Component Options",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-payment-component-options.html",
      "versionOrState": "Current",
      "lastChecked": "2026-11-01",
      "supports": "Standard and custom payment component options for checkout.",
      "limits": "Configured payment methods and gateway scope require verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "checkout",
        "payments",
        "components"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-020",
      "title": "Checkout Implementation Overview",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-implement-overview.html",
      "versionOrState": "Current",
      "lastChecked": "2026-11-01",
      "supports": "Checkout implementation concepts and extension points.",
      "limits": "Documentation only; not proof of configured checkout flow.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "checkout",
        "implementation"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-021",
      "title": "Checkout Calculators",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-calculators.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Checkout calculator behavior and extension points for price, tax, shipping and totals.",
      "limits": "Calculator sequence and store customization must be verified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "verification"
      ],
      "topics": [
        "checkout",
        "calculators",
        "pricing",
        "tax",
        "shipping"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-022",
      "title": "Checkout Processing Status",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-poll-status.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Polling and asynchronous checkout calculator or submission status.",
      "limits": "Documented behavior does not prove configured async handling.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "checkout",
        "async-status",
        "polling"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-023",
      "title": "Payment Processing",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-process-payment.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Checkout payment processing and pending payment outcomes.",
      "limits": "Payment provider behavior and org configuration remain unverified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "checkout",
        "payments",
        "authorization"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-024",
      "title": "Place Order API",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-place-order.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Place-order API behavior and checkout completion context.",
      "limits": "Documented API behavior only; live order creation not verified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "verification"
      ],
      "topics": [
        "checkout",
        "order-placement",
        "api"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-025",
      "title": "Guest Checkout for Headless Stores",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-set-up-guest-checkout-headless.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Documented guest checkout path for headless storefronts.",
      "limits": "Guest checkout is a business and configuration decision; verify enablement.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "story-authoring"
      ],
      "topics": [
        "checkout",
        "guest",
        "headless"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-026",
      "title": "B2B Commerce Entitlement Policies",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_entitlement_policies_intro.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Buyer-group-to-product and price entitlement policies and qualified product visibility.",
      "limits": "Actual entitlement policy and effective account context must be verified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "entitlements",
        "buyer-groups",
        "catalog",
        "pricing"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-027",
      "title": "Buyer Groups, Entitlement Policies and Price Books",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_buyergroup_entitlements_pricebooks.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Buyer groups, entitlement policies and price books that tailor product visibility and pricing.",
      "limits": "Do not assume buyer-group rules alone determine the effective price or catalog.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model",
        "solution-design"
      ],
      "topics": [
        "buyer-groups",
        "entitlements",
        "price-books",
        "pricing"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-028",
      "title": "Market Setup Considerations",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_market_considerations.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "How market setup can change applicable catalogs, pricing and buyer experience.",
      "limits": "Market configuration is org-specific and must be verified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "markets",
        "catalog",
        "pricing",
        "localization"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-029",
      "title": "Guided Promotion Creation",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_template.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Promotion creation workflow, eligibility and target setup.",
      "limits": "Promotion use and impact require store configuration and testing.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "solution-design"
      ],
      "topics": [
        "promotions",
        "discounts",
        "eligibility"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-030",
      "title": "B2B Commerce Self-Registration",
      "url": "https://help.salesforce.com/s/articleView?id=sf.comm_self_registration.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-11-01",
      "supports": "Self-registration capability and configuration concepts for buyer users.",
      "limits": "Registration route and identity policies must be verified for the target store.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "solution-design"
      ],
      "topics": [
        "registration",
        "buyer-access",
        "identity"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-031",
      "title": "Guest Browsing Configuration",
      "url": "https://help.salesforce.com/s/articleView?id=comm_config_guest_browsing.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-11-01",
      "supports": "Guest browsing configuration and public storefront access.",
      "limits": "Excluded duplicate of SRC-084; guest visibility is a business and configuration choice and is not automatically enabled.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "story-authoring"
      ],
      "topics": [
        "guest-access",
        "storefront",
        "configuration"
      ],
      "authorityTier": "primary-official",
      "status": "excluded"
    },
    {
      "id": "SRC-032",
      "title": "Permission Sets for Buyers, Buyer Managers, and Account Switchers for B2B Stores",
      "url": "https://help.salesforce.com/s/articleView?id=sf.commerce_buyer_and_buyer_mgr_perm_sets.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-28",
      "supports": "Standard buyer, buyer manager and account switcher permission sets; Buyer Manager includes management of carts and orders of all buyers linked as effective accounts to the buyer manager's account; Account Switcher supports switching between accounts.",
      "limits": "Effective permissions and license compatibility require org audit.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "verification"
      ],
      "topics": [
        "permissions",
        "buyer",
        "buyer-manager",
        "account-switcher",
        "security"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-033",
      "title": "Product Workspace in B2B Commerce",
      "url": "https://help.salesforce.com/s/articleView?id=b2b_comm_lex_product_workspace.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-11-01",
      "supports": "Product workspace setup and product-management context.",
      "limits": "Actual merchandising configuration and release behavior require verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "story-authoring"
      ],
      "topics": [
        "product-management",
        "merchandising"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-034",
      "title": "Salesforce Order Management Developer Guide",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-developer-guide-intro.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Order summary, fulfillment, changes, payment, return and service integration concepts.",
      "limits": "Order Management installation and licensing are not verified; external systems may be authoritative.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "data-model",
        "solution-design"
      ],
      "topics": [
        "order-management",
        "fulfillment",
        "returns",
        "payments"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-035",
      "title": "Salesforce Order Management Flows Catalog",
      "url": "https://help.salesforce.com/s/articleView?id=sf.om_flows.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Order Management flow templates, license groupings and documented roles.",
      "limits": "Template availability does not prove installation, activation or buyer access.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "order-management",
        "flows",
        "returns",
        "cancellations",
        "exchanges"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-036",
      "title": "Salesforce Order Management Objects",
      "url": "https://help.salesforce.com/s/articleView?id=sf.om_objects_used_by_order_management.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Objects used by Order Management and lifecycle context.",
      "limits": "Documentation only; not a verified relationship schema for the target org.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "data-model"
      ],
      "topics": [
        "order-management",
        "objects",
        "order-summary",
        "fulfillment"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-037",
      "title": "Cancel Item Flow",
      "url": "https://help.salesforce.com/s/articleView?id=sf.om_cancel_order_items.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Cancel order item flow and eligibility context.",
      "limits": "Confirm policy, fees, refunds and permissions in the target org.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "order-management",
        "cancellation",
        "refunds"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-038",
      "title": "Salesforce Order Management Invoices and Credit Memos",
      "url": "https://trailhead.salesforce.com/content/learn/modules/om-salesforce-order-management/om-streamline-order-fulfillment-payment",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Order payment summaries, invoices, credit memos and finance reconciliation context.",
      "limits": "Training overview only; financial truth and reconciliation require org evidence.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "industry-context"
      ],
      "topics": [
        "order-management",
        "invoices",
        "credit-memos",
        "finance"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-039",
      "title": "Salesforce Partner Onboarding",
      "url": "https://trailhead.salesforce.com/content/learn/modules/partner-relationship-management/automate-onboarding",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Partner intake, questionnaires, internal reviews, training and provisioning patterns.",
      "limits": "Sales PRM capabilities are conditional and not proof of installed workflows.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "industry-context"
      ],
      "topics": [
        "partner-onboarding",
        "registration",
        "approval"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-040",
      "title": "B2B Commerce Storefront Experience: Product Details",
      "url": "https://trailhead.salesforce.com/content/learn/modules/salesforce-b2b-commerce-storefront-experience/add-product-details",
      "versionOrState": "Unavailable; returned HTTP 404 on 2026-12-27",
      "lastChecked": "2026-10-23",
      "supports": "Storefront product detail configuration concepts and buyer presentation.",
      "limits": "Dead Trailhead URL confirmed by HTTP 404 and real-browser check; excluded from active source register.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "story-authoring"
      ],
      "topics": [
        "storefront",
        "product-details",
        "pdp"
      ],
      "authorityTier": "primary-official",
      "status": "excluded"
    },
    {
      "id": "SRC-041",
      "title": "Salesforce B2B Buying Experience and Commerce Features",
      "url": "https://trailhead.salesforce.com/content/learn/modules/b2b2c-commerce-basics/b2b2c-store",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Buyer, catalog, cart, quote, saved cart, order template and shipment UX patterns.",
      "limits": "Features are release-dependent; verify current org capability.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "industry-context",
        "story-authoring"
      ],
      "topics": [
        "buyer-journey",
        "catalog",
        "cart",
        "quotes",
        "saved-carts"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-042",
      "title": "Salesforce Agentforce Custom Action Developer Guide",
      "url": "https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-actions.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Agentforce custom action extensibility through Apex REST, invocable and named-query actions.",
      "limits": "Action availability and security boundaries require org verification.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "agentforce",
        "custom-actions",
        "integration"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-043",
      "title": "Agentforce Standard Action Reference",
      "url": "https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Standard Agentforce action catalog and documented behavior.",
      "limits": "Presence in documentation does not prove enablement in the target org.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "agentforce",
        "actions",
        "assist"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-044",
      "title": "Agent Guided Shopping Implementation",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_agent_guided_shopping_implement.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Guided shopping implementation concepts for commerce storefronts.",
      "limits": "Agent capabilities and licensing require target-org verification.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "agentforce",
        "guided-shopping",
        "storefront"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-045",
      "title": "Salesforce Data 360 Development Overview",
      "url": "https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-dev-overview.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Data ingestion, source-to-object mapping, calculated insights and governed analytics.",
      "limits": "Data Cloud/Data 360 availability and KPI evidence remain unverified.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "industry-context"
      ],
      "topics": [
        "data360",
        "analytics",
        "kpi",
        "data-ingestion"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-046",
      "title": "Headless 360 MCP Server",
      "url": "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Salesforce Headless 360 MCP server documentation and capabilities.",
      "limits": "Documentation only; org authorization and tool discovery must be verified.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "verification"
      ],
      "topics": [
        "mcp",
        "headless-360",
        "org-access"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-047",
      "title": "Salesforce B2B Commerce Partner Pocket Guide",
      "url": "https://cloud.mail.salesforce.com/b2bcommercepocketguide",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Partner enablement directory for B2B cart, contract pricing, assisted selling and guided shopping.",
      "limits": "Partner-linked assets may require authentication; not proof of org enablement.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "industry-context"
      ],
      "topics": [
        "b2b-commerce",
        "partner-enablement",
        "reference"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-048",
      "title": "PurchaseQuantityRule Standard Object Reference",
      "url": "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-purchasequantityrule.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "PurchaseQuantityRule object fields and B2B Commerce license context.",
      "limits": "Object reference only; not proof the object is configured or used.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model"
      ],
      "topics": [
        "quantity-rules",
        "objects",
        "catalog"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-049",
      "title": "Trailhead Apps — Commerce B2B Headless",
      "url": "https://github.com/trailheadapps/commerce-b2b-headless",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Reference sample for a headless B2B Commerce storefront implementation.",
      "limits": "Sample code only; not a target-org implementation or approved architecture.",
      "category": "Salesforce GitHub",
      "useFor": [
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "headless",
        "storefront",
        "sample"
      ],
      "authorityTier": "official-github",
      "status": "active"
    },
    {
      "id": "SRC-050",
      "title": "Salesforce SF Skills — Commerce React Storefront",
      "url": "https://github.com/forcedotcom/sf-skills/tree/main/skills/commerce-react-storefront-create",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Reference implementation skill for authenticated React Commerce storefront and buyer groups.",
      "limits": "Requires a licensed configured org; not evidence of client process or acceptance.",
      "category": "Salesforce GitHub",
      "useFor": [
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "storefront",
        "agent-skills",
        "reference"
      ],
      "authorityTier": "official-github",
      "status": "active"
    },
    {
      "id": "SRC-051",
      "title": "Salesforce Agents Repository",
      "url": "https://github.com/forcedotcom/agents",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Official Salesforce agents examples and reference assets.",
      "limits": "Samples are not deployed solutions or product commitments.",
      "category": "Salesforce GitHub",
      "useFor": [
        "solution-design",
        "capability-catalog"
      ],
      "topics": [
        "agentforce",
        "agents",
        "reference"
      ],
      "authorityTier": "official-github",
      "status": "active"
    },
    {
      "id": "SRC-052",
      "title": "Cucumber Gherkin Repository",
      "url": "https://github.com/cucumber/gherkin",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Gherkin grammar, parser references and testable scenario language.",
      "limits": "Tooling reference only; not proof of test automation.",
      "category": "Industry standard",
      "useFor": [
        "acceptance-criteria",
        "verification"
      ],
      "topics": [
        "gherkin",
        "testing",
        "scenarios"
      ],
      "authorityTier": "standards",
      "status": "active"
    },
    {
      "id": "SRC-053",
      "title": "bpmn-js Repository",
      "url": "https://github.com/bpmn-io/bpmn-js",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "BPMN 2.0 rendering and modeling toolkit.",
      "limits": "Tooling reference only; process content still requires domain approval.",
      "category": "Industry standard",
      "useFor": [
        "process-modeling",
        "solution-design"
      ],
      "topics": [
        "bpmn",
        "process-modeling",
        "diagrams"
      ],
      "authorityTier": "standards",
      "status": "active"
    },
    {
      "id": "SRC-054",
      "title": "OWASP Application Security Verification Standard",
      "url": "https://github.com/OWASP/ASVS",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Application security verification requirements and control categories.",
      "limits": "Security reference only; not implementation certification.",
      "category": "Industry standard",
      "useFor": [
        "industry-context",
        "verification"
      ],
      "topics": [
        "security",
        "access-control",
        "verification"
      ],
      "authorityTier": "standards",
      "status": "active"
    },
    {
      "id": "SRC-055",
      "title": "Cucumber Gherkin Reference",
      "url": "https://cucumber.io/docs/gherkin/reference/",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Given/When/Then examples and observable outcomes for testable user stories.",
      "limits": "Specification technique; no deployed automation or verification claimed.",
      "category": "Industry standard",
      "useFor": [
        "acceptance-criteria",
        "story-authoring",
        "verification"
      ],
      "topics": [
        "gherkin",
        "given-when-then",
        "testing"
      ],
      "authorityTier": "standards",
      "status": "active"
    },
    {
      "id": "SRC-056",
      "title": "OWASP Authorization Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Least privilege, denial by default, verify access every request and security test cases.",
      "limits": "General guidance; access checks require runtime testing.",
      "category": "Industry standard",
      "useFor": [
        "industry-context",
        "verification"
      ],
      "topics": [
        "security",
        "authorization",
        "least-privilege"
      ],
      "authorityTier": "standards",
      "status": "active"
    },
    {
      "id": "SRC-057",
      "title": "OWASP Access Control Guidance",
      "url": "https://devguide.owasp.org/en/04-design/02-web-app-checklist/07-access-controls/",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Deny-by-default, least privilege, server-side authorization and logging.",
      "limits": "Control implementation and business approval remain unverified.",
      "category": "Industry standard",
      "useFor": [
        "industry-context",
        "verification"
      ],
      "topics": [
        "security",
        "access-control",
        "logging"
      ],
      "authorityTier": "standards",
      "status": "active"
    },
    {
      "id": "SRC-058",
      "title": "FDA Unique Device Identification (UDI) Basics",
      "url": "https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/udi-basics",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "UDI concepts for applicable product, fulfillment and traceability checks.",
      "limits": "Not every product, transaction or geography has identical requirements.",
      "category": "Regulatory",
      "useFor": [
        "industry-context",
        "requirements"
      ],
      "topics": [
        "regulatory",
        "udi",
        "traceability"
      ],
      "authorityTier": "regulatory",
      "status": "active"
    },
    {
      "id": "SRC-059",
      "title": "FDA Medical Device Reporting and Complaint Handling",
      "url": "https://www.fda.gov/medical-devices/postmarket-requirements-devices/mandatory-reporting-requirements-manufacturers-importers-and-device-user-facilities",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Complaint identification, evaluation and product-safety escalation boundaries.",
      "limits": "Applicability requires specialist assessment; not all distributors have identical duties.",
      "category": "Regulatory",
      "useFor": [
        "industry-context",
        "requirements"
      ],
      "topics": [
        "regulatory",
        "complaints",
        "postmarket"
      ],
      "authorityTier": "regulatory",
      "status": "active"
    },
    {
      "id": "SRC-060",
      "title": "IIBA Business Analysis Core Concept Model",
      "url": "https://www.iiba.org/knowledgehub/business-analysis-core-concept-model/",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Structure business analysis around stakeholder needs, context, change, solution and measurable value.",
      "limits": "Generic practice guidance; not approved scope.",
      "category": "BA/process practice",
      "useFor": [
        "requirements",
        "industry-context"
      ],
      "topics": [
        "business-analysis",
        "stakeholders",
        "value"
      ],
      "authorityTier": "standards",
      "status": "active"
    },
    {
      "id": "SRC-061",
      "title": "Scrum.org Product Owner Accountabilities",
      "url": "https://www.scrum.org/resources/what-product-owner",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Value-based prioritization, transparent Product Backlog and communicated Product Goal.",
      "limits": "Not proof that a Scrum PO role exists in a target organization.",
      "category": "BA/process practice",
      "useFor": [
        "requirements",
        "industry-context"
      ],
      "topics": [
        "product-owner",
        "backlog",
        "prioritization"
      ],
      "authorityTier": "standards",
      "status": "active"
    },
    {
      "id": "SRC-062",
      "title": "APQC Order-to-Cash Process",
      "url": "https://www.apqc.org/What-Is-Order-to-Cash",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Connects orders, credit, fulfillment, invoices, disputes, payments and value metrics.",
      "limits": "Generic process model; not evidence of a target organization systems or policies.",
      "category": "BA/process practice",
      "useFor": [
        "industry-context",
        "requirements"
      ],
      "topics": [
        "order-to-cash",
        "process-benchmark"
      ],
      "authorityTier": "standards",
      "status": "active"
    },
    {
      "id": "SRC-063",
      "title": "ASCM SCOR Digital Standard",
      "url": "https://www.ascm.org/corporate-solutions/standards-tools/scor-ds/",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Plan, Order, Source, Fulfill and Return process boundaries and improvement language.",
      "limits": "Generic supply-chain reference; not product-specific logistics evidence.",
      "category": "BA/process practice",
      "useFor": [
        "industry-context",
        "requirements"
      ],
      "topics": [
        "supply-chain",
        "process-modeling"
      ],
      "authorityTier": "standards",
      "status": "active"
    },
    {
      "id": "SRC-064",
      "title": "OMG BPMN 2.0.2 Specification",
      "url": "https://www.omg.org/spec/BPMN/2.0.2/",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "Process modeling concepts: activities, decisions, handoffs and exceptions.",
      "limits": "Does not prescribe any organization processes.",
      "category": "BA/process practice",
      "useFor": [
        "process-modeling",
        "solution-design"
      ],
      "topics": [
        "bpmn",
        "process-modeling"
      ],
      "authorityTier": "standards",
      "status": "active"
    },
    {
      "id": "SRC-065",
      "title": "Baymard B2B Ecommerce UX Research",
      "url": "https://baymard.com/industries/b2b-ecommerce-ux",
      "versionOrState": "Current",
      "lastChecked": "2026-10-23",
      "supports": "B2B product discovery, evaluation, ordering and account UX topics.",
      "limits": "Independent best practices; not customer interviews or approved requirements.",
      "category": "Independent research",
      "useFor": [
        "industry-context",
        "story-authoring",
        "requirements"
      ],
      "topics": [
        "b2b-ux",
        "product-discovery",
        "ordering"
      ],
      "authorityTier": "independent-research",
      "status": "active"
    },
    {
      "id": "SRC-066",
      "title": "B2B Commerce on Lightning Quickstart (Salesforce official GitHub)",
      "url": "https://github.com/forcedotcom/b2b-commerce-on-lightning-quickstart",
      "versionOrState": "Archived sample; last push 2026-09-18",
      "lastChecked": "2026-12-27",
      "supports": "Official reference implementations for B2B checkout flows, pricing/tax/delivery/inventory samples, cart-to-order draft, order-summary notifications, buyer/guest user profiles, sharing setup and checkout diagnostics.",
      "limits": "Archived sample repository; not production-ready, current-release verified or target-org implementation evidence. Sharing and user-permission setup changes require review.",
      "category": "Salesforce GitHub",
      "useFor": [
        "solution-design",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "checkout",
        "flows",
        "integrations",
        "notifications",
        "buyer-access"
      ],
      "authorityTier": "official-github",
      "status": "active"
    },
    {
      "id": "SRC-067",
      "title": "Salesforce Skills and Plugins Library (sf-skills)",
      "url": "https://github.com/forcedotcom/sf-skills",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Official and community agent skills, plugins and sample apps for Salesforce development (Agentforce, Flow, Apex, SOQL, LWC, UI bundles).",
      "limits": "Community-contributed skills are mixed with official ones; verify individual skill provenance and applicability before use.",
      "category": "Salesforce GitHub",
      "useFor": [
        "solution-design",
        "capability-catalog"
      ],
      "topics": [
        "agent-skills",
        "salesforce-development",
        "agentforce"
      ],
      "authorityTier": "official-github",
      "status": "active"
    },
    {
      "id": "SRC-068",
      "title": "Commerce on Lightning Components",
      "url": "https://github.com/forcedotcom/commerce-on-lightning-components",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Reference source code for Commerce on Lightning out-of-the-box storefront LWC components in an SFDX project.",
      "limits": "Reference/educational sample; org licenses, release compatibility and deployment changes require review.",
      "category": "Salesforce GitHub",
      "useFor": [
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "lwr-components",
        "storefront",
        "customization"
      ],
      "authorityTier": "official-github",
      "status": "active"
    },
    {
      "id": "SRC-069",
      "title": "Commerce on Lightning CLI Setup Plugin",
      "url": "https://github.com/forcedotcom/commerce-on-lightning",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Salesforce CLI plugin that automates B2B or B2C store and sample-data setup for test environments.",
      "limits": "Automation/setup aid only; requires Salesforce CLI and org authorization; not proof of client configuration.",
      "category": "Salesforce GitHub",
      "useFor": [
        "solution-design",
        "verification"
      ],
      "topics": [
        "store-setup",
        "cli",
        "test-environment"
      ],
      "authorityTier": "official-github",
      "status": "active"
    },
    {
      "id": "SRC-070",
      "title": "B2B Commerce Open Source Components",
      "url": "https://github.com/forcedotcom/b2b-commerce-open-source-components",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Source code for selected B2B Commerce storefront components (cart, coupon, quick order, labels and related elements) for extension/customization.",
      "limits": "Selected components only; verify current component support and org prerequisites before deployment.",
      "category": "Salesforce GitHub",
      "useFor": [
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "cart",
        "quick-order",
        "coupons",
        "storefront-components"
      ],
      "authorityTier": "official-github",
      "status": "active"
    },
    {
      "id": "SRC-071",
      "title": "Commerce Extensibility Framework Samples",
      "url": "https://github.com/forcedotcom/commerce-extensibility",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Reference Apex samples for pricing, promotion, shipping, tax, checkout order creation, split shipment and buyer group extensibility services.",
      "limits": "Demonstration code using mock/Heroku services; not production-ready and not proof of configured integrations.",
      "category": "Salesforce GitHub",
      "useFor": [
        "solution-design",
        "capability-catalog"
      ],
      "topics": [
        "pricing",
        "promotions",
        "tax",
        "shipping",
        "order-create"
      ],
      "authorityTier": "official-github",
      "status": "active"
    },
    {
      "id": "SRC-072",
      "title": "Payments on Lightning Components",
      "url": "https://github.com/forcedotcom/payments-on-lightning-components",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Reference LWC recipes for building custom payments components in Lightning and Commerce contexts.",
      "limits": "Reference components only; release prerequisites, payment-provider support and security must be verified.",
      "category": "Salesforce GitHub",
      "useFor": [
        "solution-design"
      ],
      "topics": [
        "payments",
        "lwc",
        "components"
      ],
      "authorityTier": "official-github",
      "status": "active"
    },
    {
      "id": "SRC-073",
      "title": "Salesforce Hosted MCP Servers Repository",
      "url": "https://github.com/forcedotcom/mcp-hosted",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Salesforce hosted MCP servers documentation hub, configuration links and advanced architecture patterns for AI connections.",
      "limits": "Reference/documentation hub; hosted server availability, authentication and org enablement must be verified.",
      "category": "Salesforce GitHub",
      "useFor": [
        "solution-design",
        "verification"
      ],
      "topics": [
        "mcp",
        "hosted-mcp",
        "agent-integration"
      ],
      "authorityTier": "official-github",
      "status": "active"
    },
    {
      "id": "SRC-074",
      "title": "Commerce Object Model Guide (DataModel)",
      "url": "https://aispanda.github.io/B2B-Commerce/DataModel/",
      "versionOrState": "Captured guide; snapshot 2026-11-13",
      "lastChecked": "2026-12-27",
      "supports": "Interactive journey-to-object guide for 186 captured Salesforce Commerce objects, meanings, examples, stage placements and relationships.",
      "limits": "Project reference derived from a captured journey-inventory snapshot; experimental and not proof of current org state or complete Salesforce schema.",
      "category": "Project reference",
      "useFor": [
        "data-model",
        "solution-design"
      ],
      "topics": [
        "object-model",
        "journey-objects",
        "data-model",
        "relationships",
        "objects"
      ],
      "authorityTier": "project-reference",
      "status": "active"
    },
    {
      "id": "SRC-075",
      "title": "Add a B2B Store to an Existing Experience Cloud Site",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_create_store_on_site.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Lists standard Commerce pages and object pages used to add a B2B store to an existing Experience Cloud site.",
      "limits": "Setup guidance only; page availability depends on template, licenses and Experience Builder configuration.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "storefront",
        "pages",
        "screens",
        "store-setup"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-076",
      "title": "Use Experience Builder to Design a Commerce Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_experience_builder.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Maps Experience Builder page design topics for B2B stores including My Account, Cart, Search, Product list, Checkout, Address and Order pages.",
      "limits": "Design guidance only; actual page layout and routes depend on the store template and configuration.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "experience-builder",
        "pages",
        "screens",
        "storefront"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-077",
      "title": "Advanced Cart Management",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_customize_multicart.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents advanced cart management with multiple saved carts, cart list and detail components, sharing and import/export.",
      "limits": "Feature requires enablement; some cart configurations and locales are unsupported.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "solution-design",
        "capability-catalog",
        "story-authoring"
      ],
      "topics": [
        "cart",
        "saved-carts",
        "cart-list",
        "cart-detail",
        "sharing"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-078",
      "title": "Design the Cart Page in a B2B Commerce Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_cart_customize.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Describes the B2B Cart page and Experience Builder customization of lines, totals, coupons and checkout actions.",
      "limits": "Design guidance only; component behavior depends on store configuration.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "story-authoring",
        "solution-design",
        "capability-catalog"
      ],
      "topics": [
        "cart",
        "storefront",
        "components"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-079",
      "title": "Website Design for the Checkout Page in a B2B Commerce Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_customize.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Describes the B2B Checkout page and Experience Builder customization for shipping, payment and order review.",
      "limits": "Design guidance only; payment, shipping and tax services require store configuration.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "story-authoring",
        "solution-design",
        "capability-catalog"
      ],
      "topics": [
        "checkout",
        "storefront",
        "components"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-080",
      "title": "Set Up Quotes in B2B Stores",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_setup_request_for_quote.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents Request for Quote setup and the Cart, Quote List, Quote Confirmation, Quote Details, Quote Summary Details, Product and Subscriptions pages.",
      "limits": "Setup guidance only; quote availability depends on Salesforce Quotes and Revenue Cloud configuration.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "quotes",
        "storefront",
        "pages",
        "subscriptions"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-081",
      "title": "Order Templates in a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_b2b_ordertemplates.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents order templates saved from products or carts and the Order Template list and Order Template Detail pages.",
      "limits": "Feature behavior depends on Winter 27 or later store setup and page configuration.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "order-templates",
        "storefront",
        "pages",
        "repeat-orders"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-082",
      "title": "Customize the Split Shipping Page in a B2B Commerce Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.customize_split_shipping_for_commerce_stores.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents the Split Shipment page and its Split Shipment Layout components for multi-address checkout.",
      "limits": "Requires split shipping enablement and is not supported for digital or subscription products.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "solution-design",
        "story-authoring",
        "capability-catalog"
      ],
      "topics": [
        "split-shipping",
        "checkout",
        "storefront"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-083",
      "title": "Page Properties and Types in Experience Builder",
      "url": "https://help.salesforce.com/s/articleView?language=en_US&id=experience.community_builder_page_prop.htm&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Describes Experience Builder standard, object, content and login page types and page properties.",
      "limits": "Generic Experience Builder reference; B2B Commerce pages also depend on the store template.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "experience-builder",
        "pages",
        "login",
        "storefront"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-084",
      "title": "Manage Guest Access to a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_config_guest_browsing.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents guest browsing, cart and checkout access, and guest order lookup context for B2B stores.",
      "limits": "Guest access is configuration-dependent; entitlements and field security must be verified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "solution-design"
      ],
      "topics": [
        "guest-access",
        "storefront",
        "order-lookup"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-085",
      "title": "Manage Access to a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_access.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Overview of buyer account creation, buyer group assignment, store access and external account access for B2B stores.",
      "limits": "Overview page only; detailed setup, licenses and permissions vary by store and org.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "buyer-access",
        "buyer-accounts",
        "buyer-groups"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-086",
      "title": "Configure a Business Account as a Buyer for a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_accounts.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Create a buyer account by enabling a business account and enabling contacts as customer users.",
      "limits": "Setup guidance only; user licenses, profiles and permission sets must be verified in the target org.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "buyer-accounts",
        "buyer-access",
        "user-provisioning"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-087",
      "title": "Add Accounts to a Buyer Group for a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_add_buyer_accounts_to_buyer_group.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Create account-based buyer groups and assign accounts as buyer group members.",
      "limits": "Unassigning an account added by another user requires Modify All Data on Buyer Group permission.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "buyer-groups",
        "buyer-access",
        "entitlements"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-088",
      "title": "Associate a Buyer Group with a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_groups.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Associate a buyer group with a store to apply its price books and entitlement policies.",
      "limits": "Store setup guidance only; a default buyer group is assigned when a store is created.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "buyer-groups",
        "store-access",
        "entitlements"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-089",
      "title": "Add Billing and Shipping Addresses for Buyer Accounts for a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_account_addresses.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Create default billing and shipping Contact Point Address records for buyer accounts.",
      "limits": "Supports up to 2,000 contact point address records; LWR stores accept ISO codes only for country and state or province.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "buyer-accounts",
        "addresses",
        "buyer-access"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-090",
      "title": "Grant Buyers Access to External Accounts for a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_buy_on_behalf.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Assign Buyer Manager access so a buyer can switch to external accounts and buy or manage users according to privileges.",
      "limits": "Requires Buyer Manager permission set with system permissions, Customer Community Plus or higher license, and limits of 200 external managed accounts per user; Account Switcher supports business accounts only.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "buyer-manager",
        "external-accounts",
        "account-switching",
        "buyer-access"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-091",
      "title": "Request for Quote",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_request_for_quote.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents Request for Quote flow from cart submission through seller review, buyer acceptance or renegotiation and quote purchase.",
      "limits": "Feature overview only; quote setup depends on Salesforce Quotes and Revenue Cloud configuration and permissions.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "quotes",
        "request-for-quote",
        "storefront"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-092",
      "title": "Manage Quotes in a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_manage_quotes.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Explains how sellers view and manage buyer quotes from the Quotes app.",
      "limits": "Seller workflow overview only; quote permissions and lifecycle statuses must be verified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "quotes",
        "quote-management",
        "seller"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-093",
      "title": "Set Up Tiered Pricing for a B2B Commerce Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_pas.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents tiered price adjustment schedules and quantity or configuration based discount tiers for B2B stores.",
      "limits": "Setup guidance only; pricing recipe and effective price behavior require store configuration verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "pricing",
        "tiered-pricing",
        "price-adjustment"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-094",
      "title": "Contract-Based Pricing for B2B Stores",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_contract_based_pricing.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Introduces contract-based pricing concepts and setup for B2B stores.",
      "limits": "Overview only; contract terms and effective pricing must be verified in the target org.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "pricing",
        "contract-pricing",
        "price-books"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-095",
      "title": "Set Up Salesforce Native Shipping for B2B Checkout",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_native_shipping.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents native shipping setup for B2B checkout including shipping profiles, zones and rates.",
      "limits": "Setup guidance only; shipping rates, carrier behavior and checkout availability require org verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "fulfillment",
        "shipping",
        "checkout"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-096",
      "title": "Add a Tax Calculation Service for Custom Checkout",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_tax.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents configuration of a tax calculation service for custom B2B checkout.",
      "limits": "Setup guidance only; tax engine behavior, jurisdiction rules and external service setup require verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "tax",
        "checkout",
        "calculators"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-097",
      "title": "Manage Shipping Zones and Rates for a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_manage_shipping.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents shipping zones, rates and carrier configuration for B2B stores.",
      "limits": "Setup guidance only; live rate behavior and carrier integration require org verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "fulfillment",
        "shipping",
        "rates"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-098",
      "title": "Manage Pending and Failed Orders in B2B Commerce",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_managependingandfailedorders.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Explains how to monitor and manage pending and failed B2B orders.",
      "limits": "Operational guidance only; actual retry and alerting behavior must be verified in the org.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "operations",
        "order-failures",
        "monitoring"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-099",
      "title": "Resolving Asynchronous Order Failures in B2B Stores",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_async_processing_overview.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Overviews asynchronous order processing failures and resolution paths for B2B stores.",
      "limits": "Troubleshooting overview only; failure causes and retry configuration require org verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "operations",
        "async",
        "order-failures"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-100",
      "title": "Subscription Management in B2B Stores",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_arcsubscriptions.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents subscription lifecycle and management concepts for B2B stores.",
      "limits": "Overview only; subscription availability depends on Salesforce Pricing and Revenue Cloud configuration.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "subscriptions",
        "order-management",
        "recurring-orders"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-101",
      "title": "Set Up Salesforce Payments for B2B Checkout",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.payments_add_merch_acct.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents Salesforce Payments merchant account setup for B2B checkout.",
      "limits": "Setup guidance only; payment methods, permissions and gateway availability require org verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "payments",
        "checkout",
        "salesforce-payments"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-102",
      "title": "Add a Third-Party Payments Service for B2B Checkout",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_payment_service_thirdparty.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents configuration of third-party payment services for B2B checkout.",
      "limits": "Setup guidance only; provider capabilities, credentials and payment flows require verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "payments",
        "checkout",
        "third-party"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-103",
      "title": "Product Bundles and Sets for B2B Stores",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_product_sets_intro.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Introduces product bundles and product sets and their storefront presentation for B2B stores.",
      "limits": "Overview only; bundle and set setup requires product configuration and target-org verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "catalog",
        "product-bundles",
        "product-sets"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-104",
      "title": "Configurable Products and Bundles for B2B Stores",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_product_configurator.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Introduces configurable products and bundles for B2B stores.",
      "limits": "Overview only; configurator setup and runtime behavior require target-org verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "catalog",
        "configurable-products",
        "product-bundles"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-105",
      "title": "Asset Object Reference",
      "url": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm",
      "versionOrState": "Captured in DataModel workbook; snapshot 2026-11-13",
      "lastChecked": "2026-12-27",
      "supports": "Official Salesforce Object Reference entry for the Asset object used for purchased items tracked in service.",
      "limits": "Object reference only; not proof of configured service, warranty or org enablement.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model",
        "solution-design"
      ],
      "topics": [
        "service",
        "warranty",
        "asset",
        "objects"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-106",
      "title": "Asset Warranty Object Reference",
      "url": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetwarranty.htm",
      "versionOrState": "Captured in DataModel workbook; snapshot 2026-11-13",
      "lastChecked": "2026-12-27",
      "supports": "Official Salesforce Object Reference entry for AssetWarranty records linking assets to warranty terms.",
      "limits": "Object reference only; not proof of configured warranty coverage or org enablement.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model",
        "solution-design"
      ],
      "topics": [
        "service",
        "warranty",
        "asset-warranty",
        "objects"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-107",
      "title": "Case Object Reference",
      "url": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm",
      "versionOrState": "Captured in DataModel workbook; snapshot 2026-11-13",
      "lastChecked": "2026-12-27",
      "supports": "Official Salesforce Object Reference entry for Case records used for customer issues and requests.",
      "limits": "Object reference only; not proof of case process, sharing or org enablement.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model",
        "solution-design"
      ],
      "topics": [
        "service",
        "case",
        "post-order",
        "objects"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-108",
      "title": "Entitlement Object Reference",
      "url": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitlement.htm",
      "versionOrState": "Captured in DataModel workbook; snapshot 2026-11-13",
      "lastChecked": "2026-12-27",
      "supports": "Official Salesforce Object Reference entry for service Entitlement records.",
      "limits": "Object reference only; not proof of entitlement rules, service setup or org enablement.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model",
        "solution-design"
      ],
      "topics": [
        "service",
        "entitlement",
        "support",
        "objects"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-109",
      "title": "Associated Objects List (Entitlement History and related objects)",
      "url": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html",
      "versionOrState": "Captured in DataModel workbook; snapshot 2026-11-13",
      "lastChecked": "2026-12-27",
      "supports": "Official Salesforce Object Reference list covering associated objects such as Entitlement History.",
      "limits": "Shared list page; not an object-specific field reference or proof of org enablement.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model",
        "solution-design"
      ],
      "topics": [
        "service",
        "entitlement-history",
        "objects"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-110",
      "title": "Product Warranty Term Object Reference",
      "url": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productwarrantyterm.htm",
      "versionOrState": "Captured in DataModel workbook; snapshot 2026-11-13",
      "lastChecked": "2026-12-27",
      "supports": "Official Salesforce Object Reference entry for ProductWarrantyTerm records linking products to warranty terms.",
      "limits": "Object reference only; not proof of configured product warranty rules or org enablement.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model",
        "solution-design"
      ],
      "topics": [
        "service",
        "warranty",
        "product-warranty",
        "objects"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-111",
      "title": "Warranty Term Object Reference",
      "url": "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_warrantyterm.htm",
      "versionOrState": "Captured in DataModel workbook; snapshot 2026-11-13",
      "lastChecked": "2026-12-27",
      "supports": "Official Salesforce Object Reference entry for WarrantyTerm records defining warranty coverage terms.",
      "limits": "Object reference only; not proof of configured warranty terms or org enablement.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "data-model",
        "solution-design"
      ],
      "topics": [
        "service",
        "warranty",
        "warranty-term",
        "objects"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-112",
      "title": "Set Up and Manage Entitlements and Milestones",
      "url": "https://help.salesforce.com/s/articleView?id=service.entitlements_parent_admin.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents entitlement management, service levels, milestones, entitlement processes and service contracts for customer support.",
      "limits": "Salesforce Service Cloud feature; entitlement setup, licenses and organization configuration require target-org verification.",
      "category": "Salesforce Service",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "service",
        "entitlements",
        "cases",
        "service-contracts"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-113",
      "title": "Workflow for Warranty Lifecycle Management",
      "url": "https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_workflow.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents Warranty Lifecycle Management: warranty rules, service standards, claims capture, adjudication and supplier recovery.",
      "limits": "Salesforce Manufacturing Cloud feature requiring separate licensing and enablement; not proof of B2B Commerce out-of-box warranty flow.",
      "category": "Salesforce Manufacturing",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "service",
        "warranty",
        "claims",
        "manufacturing"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-114",
      "title": "Create a Warranty Term",
      "url": "https://help.salesforce.com/s/articleView?id=ind.mfg_service_manage_product_warranties.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents Warranty Term fields for coverage, duration, labor, parts, expenses, exclusions and exchange or transferability options.",
      "limits": "Salesforce Manufacturing Cloud feature requiring permission set, licensing and target-org verification.",
      "category": "Salesforce Manufacturing",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "service",
        "warranty",
        "warranty-terms",
        "manufacturing"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-115",
      "title": "Manage the Asset Service Lifecycle in Manufacturing Cloud",
      "url": "https://help.salesforce.com/s/articleView?language=en_US&id=ind.mfg_asset_console_parent.htm&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents asset service console, warranties, entitlements, depot repair and exchanges in Manufacturing Cloud.",
      "limits": "Manufacturing Cloud asset-service scope; requires separate licensing, enablement and target-org verification.",
      "category": "Salesforce Manufacturing",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "service",
        "warranty",
        "assets",
        "entitlements",
        "depot-repair"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-116",
      "title": "Salesforce Commerce Tax APIs",
      "url": "https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-tax-apis.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents Commerce Tax APIs to calculate taxes for line items and retrieve product tax information, including outside cart and checkout pages.",
      "limits": "API reference only; tax provider behavior, locale rules and org setup require verification.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "verification"
      ],
      "topics": [
        "tax",
        "api",
        "checkout",
        "calculation"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-117",
      "title": "Return and Cancel Fee Processes",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_return_fee_process.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Documents simple returns, RMA fees, credit memos, fee invoices and refunds in Salesforce Order Management.",
      "limits": "Order Management flow dependent; fee invoice cannot exceed refund amount and org setup must be verified.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "returns",
        "rma",
        "credit-memos",
        "invoices",
        "refunds"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-118",
      "title": "Implement Salesforce Order Management: A Step-by-Step Guide",
      "url": "https://trailhead.salesforce.com/content/learn/modules/scom-order-management/scom-som-get-started",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Training guide covering Salesforce Order Management implementation including order capture, allocation, fulfillment, invoicing and permissions.",
      "limits": "Training overview only; Order Management feature parity and configuration vary by edition and require target-org verification.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "order-management",
        "fulfillment",
        "invoicing",
        "implementation",
        "permissions"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-119",
      "title": "Shipment Object Reference",
      "url": "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Standard Shipment object represents a shipment of order items in Order Management and links to a fulfillment order.",
      "limits": "Object schema only; does not prove target-org setup, carrier integration or buyer-facing display.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "data-model",
        "story-authoring"
      ],
      "topics": [
        "shipments",
        "order-management",
        "objects",
        "fulfillment"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-120",
      "title": "ShipmentItem Object Reference",
      "url": "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipmentitem.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Standard ShipmentItem object represents a product included in a shipment and includes tracking number, tracking URL and order item references.",
      "limits": "Object schema only; tracking data population and carrier behavior require org verification.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "data-model",
        "story-authoring"
      ],
      "topics": [
        "shipments",
        "tracking",
        "order-management",
        "objects"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-121",
      "title": "Create Invoice from Fulfillment Order Action",
      "url": "https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_ref_elements_om_actions_create_invoice_from_fo.htm&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Order Management Flow action creates an invoice for a fulfillment order that does not have one.",
      "limits": "Requires the Order Management add-on; invoice output handling and org behavior are not verified.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "invoices",
        "flows",
        "order-management",
        "fulfillment"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-122",
      "title": "Invoice Fields",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_invoice_fields.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Invoice object represents an amount to be paid, is associated with one fulfillment order and carries balance and status fields.",
      "limits": "Field reference only; invoice creation policy and finance integration are not proven.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "data-model",
        "story-authoring"
      ],
      "topics": [
        "invoices",
        "order-management",
        "objects"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-123",
      "title": "Invoice Line Fields",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_invoice_line_fields.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Invoice Line object represents a portion of an invoice amount and records charge, adjustment and tax amount fields.",
      "limits": "Field reference only; exact tax and adjustment calculations require org verification.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "data-model",
        "story-authoring"
      ],
      "topics": [
        "invoices",
        "invoice-lines",
        "order-management",
        "tax"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-124",
      "title": "Credit Memo Fields",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_credit_memo_fields.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Credit Memo object represents an amount to be refunded after an invoice is generated and can link to change orders.",
      "limits": "Field reference only; finance policy and external refund behavior are not proven.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "data-model",
        "story-authoring"
      ],
      "topics": [
        "credit-memos",
        "order-management",
        "objects",
        "refunds"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-125",
      "title": "View a Credit Memo",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_view_a_credit_memo.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "A credit memo is generated automatically when a return is processed; users view details from the Credit Memo list or order summary and line items on the Related tab.",
      "limits": "Viewing only; eligibility, timing and payment application require org verification.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "credit-memos",
        "returns",
        "order-management"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-126",
      "title": "Managed and Unmanaged RMA Return Orders",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_managed_unmanaged_return_orders.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Completing a managed RMA return order creates a change order, generates a credit memo, initiates a refund and updates order quantities and financials.",
      "limits": "Requires managed order summary and RMA setup; unmanaged returns require manual processing.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "returns",
        "rma",
        "credit-memos",
        "refunds",
        "order-management"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-127",
      "title": "Close a Managed RMA Return Order",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_close_a_managed_rma_return_order.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Closing an activated managed RMA return order uses expected, received and rejected quantities; shortages or rejections update quantities and financial information automatically.",
      "limits": "Only activated managed RMA return orders can be closed; quantity fields must be added to the page layout.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "returns",
        "inspection",
        "rma",
        "refunds"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-128",
      "title": "Process an Exchange (Simple)",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_exchange_order_items.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Even Exchange cancels original items and adds replacement items of the same product for same-value pre-fulfillment exchanges.",
      "limits": "Limited to same-value pre-fulfillment exchanges with up to five items exchanged at one time; other exchanges require RMA.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "exchanges",
        "order-management",
        "even-exchange"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-129",
      "title": "Exchanges with RMA Returns Overview",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_exchanges_rma_overview.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "An exchange with an RMA return can be uneven after fulfillment, with a refund or additional funds owed and funding available after the return order closes.",
      "limits": "Requires RMA exchange setup; buyer-facing LWR support and configuration are not verified.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "exchanges",
        "rma",
        "returns",
        "order-management"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-130",
      "title": "Reship an Order Item",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_reship_order_items.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Reship missing or lost order items by creating a reship fulfillment order at no additional cost; only eligible items are listed.",
      "limits": "Requires Order Management servicing flow; buyer-facing LWR support and recovery handling require org verification.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "reship",
        "fulfillment",
        "order-servicing"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-131",
      "title": "Discount an Order Item",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_discount_order_items.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Process an amount or percent discount or price adjustment on eligible order items before allocation or after fulfillment.",
      "limits": "Not included in D2C Commerce; creates change orders and updates summary totals; target-org setup is not verified.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "discounts",
        "order-servicing",
        "order-management"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-132",
      "title": "Order on Behalf Of Overview",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_overview_oobo.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Order on Behalf Of lets a customer service representative place orders for customers using Order Management, B2B Commerce or Connected Commerce Order Entry.",
      "limits": "Requires Order Management Growth license or Connected Commerce bundle; B2B configuration and feature parity are not verified.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "assisted-ordering",
        "order-management",
        "service"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-133",
      "title": "Place an Order on Behalf of a Customer",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_place_order_on_behalf_of_customer.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "A service representative can search products, set quantities, add items to a cart and process customer payments; B2B orders require selecting a buyer as order owner.",
      "limits": "Several store features such as multiple payment types and multiple delivery groups are unavailable; B2B identity verification is required.",
      "category": "Salesforce Order Management",
      "useFor": [
        "story-authoring",
        "acceptance-criteria",
        "capability-catalog"
      ],
      "topics": [
        "assisted-ordering",
        "service",
        "order-management",
        "payments"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-134",
      "title": "Generate a Pay Now Payment Link",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.pay_now_generate_link.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Generate Payment Link flow creates predefined-amount or with-products payment links and can expire after single use or a specific date and time.",
      "limits": "Requires Payments setup or Payments and Commerce for with-products links; authorization and reconciliation design need org verification.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "payment-links",
        "payments",
        "service",
        "order-management"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-135",
      "title": "Simplify Tax Transactions with Flows",
      "url": "https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_taxflows.htm&language=en_US&release=252&type=5",
      "versionOrState": "Release 252",
      "lastChecked": "2026-12-27",
      "supports": "Create Tax Transaction records a tax transaction after an order summary is created; Record Tax Reversals refunds tax in the external system when an item is returned or canceled.",
      "limits": "Requires cloning and activating the flows and enabling order events for Record Tax Reversals; external tax system behavior is not verified.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "tax",
        "flows",
        "order-management",
        "returns"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-136",
      "title": "Ensure Funds Async Action",
      "url": "https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_ref_elements_om_actions_ensure_funds_async.htm&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Ensure Funds Async ensures funds for an invoice, applies them to the invoice and can capture authorized funds through a payment provider.",
      "limits": "Requires Order Management add-on; background operation status and payment gateway responses require org verification.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "funds",
        "payments",
        "flows",
        "order-management"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-137",
      "title": "Ensure Refunds Async Action",
      "url": "https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_ref_elements_om_actions_ensure_refunds_async.htm&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Ensure Refunds Async ensures refunds for a credit memo or excess funds by sending a request to a payment provider.",
      "limits": "Requires Order Management add-on; refund record details and gateway behavior require org verification.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "refunds",
        "payments",
        "flows",
        "order-management"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-138",
      "title": "Summary Objects and Change Objects",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_summary_change_objects.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Summary objects provide a dynamic view of order data; change orders record substantive financial changes and update order summaries.",
      "limits": "Does not record every workflow or status update; separate records or events are required for those changes.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "data-model",
        "story-authoring"
      ],
      "topics": [
        "order-summary",
        "change-orders",
        "audit",
        "order-management"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-139",
      "title": "StandardObjectNameChangeEvent",
      "url": "https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Change Data Capture change events notify subscribers of record creation, updates, deletion and undeletion for supported objects including OrderSummary.",
      "limits": "Change events are notifications and not Salesforce objects; feature enablement and supported objects require org verification.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "data-model",
        "story-authoring"
      ],
      "topics": [
        "change-events",
        "audit",
        "order-management",
        "data-capture"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-140",
      "title": "OrderSumStatusChangedEvent",
      "url": "https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-ordersumstatuschangedevent.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Platform event notifies subscribers such as flows, Apex triggers or Pub/Sub API clients when an OrderSummary status changes.",
      "limits": "Notification event only; subscriber setup and reliable delivery require org verification.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "platform-events",
        "order-summary",
        "audit",
        "order-management"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-141",
      "title": "Monitor Setup Changes with Setup Audit Trail",
      "url": "https://help.salesforce.com/s/articleView?id=sf.admin_monitorsetup.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Setup Audit Trail records recent administrator setup changes with date, user and change details, and can download the past 180 days.",
      "limits": "Covers setup changes only, not runtime order transactions; retention and permissions require org verification.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "audit",
        "setup",
        "security",
        "compliance"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-142",
      "title": "Create a Process Exception",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_create_a_process_exception.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Create a process exception record to manage a processing issue not automatically identified by order management processing logic and assign it for resolution.",
      "limits": "Manual process exception creation only; external-channel flow behavior and automation are not documented.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "process-exceptions",
        "operations",
        "order-management"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-143",
      "title": "Close Cases",
      "url": "https://help.salesforce.com/s/articleView?id=service.closing_cases.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-27",
      "supports": "Service agents can close a solved case and optionally notify the contact on case close using a predefined case close template.",
      "limits": "Requires case edit permission and case close template setup; notification behavior requires org verification.",
      "category": "Salesforce Service",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "cases",
        "service",
        "closure",
        "notifications"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-144",
      "title": "Order Self-Service",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.om_order_self_service.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-28",
      "supports": "Customers can track orders, view order history, and manage cancellations and returns through the Order Management Self-Service plug-in; it supports the RMA return flow, with the store validating the return before issuing a refund.",
      "limits": "Requires the SFRA Order Management Self-Service plug-in; B2B LWR buyer return UI and configuration are not documented.",
      "category": "Salesforce Order Management",
      "useFor": [
        "capability-catalog",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "returns",
        "self-service",
        "order-management",
        "storefront"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-145",
      "title": "Commerce Analytics Dashboards and Reports",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_analytics.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-28",
      "supports": "Take action on insights about revenue, product performance, and customer behavior from Commerce Analytics dashboards and reports.; Commerce Analytics provides preconfigured dashboards composed of Lightning reports. To monitor key metrics for your B2B Commerce stores, use the Business Overview Dashboard. For details about your store's payment processing, promotional effectiveness, and overall financial well-being, use the Commerce Payments, Promotions, and Finance dashboards. To get insights into order volume, fulfillment efficiency, returns, and refunds, use the Commerce Orders Dashboard.",
      "limits": "Overview only; preconfigured dashboard and report contents, supported editions and org data must be verified.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "analytics",
        "dashboards",
        "reports",
        "commerce-analytics"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-146",
      "title": "Set Up Commerce Analytics Dashboards and Reports",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_analytics.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-28",
      "supports": "On the Additional Setup tab, locate Dashboards and Reports. Click Install Dashboards.; Go to your store's home page, and in the navigation menu, click Insights. Click Business Overview Dashboard. From the Time Range dropdown, select All to apply the time range filters to all the reports in the dashboard. Click a dashboard report to open it in the Report Viewer, where you can make customizations, such as change the chart type or add filters.",
      "limits": "Installation steps only; editions, permissions and installed report contents must be verified in the target org.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "analytics",
        "dashboards",
        "reports",
        "setup",
        "report-viewer"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-147",
      "title": "Intelligence Analytics Dashboards Powered by Data 360",
      "url": "https://help.salesforce.com/s/articleView?language=en_US&id=commerce.comm_intelligence_dashboards.htm&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Intelligence Analytics dashboards display key store performance metrics to help you make data-driven decisions for business agility.; Advanced Insights Overview; view trends and calculated insights tied to specific goals and recommended actions; real-time visualizations of key performance indicators by store. Shopper Intelligence; active, at-risk, and churned customers. Inventory Intelligence; inventory levels and orders across locations and units sold. Product Intelligence; top-selling categories across regions; low-selling products, product searches, and; frequently bought together. Search Intelligence; search terms that return no results, track click-through rates, and understand search trends over time. If you're using Salesforce Omnichannel Inventory, use this dashboard to get insight into inventory performance.",
      "limits": "Descriptions only; dashboard availability, calculated insights, data refresh and permissions must be verified.",
      "category": "Salesforce Data 360",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "analytics",
        "dashboards",
        "intelligence",
        "data360",
        "inventory",
        "product",
        "search"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-148",
      "title": "Data 360 for B2B Commerce",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_intelligence_intro.htm&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "By combining the power of Data 360 with B2B Commerce, you can gain key business insights and unlock valuable analytics, personalization, and automation capabilities to provide connected, personalized experiences to your customers.; Data 360 Connectors for B2B Commerce; Intelligence Analytics Dashboards Powered by Data 360; ",
      "limits": "Overview only; prerequisites, entitlements and org setup are not verified.",
      "category": "Salesforce Data 360",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "analytics",
        "intelligence",
        "data360",
        "setup"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-149",
      "title": "Set Up Data 360 for B2B Commerce",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "On the Data 360 card, select Add to Site. Turn on Share site data with Data Cloud. Select a data space and save your changes.; These permission sets are assigned to the currently logged in user: Data 360 Admin, Commerce Intelligence Admin, and Einstein Analytics Admin.; Next to the Install Intelligence Analytics step, click Install.; When the installation is complete, click View Intelligence Analytics to access the Intelligence Analytics dashboards.; Turn on site conversion rate. The integration process can take up to 60 minutes. Once you assign a store to a data space, you can't unassign it. Connecting web and mobile app engagement data to your existing Intelligence Analytics setup overrides customizations to your dashboards. The Omnichannel Inventory dashboard is supported only on the home org.",
      "limits": "Setup steps only; Data 360 entitlement, data space mapping, site consent and org state must be verified; connecting data overrides dashboard customizations.",
      "category": "Salesforce Data 360",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring",
        "acceptance-criteria"
      ],
      "topics": [
        "analytics",
        "intelligence",
        "data360",
        "setup",
        "data-space",
        "consent"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-150",
      "title": "Agentforce for Guided Shopping for B2B Commerce",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_agent_guided_shopping.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Guided Shopping Agent blends in-store and online shopping in B2B stores and helps customers discover products, view past orders, reorder, and check order status.",
      "limits": "Documentation only, not proven in the target org; page describes capabilities and does not prove enablement or behavior in a specific store.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "agentforce",
        "guided-shopping",
        "storefront",
        "product-discovery",
        "order-lookup"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-151",
      "title": "Considerations for Agentforce Guided Shopping for B2B Commerce",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_agent_guided_shopping_considerations.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Lists supported locales, language-model support, Einstein Trust Layer services, usage billing and limitations for Agentforce Guided Shopping Agent.",
      "limits": "Documentation only, not proven in the target org; supported locales, language-model support and billing depend on org entitlements and configuration.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "agentforce",
        "guided-shopping",
        "storefront",
        "availability",
        "entitlements"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-152",
      "title": "Create a Guided Shopping Agent for a B2B Store",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_agent_guided_shopping_create_agent.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Shows how to create a B2B guided shopping agent from the Agentforce for Guided Shopping - B2B template and configure its subagents, messaging channel and store URLs.",
      "limits": "Documentation only, not proven in the target org; Commerce Cart Management supports only simple products, Commerce Product Details does not support custom branding, and qualification rules and LWC localization are not supported by the agent.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "agentforce",
        "guided-shopping",
        "storefront",
        "setup",
        "agents"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-153",
      "title": "Agentforce Account Management Overview",
      "url": "https://help.salesforce.com/s/articleView?id=sales.account_mgmt_overview.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Agentforce Account Management helps sales teams research accounts, create account briefs for meetings, summarize recent calls, emails and notes, and recommend next steps.",
      "limits": "Documentation only, not proven in the target org; the page describes account briefs and interaction summaries rather than a separately named talking points feature, and requires the Agentforce for Sales or Industry add-on.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "agentforce",
        "account-summary",
        "meeting-prep",
        "agents"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-154",
      "title": "Subagents",
      "url": "https://help.salesforce.com/s/articleView?id=ai.agent_topics.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "A subagent is a job an agent can do, defined by a name, description, reasoning instructions, reasoning actions and agent actions.",
      "limits": "Documentation only, not proven in the target org; the page notes that agent topics were renamed subagents in April 2026 with no change in functionality.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "agentforce",
        "subagents",
        "instructions",
        "actions"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-155",
      "title": "How Subagent Instructions are Resolved to Build a Prompt",
      "url": "https://help.salesforce.com/s/articleView?id=ai.agent_topics_instructions_resolve.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Explains how a subagent's reasoning instructions are resolved top to bottom before reasoning, including references, inline actions and conditionals.",
      "limits": "Documentation only, not proven in the target org; the page notes that agent topics are now called subagents.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "agentforce",
        "subagents",
        "instructions",
        "reasoning"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-156",
      "title": "Trust and Agentforce",
      "url": "https://help.salesforce.com/s/articleView?id=ai.copilot_trust.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Describes Agentforce integration with the Einstein Trust Layer, AI guardrails, instruction adherence, access controls and trusted URLs.",
      "limits": "Documentation only, not proven in the target org; pattern-based and field-based data masking is disabled for agents and org guardrail settings are not verified.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "agentforce",
        "security",
        "guardrails",
        "trust-layer",
        "access-control"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-157",
      "title": "Agent Script Flow of Control",
      "url": "https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-flow.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Explains Agent Script execution flow from the start_agent router through subagent prompt resolution, reasoning and one-way transitions between subagents.",
      "limits": "Documentation only, not proven in the target org; behavior described is for Agent Script agents and is not verified in a specific org.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "agentforce",
        "agent-script",
        "subagents",
        "flow-of-control",
        "transitions"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-158",
      "title": "Agent Script Reference: After Reasoning",
      "url": "https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-before-after-reasoning.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Describes the after_reasoning and before_reasoning blocks, including their allowed logic, actions and transitions and when after_reasoning does not run.",
      "limits": "Documentation only, not proven in the target org; allowed blocks and transition syntax must be validated in the target org.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "agentforce",
        "agent-script",
        "reasoning",
        "subagents"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-159",
      "title": "Agent Script Pattern: Subagent Transitions",
      "url": "https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-transitions.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Explains one-way transitions between subagents, including LLM-selected reasoning transitions, deterministic conditional transitions and transitions chained after actions.",
      "limits": "Documentation only, not proven in the target org; transition behavior and latency depend on agent configuration and are not verified in the target org.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "agentforce",
        "agent-script",
        "transitions",
        "subagents"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-160",
      "title": "Create a Custom Action",
      "url": "https://help.salesforce.com/s/articleView?id=ai.agent_actions_custom.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Shows how to create a custom agent action that calls flows, Apex, prompt templates, external services, MuleSoft APIs or retrievers and configure inputs, outputs and user confirmation.",
      "limits": "Documentation only, not proven in the target org; action access depends on the permissions, field-level security and sharing of the referenced flow, Apex or other functionality.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "agentforce",
        "actions",
        "custom-actions",
        "confirmation",
        "flows"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-161",
      "title": "Agentforce Testing Center",
      "url": "https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Agentforce Testing Center supports batch testing of agents and prompt templates for response accuracy, subagent and action recognition, knowledge retrieval and quality metrics.",
      "limits": "Documentation only, not proven in the target org; the page warns that testing agents can modify CRM data and recommends using Testing Center only in a sandbox.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "verification",
        "acceptance-criteria"
      ],
      "topics": [
        "agentforce",
        "testing",
        "observability",
        "agents"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-162",
      "title": "About Agentforce Observability",
      "url": "https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_about.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Agentforce Observability brings together Agent Analytics, session tracing and intent clustering to monitor agent performance across sessions.",
      "limits": "Documentation only, not proven in the target org; availability depends on edition and add-on licenses and observability data must be enabled.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "verification",
        "story-authoring"
      ],
      "topics": [
        "agentforce",
        "observability",
        "monitoring",
        "analytics",
        "session-tracing"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-163",
      "title": "Understand Agentforce Observability KPIs and Tools",
      "url": "https://help.salesforce.com/s/articleView?id=ai.agentforce_understand_observability_kpis_and_tools.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Maps the observability toolchain across infrastructure, build and test, and post-deployment monitoring tools such as Session Tracing, Testing Center, Agent Analytics and Agent Health.",
      "limits": "Documentation only, not proven in the target org; reported tools and metrics depend on enabled features and permissions in the target org.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "verification",
        "acceptance-criteria"
      ],
      "topics": [
        "agentforce",
        "observability",
        "monitoring",
        "kpi",
        "testing"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-164",
      "title": "Prompt Builder Key Concepts",
      "url": "https://help.salesforce.com/s/articleView?id=ai.prompt_builder_key_concepts.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Explains Prompt Builder concepts including prompts, prompt design, prompt templates, grounding, prompt instructions and the Einstein Trust Layer.",
      "limits": "Documentation only, not proven in the target org; available prompt template types and grounding behavior depend on org configuration.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "agentforce",
        "prompt-builder",
        "prompt-templates",
        "grounding"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-165",
      "title": "Ground Prompt Templates with Salesforce Resources",
      "url": "https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_template.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Shows how Prompt Builder grounds prompt templates with CRM merge fields from record fields, flows, Apex, Data 360 DMOs and related lists.",
      "limits": "Documentation only, not proven in the target org; flow and Apex inputs must match the prompt template inputs and masking behavior must be verified in the target org.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "agentforce",
        "prompt-builder",
        "grounding",
        "crm-data",
        "data360"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-166",
      "title": "Ground with Flow Merge Fields",
      "url": "https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_flows.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Explains how template-triggered prompt flows add complex logic and retrieve unified Data 360 objects through Get Records and Create Prompt Instructions elements.",
      "limits": "Documentation only, not proven in the target org; the page uses both Data Cloud and Data 360 names after the Data Cloud to Data 360 rename and flow inputs must match.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "agentforce",
        "prompt-builder",
        "grounding",
        "flows",
        "data360"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-167",
      "title": "Grounding with Data Graphs",
      "url": "https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_data_graphs.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Explains how Prompt Builder references active data graphs to ground prompts with unified Data 360 data across multiple sources.",
      "limits": "Documentation only, not proven in the target org; data graphs must be associated with supported object inputs, and DMO inputs, lookup fields and subgraphs are not supported.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "agentforce",
        "prompt-builder",
        "grounding",
        "data360",
        "data-model"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-168",
      "title": "Data Streams in Data 360",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Data streams are the connections and associated data ingested into Data 360, with schedules, refresh modes and data lake object mapping.",
      "limits": "Documentation only, not proven in the target org; refresh behavior depends on the connector type and data ingestion consumes Data 360 credits.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "data-model"
      ],
      "topics": [
        "data360",
        "data-ingestion",
        "data-streams",
        "data-lake"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-169",
      "title": "Data Sources in Data 360",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_connectors.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Describes ways to connect data sources to Data 360 using Salesforce connectors, SDKs, the Ingestion API, MuleSoft and third-party integrations.",
      "limits": "Documentation only, not proven in the target org; the page still uses Data Cloud in places and connector availability depends on org entitlements.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "data-model"
      ],
      "topics": [
        "data360",
        "data-ingestion",
        "connectors",
        "third-party"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-170",
      "title": "About Identity Resolution",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Identity resolution generates unified profiles from source profile data and processes rulesets as frequently as every 60 minutes to 24 hours depending on the data source.",
      "limits": "Documentation only, not proven in the target org; unified profiles are not golden records and do not pick winning values or override source data.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "data-model"
      ],
      "topics": [
        "data360",
        "identity-resolution",
        "unified-profile",
        "data-model"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-171",
      "title": "Data Model Objects (DMOs)",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Data model objects are fundamental to Data 360 and can be viewed, created, edited and related to organize harmonized data for segmentation and activation.",
      "limits": "Documentation only, not proven in the target org; DMO category changes and relationships are restricted once objects are used in segmentation or activation.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "data-model"
      ],
      "topics": [
        "data360",
        "data-model",
        "data-model-objects",
        "object-model"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-172",
      "title": "Enhance Data with Insights",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_insights.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Calculated, streaming and real-time insights define and calculate multidimensional metrics on Data 360 data for segmentation, activation and analysis.",
      "limits": "Documentation only, not proven in the target org; the page notes the Data Cloud to Data 360 rename and streaming insights are not supported in segmentation and activation.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "data-model"
      ],
      "topics": [
        "data360",
        "calculated-insights",
        "analytics",
        "metrics"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-173",
      "title": "Create Segments in Data 360",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Segmentation in Data 360 creates standard, real-time, waterfall and dynamic segments on data model objects and publishes them to activation targets.",
      "limits": "Documentation only, not proven in the target org; the page notes the Data Cloud to Data 360 rename and segmentation has composite-key and real-time segment limitations.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "data-model",
        "story-authoring"
      ],
      "topics": [
        "data360",
        "segmentation",
        "activation",
        "analytics"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-174",
      "title": "Data 360 Connectors and Integrations",
      "url": "https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-thirdparty-connectors.html",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Lists Data 360 connectors and integrations, including ERP connectors such as Oracle NetSuite, SAP and Epicor, with data direction, data type and method.",
      "limits": "Documentation only, not proven in the target org; connector availability and release status vary and must be confirmed for the target org.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "data-model"
      ],
      "topics": [
        "data360",
        "connectors",
        "erp",
        "data-ingestion",
        "integration"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-175",
      "title": "Create, Connect, and Activate Models",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_ai_create_connect_activate_models.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Explains how to create predictive models with clicks in Data 360, connect external models and activate models to use their inferences.",
      "limits": "Documentation only, not proven in the target org; the page uses both Einstein Studio and AI Models names after the Einstein Studio to AI Models rename.",
      "category": "Salesforce Data 360",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "data360",
        "predictive-ai",
        "model-builder",
        "ai-models",
        "machine-learning"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-176",
      "title": "Get Predictions, Prescriptions, and Top Predictors",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_ai_utilize.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "After a model is activated, inferences such as predictions, prescriptions and top predictors can be consumed on demand, in batches and in streams through flows, jobs, Apex, REST and agents.",
      "limits": "Documentation only, not proven in the target org; the page uses both Einstein Studio and AI Models names and model availability depends on activation and permissions.",
      "category": "Salesforce Data 360",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "data360",
        "predictive-ai",
        "predictions",
        "model-builder",
        "flows"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-177",
      "title": "Trigger Flows with Data 360 Data",
      "url": "https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_data_cloud.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Data Cloud-triggered flows run when a new or changed record in a mapped DMO, calculated insight object or accelerated external object meets the start conditions.",
      "limits": "Documentation only, not proven in the target org; the page uses both Data Cloud and Data 360 names and existing records or flow activation do not trigger a run.",
      "category": "Salesforce Data 360",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "data360",
        "flows",
        "triggers",
        "automation",
        "data-actions"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-178",
      "title": "Data Actions in Data 360",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_data_actions_cdp.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Data actions monitor changes in data model objects and calculated insight objects and send change events to Salesforce Platform Event, Marketing Cloud Engagement, Webhook or Amazon Kinesis targets.",
      "limits": "Documentation only, not proven in the target org; delivery timing and limits depend on target type and Data 360 allocations.",
      "category": "Salesforce Data 360",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "data360",
        "data-actions",
        "triggers",
        "integration",
        "platform-events"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-179",
      "title": "Data Action Targets in Data 360",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_data_action_target_in_customer_data_platform.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Data action targets receive data actions in near real time and support Salesforce Platform Event, Webhook, Marketing Cloud Engagement and Amazon Kinesis.",
      "limits": "Documentation only, not proven in the target org; targets created by an integration user are read-only and cannot be edited, disabled or deleted.",
      "category": "Salesforce Data 360",
      "useFor": [
        "capability-catalog",
        "solution-design"
      ],
      "topics": [
        "data360",
        "data-actions",
        "targets",
        "integration",
        "platform-events"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-180",
      "title": "Data Kits",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Data kits package Data 360 metadata for deployment, with standard data kits for customer distribution and DevOps data kits for sandbox-to-production migration.",
      "limits": "Documentation only, not proven in the target org; deployment sequence and data space matching must be configured correctly and are not verified in the target org.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "data360",
        "data-kits",
        "packaging",
        "deployment"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-181",
      "title": "Deploy Data Kit Components in Data 360",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "After installing a managed package with a data kit, you deploy components such as data streams, batch transforms, calculated insights and data graphs in the target org.",
      "limits": "Documentation only, not proven in the target org; deployment follows publisher-defined order, stops on failure, and requires matching project, database, dataset, schema and table names.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "data360",
        "data-kits",
        "deployment",
        "packaging"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-182",
      "title": "Data to Decisions: Data 360 and Tableau Next",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_datacloud_tableaunext.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Tableau Next, Tableau Semantics and Data 360 work together, with Tableau Next using Data 360 as its unified data layer and Tableau Semantics as the semantic layer.",
      "limits": "Documentation only, not proven in the target org; the Tableau Next and Data 360 integration depends on enabled licenses and setup in the target org.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "capability-catalog"
      ],
      "topics": [
        "data360",
        "tableau-next",
        "analytics",
        "semantic-layer"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-183",
      "title": "Deploy Tableau Next Assets in a Data Kit",
      "url": "https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_assets_datakit.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Tableau Next assets are deployed from a DevOps data kit in dependency order: semantic models, workspaces, visualizations and dashboards.",
      "limits": "Documentation only, not proven in the target org; deployment fails if the publishing sequence is not updated, and preview sandbox release version rules apply.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "data360",
        "tableau-next",
        "data-kits",
        "deployment"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-184",
      "title": "Einstein Trust Layer",
      "url": "https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "The Einstein Trust Layer is a secure AI architecture that provides zero-data retention, dynamic grounding, prompt defense, data masking, toxicity scoring and audit.",
      "limits": "Documentation only, not proven in the target org; Trust Layer services and configuration depend on enabled generative AI features and org settings.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "agentforce",
        "security",
        "trust-layer",
        "data-masking",
        "audit"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-185",
      "title": "Large Language Model Data Masking",
      "url": "https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "The Einstein Trust Layer masks sensitive data in prompts using pattern-based and field-based methods and demasks the response after the LLM returns it.",
      "limits": "Documentation only, not proven in the target org; data masking is disabled for agents and pattern-based detection cannot guarantee complete accuracy.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "agentforce",
        "security",
        "trust-layer",
        "data-masking",
        "pii"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-186",
      "title": "Data Masking Limitations in Agentforce",
      "url": "https://help.salesforce.com/s/articleView?id=ai.agent_trust_data_masking.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Pattern-based and field-based data masking is disabled for agents, while zero data retention and other Trust Layer protections remain in effect.",
      "limits": "Documentation only, not proven in the target org; masking is disabled for agents and for prompt templates invoked through agent actions, so org behavior must be verified.",
      "category": "Salesforce Agentforce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "agentforce",
        "security",
        "trust-layer",
        "data-masking",
        "guardrails"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-187",
      "title": "Data Services Billable Usage Types for Data 360",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Data Services credits for Data 360 are consumed by usage types such as batch data pipeline, batch data transforms, calculated insights, segmentation, activation and queries.",
      "limits": "Documentation only, not proven in the target org; billing depends on the org's license and contract and credits before and after February 24, 2026 use different models.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "acceptance-criteria",
        "requirements"
      ],
      "topics": [
        "data360",
        "billing",
        "credits",
        "consumption",
        "usage-types"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-188",
      "title": "Flex Credits Billable Usage Types for Data 360",
      "url": "https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Flex Credits for Data 360 are consumed by usage types such as Data 360 Prep, Unification, Segmentation, Activation, Queries and Streaming Pipeline.",
      "limits": "Documentation only, not proven in the target org; billing depends on the org's license and contract and Flex Credit multipliers and volume tiers are not verified.",
      "category": "Salesforce Data 360",
      "useFor": [
        "solution-design",
        "acceptance-criteria",
        "requirements"
      ],
      "topics": [
        "data360",
        "billing",
        "flex-credits",
        "consumption",
        "usage-types"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-189",
      "title": "Commerce Einstein",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_commerce_einstein.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Commerce Einstein uses AI to automate tasks and personalize shopping experiences, including storefront activity tracking, semantic search and Einstein recommendations.",
      "limits": "Documentation only, not proven in the target org; deployment can take up to 24 hours and feature availability depends on store configuration.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "b2b-commerce",
        "einstein",
        "ai",
        "storefront",
        "personalization"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-190",
      "title": "Add Recommended Products to B2B Store Pages",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_add_recommended_products.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Shows how to add a Carousel component with the Product Recommendations data source to B2B store pages and configure its source, recommender type and minimum product count.",
      "limits": "Documentation only, not proven in the target org; recommendations rely on shopper activity data and may not appear or may show fallback recommendations when data is insufficient.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "b2b-commerce",
        "einstein",
        "product-recommendations",
        "storefront-components",
        "personalization"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-191",
      "title": "Product Recommendation Sources in B2B Stores",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.comm_product_recommendation_sources.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Lists B2B product recommendation sources, intended pages and supported recommenders such as Recently Viewed, Similar Products, Complementary Products, Customers Also Bought and Featured Products.",
      "limits": "Documentation only, not proven in the target org; available recommenders depend on the selected source and storefront page configuration.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "story-authoring"
      ],
      "topics": [
        "b2b-commerce",
        "einstein",
        "product-recommendations",
        "storefront",
        "merchandising"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    },
    {
      "id": "SRC-192",
      "title": "Einstein and Data Usage in B2B Commerce",
      "url": "https://help.salesforce.com/s/articleView?id=commerce.admin_einstein_features_data_usage_commerce.htm&language=en_US&type=5",
      "versionOrState": "Current",
      "lastChecked": "2026-12-29",
      "supports": "Lists the customer data and Salesforce objects used by B2B Commerce Einstein features, including Einstein Product Recommendations, Einstein Semantic Search and Catalog Recommendations.",
      "limits": "Documentation only, not proven in the target org; Einstein features may use global models trained on customer data and customers can contact Commerce Support to manage data use.",
      "category": "Salesforce B2B Commerce",
      "useFor": [
        "capability-catalog",
        "solution-design",
        "acceptance-criteria"
      ],
      "topics": [
        "b2b-commerce",
        "einstein",
        "product-recommendations",
        "data-usage",
        "ai"
      ],
      "authorityTier": "primary-official",
      "status": "active"
    }
  ],
  "kpis": [
    {
      "id": "KPI-001",
      "name": "Repeat order speed",
      "successFactor": "Reduce replenishment effort",
      "measures": "Elapsed minutes from choosing to reorder to authoritative order confirmation for ABC Med buyers reordering hospital and clinic supplies; failed and abandoned attempts are reported separately.",
      "formula": "Median minutes between the buyer reorder start event and the authoritative OrderSummary confirmed order timestamp among successful permitted repeat-order sessions; report abandoned, failed and pending sessions separately with their share of all reorder attempts.",
      "guardrail": "Do not claim speed improvement from successful orders only; show failed and abandoned attempts, enforce current account entitlement and pricing, and never infer clinical substitutions.",
      "dataSource": "External event: TODO (buyer reorder start time); OrderSummary confirmed order timestamp",
      "stageIds": [
        "STG-ORDERCAPTURE"
      ],
      "dashboardId": "DB-BUYER",
      "sourceIds": [
        "SRC-004",
        "SRC-032",
        "SRC-034",
        "SRC-045",
        "SRC-076"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Buyer experience",
      "journeyIds": [
        "JRN-02",
        "JRN-03",
        "JRN-08",
        "JRN-09",
        "JRN-11",
        "JRN-15"
      ],
      "storyIds": [
        "US-030",
        "US-031",
        "US-033",
        "US-067"
      ],
      "capabilityIds": [
        "CAP-027",
        "CAP-028",
        "CAP-030",
        "CAP-062"
      ]
    },
    {
      "id": "KPI-002",
      "name": "Buyer self service",
      "successFactor": "Increase self service ordering",
      "measures": "Share of confirmed orders eligible for direct portal buying that hospital and clinic buyers place themselves rather than through staff re-entry.",
      "formula": "Confirmed buyer-initiated portal orders divided by all confirmed orders eligible for buyer-driven portal ordering, multiplied by 100; include eligible assisted, phone and email orders in the denominator; report EDI-only or contract-mandated EDI flows separately.",
      "guardrail": "Do not inflate adoption by restricting assistance, hiding difficult orders or counting automated EDI processing as a portal failure.",
      "dataSource": "External event: TODO (assisted, phone and email order channel); OrderSummary and WebCart records",
      "stageIds": [
        "STG-ORDERCAPTURE",
        "STG-CART"
      ],
      "dashboardId": "DB-BUYER",
      "sourceIds": [
        "SRC-004",
        "SRC-032",
        "SRC-034",
        "SRC-045",
        "SRC-076",
        "SRC-081"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Buyer experience",
      "journeyIds": [
        "JRN-01",
        "JRN-02",
        "JRN-03",
        "JRN-07",
        "JRN-08",
        "JRN-09",
        "JRN-11",
        "JRN-14",
        "JRN-15"
      ],
      "storyIds": [
        "US-001",
        "US-002",
        "US-003",
        "US-026",
        "US-027",
        "US-028",
        "US-029",
        "US-030",
        "US-031",
        "US-033",
        "US-053",
        "US-066",
        "US-067"
      ],
      "capabilityIds": [
        "CAP-005",
        "CAP-006",
        "CAP-027",
        "CAP-028",
        "CAP-030",
        "CAP-033",
        "CAP-047",
        "CAP-048",
        "CAP-049",
        "CAP-061",
        "CAP-062"
      ]
    },
    {
      "id": "KPI-003",
      "name": "Buyer activation time",
      "successFactor": "Enable productive buyer access",
      "measures": "Business hours from a completed approved buyer access request to first successful login in the correct buyer organization.",
      "formula": "Median business hours from approved buyer-access request to first successful login in the authorized buyer organization; report pending and incomplete requests and withheld approvals as separate cohorts.",
      "guardrail": "Do not bypass identity verification, compliance or organization permissions to shorten the measure.",
      "dataSource": "External event: TODO (approved buyer access request timestamp); BuyerAccount; BuyerGroupMember; login history",
      "stageIds": [
        "STG-ACCESS"
      ],
      "dashboardId": "DB-COMMERCIAL",
      "sourceIds": [
        "SRC-030",
        "SRC-032",
        "SRC-083",
        "SRC-085",
        "SRC-090"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Commercial",
      "journeyIds": [
        "JRN-01",
        "JRN-02",
        "JRN-06",
        "JRN-08",
        "JRN-11"
      ],
      "storyIds": [
        "US-004",
        "US-005",
        "US-006",
        "US-007",
        "US-008",
        "US-009",
        "US-010",
        "US-011",
        "US-012"
      ],
      "capabilityIds": [
        "CAP-007",
        "CAP-008",
        "CAP-009",
        "CAP-010",
        "CAP-011",
        "CAP-012",
        "CAP-013"
      ]
    },
    {
      "id": "KPI-004",
      "name": "Product findability",
      "successFactor": "Buyers find entitled products",
      "measures": "Share of eligible buyer search sessions that lead to a permitted product detail view or eligible add-to-cart.",
      "formula": "Eligible buyer-scoped search sessions resulting in a permitted product detail view or eligible add-to-cart divided by all in-scope buyer-scoped search sessions multiplied by 100; keep zero-result sessions in the denominator and report restricted searches separately.",
      "guardrail": "No cross-account products, prices or facet counts; opening a product page is not an order.",
      "dataSource": "External event: TODO (buyer search sessions and zero-result queries); Product2; CommerceEntitlementProduct",
      "stageIds": [
        "STG-CATALOG"
      ],
      "dashboardId": "DB-BUYER",
      "sourceIds": [
        "SRC-004",
        "SRC-012",
        "SRC-017",
        "SRC-045",
        "SRC-076"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Buyer experience",
      "journeyIds": [
        "JRN-01",
        "JRN-02",
        "JRN-07",
        "JRN-13"
      ],
      "storyIds": [
        "US-013",
        "US-014",
        "US-015",
        "US-016",
        "US-017",
        "US-064",
        "US-065"
      ],
      "capabilityIds": [
        "CAP-014",
        "CAP-015",
        "CAP-016",
        "CAP-017",
        "CAP-018",
        "CAP-060",
        "CAP-088",
        "CAP-089"
      ]
    },
    {
      "id": "KPI-005",
      "name": "Catalog readiness",
      "successFactor": "Improve product data quality",
      "measures": "Share of in-scope catalog candidates passing required identifier, attribute, pack and publication checks before release.",
      "formula": "In-scope B2B SKU candidates passing all mandatory data, master identifier, duplicate, pack/UOM and channel publication checks divided by all in-scope SKUs proposed for the release multiplied by 100; keep failed and withheld candidates in the denominator.",
      "guardrail": "Do not exclude failed candidates to improve the pass rate; required quality and regulatory attributes cannot be omitted.",
      "dataSource": "Product2; catalog validation records and rule version TODO",
      "stageIds": [
        "STG-CATALOG"
      ],
      "dashboardId": "DB-TRUST",
      "sourceIds": [
        "SRC-004",
        "SRC-010",
        "SRC-012",
        "SRC-033"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Trust and admin",
      "journeyIds": [
        "JRN-01",
        "JRN-02",
        "JRN-07",
        "JRN-13"
      ],
      "storyIds": [
        "US-013",
        "US-014",
        "US-015",
        "US-016",
        "US-017",
        "US-064",
        "US-065"
      ],
      "capabilityIds": [
        "CAP-014",
        "CAP-015",
        "CAP-016",
        "CAP-017",
        "CAP-018",
        "CAP-060",
        "CAP-088",
        "CAP-089"
      ]
    },
    {
      "id": "KPI-006",
      "name": "Contract price and discount accuracy",
      "successFactor": "Protect buyer specific pricing and discounts",
      "measures": "Share of evaluated buyer, SKU, currency and effective-date price decisions that match approved contract terms.",
      "formula": "Validated buyer, SKU, currency and effective-date price decisions matching authoritative contract terms divided by all evaluated price decisions multiplied by 100; report sampled actual decisions and negative authorization tests separately.",
      "guardrail": "A confirmed cross-account price disclosure blocks release regardless of the overall percentage; no expired or unapproved contract prices.",
      "dataSource": "PricebookEntry; BuyerGroupPricebook; CommerceEntitlementPolicy; WebCart price adjustments; contract terms records",
      "stageIds": [
        "STG-PRICING",
        "STG-PROMOTIONS"
      ],
      "dashboardId": "DB-COMMERCIAL",
      "sourceIds": [
        "SRC-010",
        "SRC-011",
        "SRC-027",
        "SRC-028",
        "SRC-029",
        "SRC-094"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Commercial",
      "journeyIds": [
        "JRN-01",
        "JRN-02"
      ],
      "storyIds": [
        "US-018",
        "US-019",
        "US-020",
        "US-021",
        "US-022"
      ],
      "capabilityIds": [
        "CAP-019",
        "CAP-020",
        "CAP-021",
        "CAP-022",
        "CAP-023"
      ]
    },
    {
      "id": "KPI-007",
      "name": "Cart progression",
      "successFactor": "Improve cart completion",
      "measures": "Share of eligible reviewed carts that proceed to a valid checkout attempt without avoidable validation failure.",
      "formula": "Eligible buyer carts entering cart review that proceed to valid checkout within the agreed window divided by all eligible reviewed carts multiplied by 100; distinguish quote-only carts, bulk imports, errors and abandonments.",
      "guardrail": "Checkout initiation is not a completed order or settled payment; do not suppress failed carts or change cohorts to improve conversion.",
      "dataSource": "WebCart; CartItem; CartCheckoutSession; CartValidationOutput",
      "stageIds": [
        "STG-CART"
      ],
      "dashboardId": "DB-BUYER",
      "sourceIds": [
        "SRC-001",
        "SRC-002",
        "SRC-003",
        "SRC-004",
        "SRC-077"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Buyer experience",
      "journeyIds": [
        "JRN-01",
        "JRN-02",
        "JRN-03",
        "JRN-07",
        "JRN-11",
        "JRN-14"
      ],
      "storyIds": [
        "US-001",
        "US-002",
        "US-003",
        "US-026",
        "US-027",
        "US-028",
        "US-029",
        "US-053",
        "US-066"
      ],
      "capabilityIds": [
        "CAP-005",
        "CAP-006",
        "CAP-033",
        "CAP-047",
        "CAP-048",
        "CAP-049",
        "CAP-061"
      ]
    },
    {
      "id": "KPI-008",
      "name": "Checkout reliability",
      "successFactor": "Exactly one order per submission",
      "measures": "Share of eligible checkout submissions that create exactly one authoritative accepted order within the service window.",
      "formula": "Unique authorized checkout intents resulting in exactly one authoritative accepted OrderSummary within the approved service window divided by all eligible submitted checkout intents multiplied by 100; report pending and timeout intents and duplicate-order incidents separately.",
      "guardrail": "No false success message or duplicate order; reconcile the existing intent before retrying.",
      "dataSource": "WebCart; CartCheckoutSession; OrderSummary; external idempotency key TODO",
      "stageIds": [
        "STG-CART",
        "STG-ORDERCAPTURE"
      ],
      "dashboardId": "DB-BUYER",
      "sourceIds": [
        "SRC-002",
        "SRC-003",
        "SRC-013",
        "SRC-022",
        "SRC-023",
        "SRC-034",
        "SRC-035",
        "SRC-036"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Buyer experience",
      "journeyIds": [
        "JRN-01",
        "JRN-02",
        "JRN-03",
        "JRN-07",
        "JRN-08",
        "JRN-09",
        "JRN-11",
        "JRN-14",
        "JRN-15"
      ],
      "storyIds": [
        "US-001",
        "US-002",
        "US-003",
        "US-026",
        "US-027",
        "US-028",
        "US-029",
        "US-030",
        "US-031",
        "US-033",
        "US-053",
        "US-066",
        "US-067"
      ],
      "capabilityIds": [
        "CAP-005",
        "CAP-006",
        "CAP-027",
        "CAP-028",
        "CAP-030",
        "CAP-033",
        "CAP-047",
        "CAP-048",
        "CAP-049",
        "CAP-061",
        "CAP-062"
      ]
    },
    {
      "id": "KPI-009",
      "name": "Quote responsiveness",
      "successFactor": "Accelerate quote decisions",
      "measures": "Business hours from a complete authorized RFQ submission to the first substantive quote, counteroffer or commercial decision.",
      "formula": "Median business hours from complete authorized RFQ submission to the first substantive authoritative quote, counteroffer or commercial decision for requests receiving a response; separately report unanswered, rejected and expired RFQs.",
      "guardrail": "A receipt confirmation is not a usable quote, and a quote is not an accepted order; do not omit RFQs awaiting response.",
      "dataSource": "External event: TODO (RFQ submission and substantive response timestamps); Quote and QuoteLineItem records",
      "stageIds": [
        "STG-QUOTES"
      ],
      "dashboardId": "DB-COMMERCIAL",
      "sourceIds": [
        "SRC-080",
        "SRC-091"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Commercial",
      "journeyIds": [
        "JRN-03"
      ],
      "storyIds": [
        "US-023",
        "US-024",
        "US-025",
        "US-055"
      ],
      "capabilityIds": [
        "CAP-024",
        "CAP-025",
        "CAP-026"
      ]
    },
    {
      "id": "KPI-010",
      "name": "Delivery on time in full",
      "successFactor": "Improve fulfillment reliability",
      "measures": "Share of accepted order lines delivered in full by the initial buyer-accepted committed date.",
      "formula": "Accepted B2B order lines delivered in full by the initial buyer-accepted committed date divided by all accepted order lines with an initial commitment due in the period multiplied by 100; report partial deliveries and revised commitments separately.",
      "guardrail": "Do not reset the original promise date to improve the metric; preserve initial and revised commitments and actual receipt evidence.",
      "dataSource": "External event: TODO (delivery receipt from ERP); FulfillmentOrder; FulfillmentOrderLineItem; Shipment",
      "stageIds": [
        "STG-FULFILLMENT"
      ],
      "dashboardId": "DB-OPS",
      "sourceIds": [
        "SRC-034",
        "SRC-035",
        "SRC-036",
        "SRC-118",
        "SRC-119",
        "SRC-120"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Operations and service",
      "journeyIds": [
        "JRN-02"
      ],
      "storyIds": [
        "US-034",
        "US-035"
      ],
      "capabilityIds": [
        "CAP-031",
        "CAP-032"
      ]
    },
    {
      "id": "KPI-011",
      "name": "Order status transparency",
      "successFactor": "Current, trustworthy order status",
      "measures": "Share of active buyer orders with authoritative current status within the agreed freshness threshold.",
      "formula": "In-scope active buyer-authorized orders with authoritative order or line status within the approved freshness threshold divided by all in-scope active buyer-authorized orders due for status evaluation multiplied by 100; count missing and stale statuses as failures.",
      "guardrail": "Never invent shipped status, carrier events or ETA; never show another account orders or silently exclude stale records.",
      "dataSource": "External event: TODO (carrier status event); OrderSummary; FulfillmentOrder; Shipment",
      "stageIds": [
        "STG-FULFILLMENT",
        "STG-ORDERCAPTURE"
      ],
      "dashboardId": "DB-OPS",
      "sourceIds": [
        "SRC-004",
        "SRC-032",
        "SRC-034",
        "SRC-035",
        "SRC-036",
        "SRC-076",
        "SRC-119",
        "SRC-120"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Operations and service",
      "journeyIds": [
        "JRN-02",
        "JRN-03",
        "JRN-08",
        "JRN-09",
        "JRN-11",
        "JRN-15"
      ],
      "storyIds": [
        "US-030",
        "US-031",
        "US-033",
        "US-034",
        "US-035",
        "US-067"
      ],
      "capabilityIds": [
        "CAP-027",
        "CAP-028",
        "CAP-030",
        "CAP-031",
        "CAP-032",
        "CAP-062"
      ]
    },
    {
      "id": "KPI-012",
      "name": "Service and return timeliness",
      "successFactor": "Resolve returns and service on time",
      "measures": "Share of eligible hospital and clinic service or return cases genuinely resolved by their case-type deadline.",
      "formula": "Eligible non-quality service and return cases genuinely resolved by the agreed case-type deadline divided by all eligible cases with a resolution deadline in the period multiplied by 100; report overdue open cases, reopenings and quality escalations separately.",
      "guardrail": "Do not close unresolved cases to improve the result; route product-quality complaints to the specialist process.",
      "dataSource": "ReturnOrder; ReturnOrderLineItem; Case; case status and escalation timestamps",
      "stageIds": [
        "STG-RETURNS",
        "STG-SERVICE"
      ],
      "dashboardId": "DB-OPS",
      "sourceIds": [
        "SRC-034",
        "SRC-035",
        "SRC-036",
        "SRC-107",
        "SRC-112",
        "SRC-117",
        "SRC-126",
        "SRC-127",
        "SRC-128",
        "SRC-129",
        "SRC-130",
        "SRC-143",
        "SRC-144"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Operations and service",
      "journeyIds": [
        "JRN-04",
        "JRN-05",
        "JRN-16"
      ],
      "storyIds": [
        "US-038",
        "US-039",
        "US-045",
        "US-046",
        "US-049",
        "US-050",
        "US-051",
        "US-052",
        "US-056",
        "US-068"
      ],
      "capabilityIds": [
        "CAP-036",
        "CAP-037",
        "CAP-043",
        "CAP-044",
        "CAP-050",
        "CAP-051",
        "CAP-052",
        "CAP-053"
      ]
    },
    {
      "id": "KPI-013",
      "name": "Product quality escalation",
      "successFactor": "Route quality concerns promptly",
      "measures": "Share of identified product-quality and safety concerns routed to and acknowledged by the authorized quality owner within the triage interval.",
      "formula": "Identified potentially reportable or product-quality complaints routed to and acknowledged by the authorized quality owner within the approved triage interval divided by all identified applicable complaints in the period multiplied by 100.",
      "guardrail": "No automatic clinical or quality classification or case closure; track delayed, unacknowledged and misrouted complaints.",
      "dataSource": "Case; External event: TODO (quality owner acknowledgement timestamp)",
      "stageIds": [
        "STG-SERVICE"
      ],
      "dashboardId": "DB-OPS",
      "sourceIds": [
        "SRC-034",
        "SRC-036",
        "SRC-107",
        "SRC-112",
        "SRC-143"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Operations and service",
      "journeyIds": [
        "JRN-05",
        "JRN-16"
      ],
      "storyIds": [
        "US-045",
        "US-046",
        "US-051",
        "US-052",
        "US-068"
      ],
      "capabilityIds": [
        "CAP-043",
        "CAP-044",
        "CAP-052",
        "CAP-053"
      ]
    },
    {
      "id": "KPI-014",
      "name": "Billing, tax and payment exceptions",
      "successFactor": "Reconcile tax, invoices, credits and payments",
      "measures": "Share of order-linked invoice, credit and payment events with unresolved amount, currency, state or duplicate mismatch after the reconciliation window.",
      "formula": "Order-linked invoice, credit and payment events with an unresolved amount, currency, state or duplicate mismatch after the approved reconciliation window divided by all such events due for reconciliation multiplied by 100; lower is better.",
      "guardrail": "Do not remove disputes from the count, treat an authorization as settlement, or permit unapproved refunds or credits.",
      "dataSource": "Invoice; CreditMemo; Payment; OrderPaymentSummary; PaymentGatewayLog; External event: TODO (gateway settlement webhook)",
      "stageIds": [
        "STG-TAX",
        "STG-INVOICES",
        "STG-PAYMENTS"
      ],
      "dashboardId": "DB-FINANCE",
      "sourceIds": [
        "SRC-013",
        "SRC-019",
        "SRC-021",
        "SRC-022",
        "SRC-023",
        "SRC-034",
        "SRC-035",
        "SRC-036",
        "SRC-038",
        "SRC-096",
        "SRC-101",
        "SRC-102",
        "SRC-116",
        "SRC-117",
        "SRC-121",
        "SRC-122",
        "SRC-123",
        "SRC-124",
        "SRC-125",
        "SRC-126",
        "SRC-127",
        "SRC-136",
        "SRC-137"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Finance",
      "journeyIds": [
        "JRN-01",
        "JRN-02",
        "JRN-04",
        "JRN-10",
        "JRN-11"
      ],
      "storyIds": [
        "US-036",
        "US-037",
        "US-040",
        "US-041",
        "US-042",
        "US-043",
        "US-044",
        "US-054"
      ],
      "capabilityIds": [
        "CAP-034",
        "CAP-035",
        "CAP-038",
        "CAP-039",
        "CAP-040",
        "CAP-041",
        "CAP-042"
      ]
    },
    {
      "id": "KPI-015",
      "name": "Buyer data protection",
      "successFactor": "Block unauthorized access",
      "measures": "Share of required negative cross-buyer access tests that correctly deny product, price, cart, order or agent-tool access.",
      "formula": "Required executed negative cross-buyer access tests that correctly deny access divided by all required negative test cases multiplied by 100; report unexecuted tests as not demonstrated and any actual leakage as a critical incident.",
      "guardrail": "A single confirmed unauthorized disclosure or mutation blocks release even when the pass rate is high; do not reduce required coverage.",
      "dataSource": "Security test results; BuyerAccountShare; BuyerGroupShare; Setup Audit Trail; access logs TODO",
      "stageIds": [
        "STG-ACCESS",
        "STG-OPERATIONS"
      ],
      "dashboardId": "DB-TRUST",
      "sourceIds": [
        "SRC-026",
        "SRC-027",
        "SRC-032",
        "SRC-034",
        "SRC-045",
        "SRC-085",
        "SRC-086",
        "SRC-087",
        "SRC-088",
        "SRC-090",
        "SRC-098",
        "SRC-099",
        "SRC-138",
        "SRC-139",
        "SRC-140",
        "SRC-141",
        "SRC-142"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Trust and admin",
      "journeyIds": [
        "JRN-01",
        "JRN-02",
        "JRN-06",
        "JRN-08",
        "JRN-10",
        "JRN-11",
        "JRN-12",
        "JRN-17",
        "JRN-18",
        "JRN-19",
        "JRN-20",
        "JRN-21"
      ],
      "storyIds": [
        "US-004",
        "US-005",
        "US-006",
        "US-007",
        "US-008",
        "US-009",
        "US-010",
        "US-011",
        "US-012",
        "US-047",
        "US-048",
        "US-058",
        "US-059",
        "US-060",
        "US-061",
        "US-062",
        "US-063",
        "US-069",
        "US-070",
        "US-071",
        "US-072",
        "US-073",
        "US-074",
        "US-075",
        "US-076",
        "US-077",
        "US-078",
        "US-079",
        "US-080",
        "US-081",
        "US-082",
        "US-083",
        "US-084",
        "US-085",
        "US-086",
        "US-087",
        "US-088",
        "US-089",
        "US-090"
      ],
      "capabilityIds": [
        "CAP-007",
        "CAP-008",
        "CAP-009",
        "CAP-010",
        "CAP-011",
        "CAP-012",
        "CAP-013",
        "CAP-045",
        "CAP-046",
        "CAP-054",
        "CAP-055",
        "CAP-056",
        "CAP-057",
        "CAP-058",
        "CAP-059",
        "CAP-063",
        "CAP-064",
        "CAP-065",
        "CAP-066",
        "CAP-067",
        "CAP-068",
        "CAP-069",
        "CAP-070",
        "CAP-071",
        "CAP-072",
        "CAP-073",
        "CAP-074",
        "CAP-075",
        "CAP-076",
        "CAP-077",
        "CAP-078",
        "CAP-079",
        "CAP-080",
        "CAP-081",
        "CAP-082",
        "CAP-083",
        "CAP-084",
        "CAP-085",
        "CAP-086",
        "CAP-087",
        "CAP-090",
        "CAP-091"
      ]
    },
    {
      "id": "KPI-016",
      "name": "Measurement trust",
      "successFactor": "KPIs backed by verifiable evidence",
      "measures": "Share of required KPI observations with a valid authoritative source, identifiers, population, timestamps, freshness and reproducible calculation.",
      "formula": "Required KPI observations with a valid authoritative source, joins, population, timestamps, freshness and reproducible calculation divided by all KPI observations due for the period multiplied by 100; count untraceable observations as incomplete.",
      "guardrail": "Never turn missing events into zero values or synthetic demo results into production claims; baselines and targets remain TODO until approved.",
      "dataSource": "OrderSummary; OrderSummaryChangeEvent; Commerce analytics report snapshots; KPI metric definitions TODO",
      "stageIds": [
        "STG-OPERATIONS"
      ],
      "dashboardId": "DB-TRUST",
      "sourceIds": [
        "SRC-034",
        "SRC-045",
        "SRC-138",
        "SRC-139",
        "SRC-140",
        "SRC-141",
        "SRC-145",
        "SRC-146",
        "SRC-147",
        "SRC-148",
        "SRC-149"
      ],
      "baseline": "TODO",
      "target": "TODO",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "dashboardName": "Trust and admin",
      "journeyIds": [
        "JRN-10",
        "JRN-12",
        "JRN-17",
        "JRN-18",
        "JRN-19",
        "JRN-20",
        "JRN-21"
      ],
      "storyIds": [
        "US-047",
        "US-048",
        "US-058",
        "US-059",
        "US-060",
        "US-061",
        "US-062",
        "US-063",
        "US-069",
        "US-070",
        "US-071",
        "US-072",
        "US-073",
        "US-074",
        "US-075",
        "US-076",
        "US-077",
        "US-078",
        "US-079",
        "US-080",
        "US-081",
        "US-082",
        "US-083",
        "US-084",
        "US-085",
        "US-086",
        "US-087",
        "US-088",
        "US-089",
        "US-090"
      ],
      "capabilityIds": [
        "CAP-045",
        "CAP-046",
        "CAP-054",
        "CAP-055",
        "CAP-056",
        "CAP-057",
        "CAP-058",
        "CAP-059",
        "CAP-063",
        "CAP-064",
        "CAP-065",
        "CAP-066",
        "CAP-067",
        "CAP-068",
        "CAP-069",
        "CAP-070",
        "CAP-071",
        "CAP-072",
        "CAP-073",
        "CAP-074",
        "CAP-075",
        "CAP-076",
        "CAP-077",
        "CAP-078",
        "CAP-079",
        "CAP-080",
        "CAP-081",
        "CAP-082",
        "CAP-083",
        "CAP-084",
        "CAP-085",
        "CAP-086",
        "CAP-087",
        "CAP-090",
        "CAP-091"
      ]
    }
  ],
  "dashboards": [
    {
      "id": "DB-BUYER",
      "name": "Buyer experience",
      "audience": "Ecommerce lead",
      "purpose": "Track repeat ordering, buyer self-service, product findability, cart progression and checkout reliability for hospital and clinic buyers.",
      "kpiIds": [
        "KPI-001",
        "KPI-002",
        "KPI-004",
        "KPI-007",
        "KPI-008"
      ],
      "reports": "Orders by source: OrderSummary; Cart progression by stage: WebCart; Checkout reliability by session: CartCheckoutSession; Product catalog views: Product2",
      "sourceIds": [
        "SRC-145",
        "SRC-146",
        "SRC-147"
      ]
    },
    {
      "id": "DB-COMMERCIAL",
      "name": "Commercial",
      "audience": "Sales operations",
      "purpose": "Track buyer activation, contract price and discount accuracy, and quote responsiveness for commercial teams.",
      "kpiIds": [
        "KPI-003",
        "KPI-006",
        "KPI-009"
      ],
      "reports": "Buyer activation by account: BuyerAccount; Contract price decisions: PricebookEntry; Quote response times: Quote",
      "sourceIds": [
        "SRC-145",
        "SRC-146"
      ]
    },
    {
      "id": "DB-OPS",
      "name": "Operations and service",
      "audience": "Order operations and service",
      "purpose": "Track delivery reliability, order status transparency, service and return timeliness and product-quality escalation for operations and service teams.",
      "kpiIds": [
        "KPI-010",
        "KPI-011",
        "KPI-012",
        "KPI-013"
      ],
      "reports": "Fulfillment timeliness: FulfillmentOrder; Shipment status: Shipment; Returns by age: ReturnOrder; Service cases by resolution: Case",
      "sourceIds": [
        "SRC-145",
        "SRC-146",
        "SRC-147"
      ]
    },
    {
      "id": "DB-FINANCE",
      "name": "Finance",
      "audience": "Finance",
      "purpose": "Track unresolved billing, tax, invoice, credit and payment exceptions for finance teams.",
      "kpiIds": [
        "KPI-014"
      ],
      "reports": "Invoices: Invoice; Credits: CreditMemo; Payments: Payment",
      "sourceIds": [
        "SRC-145",
        "SRC-146"
      ]
    },
    {
      "id": "DB-TRUST",
      "name": "Trust and admin",
      "audience": "Commerce admin",
      "purpose": "Track catalog readiness, buyer data protection and measurement trust for commerce administrators.",
      "kpiIds": [
        "KPI-005",
        "KPI-015",
        "KPI-016"
      ],
      "reports": "Catalog readiness failures: Product2; Negative access test results: BuyerAccount; KPI evidence coverage: OrderSummary",
      "sourceIds": [
        "SRC-045",
        "SRC-146",
        "SRC-147",
        "SRC-149"
      ]
    }
  ],
  "coverage": [
    {
      "capabilityId": "CAP-005",
      "name": "Prepare a valid shopping cart",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-001",
      "storyIds": [
        "US-001",
        "US-002"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-006",
      "name": "Submit a purchase-order checkout",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-001",
      "storyIds": [
        "US-003"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-007",
      "name": "Enable buyer accounts",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "storyIds": [
        "US-004"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-008",
      "name": "Manage buyer group store access",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "storyIds": [
        "US-005"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-009",
      "name": "Buyer self-registration",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "storyIds": [
        "US-009"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-010",
      "name": "Guest browsing and guest checkout",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "storyIds": [
        "US-010"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-011",
      "name": "Buyer profile and address self-service",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "storyIds": [
        "US-006",
        "US-007",
        "US-008"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-012",
      "name": "Buyer login and password management",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "storyIds": [
        "US-011"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-013",
      "name": "External account switching for buyer managers",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-003",
      "storyIds": [
        "US-012"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-014",
      "name": "Manage product catalog and categories",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-013"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-015",
      "name": "Search and browse products",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-014"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-016",
      "name": "View product details and variations",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-015"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-017",
      "name": "Sell product bundles, sets and configurable products",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-016"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-018",
      "name": "Manage wishlists and saved lists",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-017"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-019",
      "name": "Apply price books and buyer-group pricing",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-018"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-020",
      "name": "Configure tiered and volume pricing",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-019"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-021",
      "name": "Apply contract and advanced pricing",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-020"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-022",
      "name": "Create and apply promotions",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-021"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-023",
      "name": "Apply coupons and cart price adjustments",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-022"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-024",
      "name": "Submit a request for quote",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-023"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-025",
      "name": "Review and manage buyer quotes",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-024",
        "US-055"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-026",
      "name": "Accept, renegotiate or decline a quote",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-025"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-027",
      "name": "Create and manage order summaries after checkout",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-030"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-028",
      "name": "Review order history and reorder items",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-031"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-030",
      "name": "Manage subscription products",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-033"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-031",
      "name": "Create fulfillment orders and allocate inventory",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-034"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-032",
      "name": "Manage shipments and delivery tracking",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-035"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-033",
      "name": "Configure shipping methods and split shipment",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-029",
        "US-053"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-034",
      "name": "Calculate tax in cart and checkout",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-036"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-035",
      "name": "Record tax on orders, fulfillment and returns",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-037"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-036",
      "name": "Cancel order items before fulfillment",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-038"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-037",
      "name": "Create and manage return orders",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-039",
        "US-056"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-038",
      "name": "Generate invoices and invoice lines",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-040"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-039",
      "name": "Issue credit memos and apply credits",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-041"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-040",
      "name": "Configure payment methods at checkout",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-042"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-041",
      "name": "Authorize, capture and refund payments",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-043",
        "US-054"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-042",
      "name": "Process asynchronous payments and failures",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-044"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-043",
      "name": "Manage post-order cases for buyer issues",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-045",
        "US-068"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-044",
      "name": "Track assets, warranties and service entitlements",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-046"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-045",
      "name": "Monitor asynchronous order processing and exceptions",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-047"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-046",
      "name": "Audit order and setup changes with events and logs",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-048"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-047",
      "name": "Manage saved carts and cart sharing",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-026"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-048",
      "name": "Quick order entry",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-027"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-049",
      "name": "Save and reuse order templates",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-028"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-050",
      "name": "Exchange order items before or after fulfillment",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-049"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-051",
      "name": "Reship missing or lost order items",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-050"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-052",
      "name": "Apply post-order discounts and price adjustments",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-051"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-053",
      "name": "Place assisted orders on behalf of a buyer",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-052"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-054",
      "name": "Install Commerce Analytics dashboards and reports",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-058"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-055",
      "name": "Interpret Commerce Analytics business, order and promotion dashboards",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-059"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-056",
      "name": "Interpret revenue, payments and finance dashboards",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-060"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-057",
      "name": "Set up Data 360 for B2B Commerce and install Intelligence Analytics",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-061"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-058",
      "name": "View Advanced Insights Overview and Shopper Intelligence dashboards",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-062"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-059",
      "name": "View Inventory, Product and Search Intelligence dashboards",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-063"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-060",
      "name": "Discover products with the guided shopping agent",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-064"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-061",
      "name": "Reorder past orders into the cart with the guided shopping agent",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-066",
        "US-075"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-062",
      "name": "Look up order status with the guided shopping agent",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-067"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-063",
      "name": "Create a guided shopping agent for a B2B store",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-078"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-064",
      "name": "Author subagents with instructions and actions",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-079"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-065",
      "name": "Control Agent Script flow and subagent transitions",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-079"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-066",
      "name": "Create custom agent actions with Flow, Apex or prompts",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-068",
        "US-075"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-067",
      "name": "Connect agent actions to external services or MuleSoft APIs",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-080"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-068",
      "name": "Enhance agent action responses with custom UI and citations",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-081"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-069",
      "name": "Use standard agent actions",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-082"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-070",
      "name": "Require user confirmation before agent actions change records",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-068",
        "US-076"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-071",
      "name": "Apply Einstein Trust Layer and Agentforce guardrails",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-083"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-072",
      "name": "Test agents and prompt templates in Agentforce Testing Center",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-084"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-073",
      "name": "Monitor agent performance with Agentforce Observability",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-085"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-074",
      "name": "Create and ground prompt templates in Prompt Builder",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-075"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-075",
      "name": "Connect and ingest data into Data 360",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-069",
        "US-077"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-076",
      "name": "Integrate and query Data 360 with APIs and SDKs",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-086"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-077",
      "name": "Model and customize data with Data 360 DMOs",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-069"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-078",
      "name": "Unify profiles with Data 360 identity resolution",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-069"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-079",
      "name": "Define calculated, streaming and real-time insights",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-071"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-080",
      "name": "Create and activate Data 360 segments",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-087"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-081",
      "name": "Create, connect and activate predictive models",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-073"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-082",
      "name": "Consume predictions, prescriptions and top predictors",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-073"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-083",
      "name": "Trigger flows from Data 360 data changes",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-074"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-084",
      "name": "Send Data 360 events to targets with data actions",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-077"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-085",
      "name": "Package and deploy Data 360 metadata with data kits",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-088"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-086",
      "name": "Build Tableau Next analytics on Data 360",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-072"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-087",
      "name": "Track Data 360 credit consumption",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-089"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-088",
      "name": "Enable Commerce Einstein for storefront personalization",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-065"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-089",
      "name": "Show product recommendations on B2B store pages",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-065"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-090",
      "name": "Generate account briefs and interaction summaries with Agentforce Account Management",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-070"
      ],
      "gapFlag": false,
      "gapReasons": []
    },
    {
      "capabilityId": "CAP-091",
      "name": "Suggest and apply account field updates with Agentforce Account Management",
      "disposition": "In scope",
      "reason": "",
      "decisionId": "DEC-004",
      "storyIds": [
        "US-090"
      ],
      "gapFlag": false,
      "gapReasons": []
    }
  ],
  "journeys": [
    {
      "id": "JRN-01",
      "name": "Store setup",
      "personaId": "PER-ADMIN",
      "narrative": "An administrator enables the buyer account, links the buyer group to the store, publishes the catalog and sets prices, promotions, shipping, tax and payment, leaving the store ready for a buyer to order.",
      "storyIds": [
        "US-004",
        "US-005",
        "US-013",
        "US-018",
        "US-019",
        "US-020",
        "US-021",
        "US-029",
        "US-036",
        "US-042"
      ],
      "demoScenario": "A commerce administrator enables a hospital account as a buyer and a contact as a customer user, associates the account buyer group with the store, assigns products to catalog categories, sets price books and a contract price, and configures a promotion, shipping profile, tax and payment method for checkout.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 13,
      "stageIds": [
        "STG-ACCESS",
        "STG-CATALOG",
        "STG-PRICING",
        "STG-PROMOTIONS",
        "STG-CART",
        "STG-TAX",
        "STG-PAYMENTS"
      ]
    },
    {
      "id": "JRN-02",
      "name": "Buy to pay",
      "personaId": "PER-BUYER",
      "narrative": "A signed in buyer finds a product, builds a cart with a coupon, submits checkout, and the order is fulfilled, shipped, invoiced and paid; the buyer then reviews and reorders.",
      "storyIds": [
        "US-011",
        "US-014",
        "US-015",
        "US-018",
        "US-001",
        "US-002",
        "US-022",
        "US-021",
        "US-053",
        "US-036",
        "US-042",
        "US-003",
        "US-030",
        "US-037",
        "US-034",
        "US-035",
        "US-040",
        "US-043",
        "US-031"
      ],
      "demoScenario": "A signed-in hospital buyer browses and searches permitted products, views product details and a resolved price, selects a permitted quantity, reviews the cart with a coupon and eligible promotion, chooses shipping, sees tax, submits a purchase-order checkout and sees the order summary, shipment and invoice; the buyer later reviews order history and reorders.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 21,
      "stageIds": [
        "STG-ACCESS",
        "STG-CATALOG",
        "STG-PRICING",
        "STG-CART",
        "STG-PROMOTIONS",
        "STG-TAX",
        "STG-PAYMENTS",
        "STG-ORDERCAPTURE",
        "STG-FULFILLMENT",
        "STG-INVOICES"
      ]
    },
    {
      "id": "JRN-03",
      "name": "Quote to order",
      "personaId": "PER-BUYER",
      "narrative": "A buyer requests a quote from the cart, reviews it once approved, accepts it into the cart at the approved prices and checks out.",
      "storyIds": [
        "US-023",
        "US-055",
        "US-024",
        "US-025",
        "US-003",
        "US-030"
      ],
      "demoScenario": "A buyer requests a quote from the cart, the seller reviews and approves the quote, and the buyer reviews the quote details, requests renegotiation or accepts the approved quote into the cart at approved prices before submitting a purchase-order checkout and creating an order summary.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 6,
      "stageIds": [
        "STG-QUOTES",
        "STG-CART",
        "STG-ORDERCAPTURE"
      ]
    },
    {
      "id": "JRN-04",
      "name": "Cancel, return and refund",
      "personaId": "PER-SERVICE",
      "narrative": "Service cancels an unshipped item, then returns a delivered item; finance issues the credit memo and refund. Separate eligible items exercise an uneven exchange and a reship.",
      "storyIds": [
        "US-038",
        "US-037",
        "US-056",
        "US-039",
        "US-041",
        "US-043",
        "US-049",
        "US-050"
      ],
      "demoScenario": "A buyer cancels an eligible item before shipment and later starts a return for a delivered item; service creates and closes a return order, a credit memo is generated and a refund request is sent to the payment provider, and service can process an exchange or reshipment for eligible items.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 10,
      "stageIds": [
        "STG-RETURNS",
        "STG-TAX",
        "STG-INVOICES",
        "STG-PAYMENTS"
      ]
    },
    {
      "id": "JRN-05",
      "name": "Service",
      "personaId": "PER-SERVICE",
      "narrative": "Service logs a case for a buyer issue, checks warranty coverage, applies a goodwill discount, places an assisted order with a payment link and closes the case.",
      "storyIds": [
        "US-045",
        "US-046",
        "US-051",
        "US-052"
      ],
      "demoScenario": "A buyer opens a post-order case for a damaged product; service links it to the buyer account and contact, checks asset warranty and support coverage, applies a post-order discount through change orders, places an order on behalf of the buyer with a payment link, and closes the solved case with a contact notification.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 8,
      "stageIds": [
        "STG-SERVICE"
      ]
    },
    {
      "id": "JRN-06",
      "name": "Guest to registered buyer",
      "personaId": "PER-BUYER",
      "narrative": "A visitor browses and places an order as a guest, then registers, signs in with the guest cart kept, maintains profile and saved addresses, and requests a password reset.",
      "storyIds": [
        "US-010",
        "US-009",
        "US-011",
        "US-006",
        "US-007",
        "US-008"
      ],
      "demoScenario": "",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 11,
      "stageIds": [
        "STG-ACCESS"
      ]
    },
    {
      "id": "JRN-07",
      "name": "Faster repeat ordering",
      "personaId": "PER-BUYER",
      "narrative": "A buyer saves favorites, adds products in bulk, saves and shares carts and templates, and checks out from a template.",
      "storyIds": [
        "US-017",
        "US-016",
        "US-027",
        "US-026",
        "US-028",
        "US-003"
      ],
      "demoScenario": "A buyer saves products to a wishlist, adds products from a bundle, set or Quick Order, saves and shares a cart, saves a cart as an order template and adds the template back to the cart before submitting a purchase-order checkout.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 9,
      "stageIds": [
        "STG-CATALOG",
        "STG-CART"
      ]
    },
    {
      "id": "JRN-08",
      "name": "Buy for a managed account",
      "personaId": "PER-BUYER",
      "narrative": "A buyer manager switches to an external managed account, orders for it and sees the order in that account's history.",
      "storyIds": [
        "US-012",
        "US-031"
      ],
      "demoScenario": "A buyer manager switches the store context to an external managed account, places an order for that account, and sees the order in that managed account order history.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 2,
      "stageIds": [
        "STG-ACCESS",
        "STG-ORDERCAPTURE"
      ]
    },
    {
      "id": "JRN-09",
      "name": "Subscription lifecycle",
      "personaId": "PER-BUYER",
      "narrative": "A buyer reviews subscription products and terms, sees the amendment history and cancels an active subscription.",
      "storyIds": [
        "US-033"
      ],
      "demoScenario": "",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 3,
      "stageIds": [
        "STG-ORDERCAPTURE"
      ]
    },
    {
      "id": "JRN-10",
      "name": "Order exceptions and audit",
      "personaId": "PER-ADMIN",
      "narrative": "An administrator handles a pending or failed payment, records and retriggers a failed order operation, releases reservations and audits the changes.",
      "storyIds": [
        "US-044",
        "US-047",
        "US-048"
      ],
      "demoScenario": "A buyer checkout payment is polled while pending and a gateway error is recorded; operations records and retriggers a failed order placement process exception, releases reserved items, and audits the change event, order status change and change order in logs.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 8,
      "stageIds": [
        "STG-PAYMENTS",
        "STG-OPERATIONS"
      ]
    },
    {
      "id": "JRN-11",
      "name": "Buy with card",
      "personaId": "PER-BUYER",
      "narrative": "A signed-in buyer builds a cart, chooses a shipping address and delivery method, pays by card at checkout and receives an order summary.",
      "storyIds": [
        "US-011",
        "US-002",
        "US-053",
        "US-054",
        "US-030"
      ],
      "demoScenario": "A signed-in buyer reviews cart lines, chooses a shipping address and delivery method, selects card payment and pays by card at checkout; the card payment is accepted and an order summary is created.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 6,
      "stageIds": [
        "STG-ACCESS",
        "STG-CART",
        "STG-PAYMENTS",
        "STG-ORDERCAPTURE"
      ]
    },
    {
      "id": "JRN-12",
      "name": "Monitor commerce performance",
      "personaId": "PER-ADMIN",
      "narrative": "An administrator installs and reviews the standard Commerce Analytics dashboards, sets up Data 360 and installs Intelligence Analytics dashboards, then uses the Data 360 powered dashboards to monitor store performance; finance reviews the payments and finance dashboards.",
      "storyIds": [
        "US-058",
        "US-059",
        "US-060",
        "US-061",
        "US-062",
        "US-063"
      ],
      "demoScenario": "An administrator installs Commerce Analytics dashboards, opens Business Overview and uses Report Viewer, reviews Commerce Orders, Promotions, Payments and Finance dashboards, sets up Data 360 and installs Intelligence Analytics, then views Advanced Insights Overview, Shopper, Inventory, Product and Search Intelligence dashboards.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 6,
      "stageIds": [
        "STG-OPERATIONS"
      ]
    },
    {
      "id": "JRN-13",
      "name": "Find a product with the store agent",
      "personaId": "PER-BUYER",
      "narrative": "A buyer asks the Guided Shopping Agent in the messaging channel to find a product and view product details, while a commerce administrator enables Commerce Einstein and adds product recommendations to store pages.",
      "storyIds": [
        "US-064",
        "US-065"
      ],
      "demoScenario": "A fictional hospital buyer at ABC Med asks the Guided Shopping Agent in the store messaging channel for a product and opens the returned product detail; the store page shows a Product Recommendations carousel from the configured source.",
      "journeyType": "ai",
      "trigger": "buyer asks the agent",
      "predictionSource": "none",
      "thresholdOwner": "none",
      "humanCheck": "buyer chooses the product",
      "fallback": "GAP: SRC-150 to SRC-152 do not describe a fallback when the agent cannot find a product",
      "feedbackMeasure": "GAP: no existing KPI measures product discovery in a guided shopping agent conversation",
      "stepCount": 2,
      "stageIds": [
        "STG-CATALOG"
      ]
    },
    {
      "id": "JRN-14",
      "name": "Reorder with the store agent",
      "personaId": "PER-BUYER",
      "narrative": "A buyer asks the Guided Shopping Agent to reorder a previous order, reviews the returned cart and checks out through standard checkout.",
      "storyIds": [
        "US-066"
      ],
      "demoScenario": "A fictional hospital buyer at ABC Med asks the Guided Shopping Agent to reorder a previous order, reviews the returned cart and checks out; a product that is not a simple product is not added to the cart.",
      "journeyType": "ai",
      "trigger": "buyer asks the agent to reorder a previous order",
      "predictionSource": "none",
      "thresholdOwner": "none",
      "humanCheck": "buyer reviews the returned cart and checks out",
      "fallback": "US-066-AC-03 case: a product that is not a simple product is not added to the cart",
      "feedbackMeasure": "KPI-001",
      "stepCount": 1,
      "stageIds": [
        "STG-CART"
      ]
    },
    {
      "id": "JRN-15",
      "name": "Check an order with the store agent",
      "personaId": "PER-BUYER",
      "narrative": "A buyer asks the Guided Shopping Agent for an existing order's status and opens the returned order URL.",
      "storyIds": [
        "US-067"
      ],
      "demoScenario": "A fictional hospital buyer at ABC Med asks the Guided Shopping Agent for the status of an existing order, receives the order status and opens the returned order URL.",
      "journeyType": "ai",
      "trigger": "buyer asks the agent for the status of an existing order",
      "predictionSource": "none",
      "thresholdOwner": "none",
      "humanCheck": "buyer opens the order page",
      "fallback": "GAP: SRC-150 to SRC-152 do not describe a fallback when the agent cannot look up an order",
      "feedbackMeasure": "KPI-011",
      "stepCount": 1,
      "stageIds": [
        "STG-ORDERCAPTURE"
      ]
    },
    {
      "id": "JRN-16",
      "name": "Report an order problem with the store agent",
      "personaId": "PER-BUYER",
      "narrative": "A buyer reports an order problem to the Guided Shopping Agent, confirms the proposed action and the agent creates a case linked to the buyer and order.",
      "storyIds": [
        "US-068"
      ],
      "demoScenario": "A fictional clinic buyer at ABC Med reports a damaged product to the agent, confirms the proposed action, and the agent creates a case linked to the buyer and order.",
      "journeyType": "ai",
      "trigger": "buyer reports an order problem to the agent",
      "predictionSource": "none",
      "thresholdOwner": "none",
      "humanCheck": "buyer confirms before the case is created",
      "fallback": "GAP: buyer response after case creation pending DEC-020",
      "feedbackMeasure": "KPI-012",
      "stepCount": 1,
      "stageIds": [
        "STG-SERVICE"
      ]
    },
    {
      "id": "JRN-17",
      "name": "Review account health",
      "personaId": "PER-REP",
      "narrative": "An account rep reviews account health from Data 360 unified accounts, a reorder cadence calculated insight and an account brief, and accepts, edits or declines suggested account field updates.",
      "storyIds": [
        "US-069",
        "US-071",
        "US-070",
        "US-090"
      ],
      "demoScenario": "At ABC Med, an account rep reviews an account brief built from unified Data 360 account data and a reorder cadence calculated insight, then accepts, edits or declines a suggested account field update in the Account Intelligence view.",
      "journeyType": "ai",
      "trigger": "rep requests an account brief for the account",
      "predictionSource": "none",
      "thresholdOwner": "none",
      "humanCheck": "rep accepts, edits or declines suggested field updates",
      "fallback": "GAP: cited sources do not describe a fallback when account health data is unavailable",
      "feedbackMeasure": "GAP: no existing KPI measures account health review",
      "stepCount": 4,
      "stageIds": [
        "STG-OPERATIONS"
      ]
    },
    {
      "id": "JRN-18",
      "name": "Review territory exceptions",
      "personaId": "PER-MANAGER",
      "narrative": "A sales manager reviews territory exceptions in a Tableau Next dashboard built on Data 360 and asks questions with conversational analytics.",
      "storyIds": [
        "US-072"
      ],
      "demoScenario": "At ABC Med, a sales manager opens a Tableau Next dashboard built on Data 360 to review territory exceptions and asks a question with conversational analytics.",
      "journeyType": "ai",
      "trigger": "manager opens a Tableau Next dashboard built on Data 360",
      "predictionSource": "none",
      "thresholdOwner": "none",
      "humanCheck": "manager reviews the dashboard output",
      "fallback": "GAP: cited sources do not describe a fallback when a territory exception dashboard is unavailable",
      "feedbackMeasure": "GAP: no existing KPI measures territory exception review",
      "stepCount": 1,
      "stageIds": [
        "STG-OPERATIONS"
      ]
    },
    {
      "id": "JRN-19",
      "name": "Predicted reorder",
      "personaId": "PER-REP",
      "narrative": "Data 360 predictive model output, a Data 360 triggered flow, a prompt template, a rep confirmation and data actions support a predicted reorder follow-up.",
      "storyIds": [
        "US-073",
        "US-074",
        "US-075",
        "US-076",
        "US-077"
      ],
      "demoScenario": "A Data 360 record change for a fictional hospital account at ABC Med meets the flow start conditions and triggers the predicted reorder follow-up; the account rep confirms before any record change and follow-up outcome records are ingested back into Data 360.",
      "journeyType": "ai",
      "trigger": "Data 360 record change meets flow start conditions",
      "predictionSource": "Data 360 predictive model (US-073)",
      "thresholdOwner": "DEC-021",
      "humanCheck": "rep confirms before any record change (US-076)",
      "fallback": "GAP: no cited source describes a fallback when a record change does not meet the flow start conditions",
      "feedbackMeasure": "outcome records ingested back (US-077)",
      "stepCount": 5,
      "stageIds": [
        "STG-OPERATIONS"
      ]
    },
    {
      "id": "JRN-20",
      "name": "Set up the store agent",
      "personaId": "PER-ADMIN",
      "narrative": "A commerce administrator creates the Guided Shopping Agent for a B2B store, authors subagents and actions, applies guardrails, tests in a sandbox and monitors agent performance.",
      "storyIds": [
        "US-078",
        "US-079",
        "US-080",
        "US-081",
        "US-082",
        "US-083",
        "US-084",
        "US-085"
      ],
      "demoScenario": "At ABC Med, a commerce administrator creates the Guided Shopping Agent for the B2B store from the template, configures subagents, actions and guardrails, runs a batch test in a sandbox and monitors sessions.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 8,
      "stageIds": [
        "STG-OPERATIONS"
      ]
    },
    {
      "id": "JRN-21",
      "name": "Set up and run Data 360",
      "personaId": "PER-ADMIN",
      "narrative": "An operations administrator integrates and queries Data 360, creates and activates segments, deploys metadata with data kits and tracks credit consumption.",
      "storyIds": [
        "US-086",
        "US-087",
        "US-088",
        "US-089"
      ],
      "demoScenario": "At ABC Med, an operations administrator queries Data 360 through the API, creates and publishes a segment, deploys data kit components and reviews Data 360 usage in Digital Wallet.",
      "journeyType": "regular",
      "trigger": "",
      "predictionSource": "",
      "thresholdOwner": "",
      "humanCheck": "",
      "fallback": "",
      "feedbackMeasure": "",
      "stepCount": 4,
      "stageIds": [
        "STG-OPERATIONS"
      ]
    }
  ],
  "journeySteps": [
    {
      "journeyId": "JRN-01",
      "stepNo": 1,
      "stageId": "STG-ACCESS",
      "storyId": "US-004",
      "acId": "US-004-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "buyer account"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 2,
      "stageId": "STG-ACCESS",
      "storyId": "US-004",
      "acId": "US-004-AC-03",
      "personaId": "PER-ADMIN",
      "handoff": "buyer user"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 3,
      "stageId": "STG-ACCESS",
      "storyId": "US-005",
      "acId": "US-005-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "buyer group membership"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 4,
      "stageId": "STG-ACCESS",
      "storyId": "US-005",
      "acId": "US-005-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "store to buyer group link"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 5,
      "stageId": "STG-CATALOG",
      "storyId": "US-013",
      "acId": "US-013-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "catalog on store"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 6,
      "stageId": "STG-CATALOG",
      "storyId": "US-013",
      "acId": "US-013-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "categorized products"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 7,
      "stageId": "STG-PRICING",
      "storyId": "US-018",
      "acId": "US-018-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "price books"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 8,
      "stageId": "STG-PRICING",
      "storyId": "US-019",
      "acId": "US-019-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "tier adjustment"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 9,
      "stageId": "STG-PRICING",
      "storyId": "US-020",
      "acId": "US-020-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "contract price"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 10,
      "stageId": "STG-PROMOTIONS",
      "storyId": "US-021",
      "acId": "US-021-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "promotion"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 11,
      "stageId": "STG-CART",
      "storyId": "US-029",
      "acId": "US-029-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "shipping profile"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 12,
      "stageId": "STG-TAX",
      "storyId": "US-036",
      "acId": "US-036-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "tax calculation"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": 13,
      "stageId": "STG-PAYMENTS",
      "storyId": "US-042",
      "acId": "US-042-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "payment gateway"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 1,
      "stageId": "STG-ACCESS",
      "storyId": "US-011",
      "acId": "US-011-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "buyer session"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 2,
      "stageId": "STG-CATALOG",
      "storyId": "US-014",
      "acId": "US-014-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "category product list"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 3,
      "stageId": "STG-CATALOG",
      "storyId": "US-015",
      "acId": "US-015-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "product detail"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 4,
      "stageId": "STG-PRICING",
      "storyId": "US-018",
      "acId": "US-018-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "resolved buyer price"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 5,
      "stageId": "STG-CART",
      "storyId": "US-001",
      "acId": "US-001-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "valid quantity"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 6,
      "stageId": "STG-CART",
      "storyId": "US-002",
      "acId": "US-002-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "cart"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 7,
      "stageId": "STG-PROMOTIONS",
      "storyId": "US-022",
      "acId": "US-022-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "coupon adjustment"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 8,
      "stageId": "STG-PROMOTIONS",
      "storyId": "US-021",
      "acId": "US-021-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "promotion discount"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 9,
      "stageId": "STG-CART",
      "storyId": "US-053",
      "acId": "US-053-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "delivery address and method"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 10,
      "stageId": "STG-TAX",
      "storyId": "US-036",
      "acId": "US-036-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "cart tax"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 11,
      "stageId": "STG-PAYMENTS",
      "storyId": "US-042",
      "acId": "US-042-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "payment method choice"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 12,
      "stageId": "STG-CART",
      "storyId": "US-003",
      "acId": "US-003-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "order number"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 13,
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-030",
      "acId": "US-030-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "order summary id"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 14,
      "stageId": "STG-TAX",
      "storyId": "US-037",
      "acId": "US-037-AC-01",
      "personaId": "PER-FINANCE",
      "handoff": "order line tax"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 15,
      "stageId": "STG-FULFILLMENT",
      "storyId": "US-034",
      "acId": "US-034-AC-01",
      "personaId": "PER-INVENTORY",
      "handoff": "fulfillment order id"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 16,
      "stageId": "STG-FULFILLMENT",
      "storyId": "US-035",
      "acId": "US-035-AC-01",
      "personaId": "PER-INVENTORY",
      "handoff": "shipment id"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 17,
      "stageId": "STG-FULFILLMENT",
      "storyId": "US-035",
      "acId": "US-035-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "shipment status"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 18,
      "stageId": "STG-INVOICES",
      "storyId": "US-040",
      "acId": "US-040-AC-01",
      "personaId": "PER-FINANCE",
      "handoff": "invoice id"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 19,
      "stageId": "STG-PAYMENTS",
      "storyId": "US-043",
      "acId": "US-043-AC-04",
      "personaId": "PER-FINANCE",
      "handoff": "funds applied"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 20,
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-031",
      "acId": "US-031-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "order detail view"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": 21,
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-031",
      "acId": "US-031-AC-04",
      "personaId": "PER-BUYER",
      "handoff": "reorder cart"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": 1,
      "stageId": "STG-QUOTES",
      "storyId": "US-023",
      "acId": "US-023-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "quote id"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": 2,
      "stageId": "STG-QUOTES",
      "storyId": "US-055",
      "acId": "US-055-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "approved quote"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": 3,
      "stageId": "STG-QUOTES",
      "storyId": "US-024",
      "acId": "US-024-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "quote detail"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": 4,
      "stageId": "STG-QUOTES",
      "storyId": "US-025",
      "acId": "US-025-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "cart at approved prices"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": 5,
      "stageId": "STG-CART",
      "storyId": "US-003",
      "acId": "US-003-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "order number"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": 6,
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-030",
      "acId": "US-030-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "order summary id"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": 1,
      "stageId": "STG-RETURNS",
      "storyId": "US-038",
      "acId": "US-038-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "change order"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": 2,
      "stageId": "STG-TAX",
      "storyId": "US-037",
      "acId": "US-037-AC-04",
      "personaId": "PER-FINANCE",
      "handoff": "tax reversal"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": 3,
      "stageId": "STG-RETURNS",
      "storyId": "US-056",
      "acId": "US-056-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "return request"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": 4,
      "stageId": "STG-RETURNS",
      "storyId": "US-039",
      "acId": "US-039-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "return order id"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": 5,
      "stageId": "STG-RETURNS",
      "storyId": "US-039",
      "acId": "US-039-AC-04",
      "personaId": "PER-SERVICE",
      "handoff": "closed return"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": 6,
      "stageId": "STG-INVOICES",
      "storyId": "US-041",
      "acId": "US-041-AC-01",
      "personaId": "PER-FINANCE",
      "handoff": "credit memo id"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": 7,
      "stageId": "STG-INVOICES",
      "storyId": "US-041",
      "acId": "US-041-AC-02",
      "personaId": "PER-FINANCE",
      "handoff": "credit memo detail"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": 8,
      "stageId": "STG-PAYMENTS",
      "storyId": "US-043",
      "acId": "US-043-AC-05",
      "personaId": "PER-FINANCE",
      "handoff": "refund request"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": 9,
      "stageId": "STG-RETURNS",
      "storyId": "US-049",
      "acId": "US-049-AC-02",
      "personaId": "PER-SERVICE",
      "handoff": "exchange return order"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": 10,
      "stageId": "STG-RETURNS",
      "storyId": "US-050",
      "acId": "US-050-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "reship fulfillment order"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": 1,
      "stageId": "STG-SERVICE",
      "storyId": "US-045",
      "acId": "US-045-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "case id"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": 2,
      "stageId": "STG-SERVICE",
      "storyId": "US-046",
      "acId": "US-046-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "asset warranty"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": 3,
      "stageId": "STG-SERVICE",
      "storyId": "US-046",
      "acId": "US-046-AC-02",
      "personaId": "PER-SERVICE",
      "handoff": "coverage"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": 4,
      "stageId": "STG-SERVICE",
      "storyId": "US-051",
      "acId": "US-051-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "item discount"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": 5,
      "stageId": "STG-SERVICE",
      "storyId": "US-051",
      "acId": "US-051-AC-02",
      "personaId": "PER-SERVICE",
      "handoff": "change order"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": 6,
      "stageId": "STG-SERVICE",
      "storyId": "US-052",
      "acId": "US-052-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "assisted order"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": 7,
      "stageId": "STG-SERVICE",
      "storyId": "US-052",
      "acId": "US-052-AC-02",
      "personaId": "PER-SERVICE",
      "handoff": "payment link"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": 8,
      "stageId": "STG-SERVICE",
      "storyId": "US-045",
      "acId": "US-045-AC-03",
      "personaId": "PER-SERVICE",
      "handoff": "closed case"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": 1,
      "stageId": "STG-ACCESS",
      "storyId": "US-010",
      "acId": "US-010-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "guest session"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": 2,
      "stageId": "STG-ACCESS",
      "storyId": "US-010",
      "acId": "US-010-AC-04",
      "personaId": "PER-BUYER",
      "handoff": "guest order confirmation"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": 3,
      "stageId": "STG-ACCESS",
      "storyId": "US-009",
      "acId": "US-009-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "new buyer account"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": 4,
      "stageId": "STG-ACCESS",
      "storyId": "US-011",
      "acId": "US-011-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "buyer session"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": 5,
      "stageId": "STG-ACCESS",
      "storyId": "US-010",
      "acId": "US-010-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "cart kept after sign in"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": 6,
      "stageId": "STG-ACCESS",
      "storyId": "US-006",
      "acId": "US-006-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "profile"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": 7,
      "stageId": "STG-ACCESS",
      "storyId": "US-006",
      "acId": "US-006-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "new password"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": 8,
      "stageId": "STG-ACCESS",
      "storyId": "US-007",
      "acId": "US-007-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "saved address"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": 9,
      "stageId": "STG-ACCESS",
      "storyId": "US-007",
      "acId": "US-007-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "edited address"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": 10,
      "stageId": "STG-ACCESS",
      "storyId": "US-008",
      "acId": "US-008-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "address removed"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": 11,
      "stageId": "STG-ACCESS",
      "storyId": "US-011",
      "acId": "US-011-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "reset request"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": 1,
      "stageId": "STG-CATALOG",
      "storyId": "US-017",
      "acId": "US-017-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "wishlist item"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": 2,
      "stageId": "STG-CATALOG",
      "storyId": "US-016",
      "acId": "US-016-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "bundle shown"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": 3,
      "stageId": "STG-CATALOG",
      "storyId": "US-016",
      "acId": "US-016-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "set items in cart"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": 4,
      "stageId": "STG-CART",
      "storyId": "US-027",
      "acId": "US-027-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "quick order lines"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": 5,
      "stageId": "STG-CART",
      "storyId": "US-026",
      "acId": "US-026-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "saved cart"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": 6,
      "stageId": "STG-CART",
      "storyId": "US-026",
      "acId": "US-026-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "shared cart"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": 7,
      "stageId": "STG-CART",
      "storyId": "US-028",
      "acId": "US-028-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "order template"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": 8,
      "stageId": "STG-CART",
      "storyId": "US-028",
      "acId": "US-028-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "template items in cart"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": 9,
      "stageId": "STG-CART",
      "storyId": "US-003",
      "acId": "US-003-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "order number"
    },
    {
      "journeyId": "JRN-08",
      "stepNo": 1,
      "stageId": "STG-ACCESS",
      "storyId": "US-012",
      "acId": "US-012-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "order for managed account"
    },
    {
      "journeyId": "JRN-08",
      "stepNo": 2,
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-031",
      "acId": "US-031-AC-05",
      "personaId": "PER-BUYER",
      "handoff": "order in history"
    },
    {
      "journeyId": "JRN-09",
      "stepNo": 1,
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-033",
      "acId": "US-033-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "subscription terms"
    },
    {
      "journeyId": "JRN-09",
      "stepNo": 2,
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-033",
      "acId": "US-033-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "amendment history"
    },
    {
      "journeyId": "JRN-09",
      "stepNo": 3,
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-033",
      "acId": "US-033-AC-04",
      "personaId": "PER-BUYER",
      "handoff": "cancelled subscription"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": 1,
      "stageId": "STG-PAYMENTS",
      "storyId": "US-044",
      "acId": "US-044-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "payment status"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": 2,
      "stageId": "STG-PAYMENTS",
      "storyId": "US-044",
      "acId": "US-044-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "payment failure record"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": 3,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-047",
      "acId": "US-047-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "process exception"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": 4,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-047",
      "acId": "US-047-AC-03",
      "personaId": "PER-ADMIN",
      "handoff": "released reservations"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": 5,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-047",
      "acId": "US-047-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "retriggered placement"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": 6,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-048",
      "acId": "US-048-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "change event"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": 7,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-048",
      "acId": "US-048-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "status change event"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": 8,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-048",
      "acId": "US-048-AC-04",
      "personaId": "PER-ADMIN",
      "handoff": "change order"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": 1,
      "stageId": "STG-ACCESS",
      "storyId": "US-011",
      "acId": "US-011-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "buyer session"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": 2,
      "stageId": "STG-CART",
      "storyId": "US-002",
      "acId": "US-002-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "cart"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": 3,
      "stageId": "STG-CART",
      "storyId": "US-053",
      "acId": "US-053-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "delivery address and method"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": 4,
      "stageId": "STG-PAYMENTS",
      "storyId": "US-054",
      "acId": "US-054-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "card payment option"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": 5,
      "stageId": "STG-PAYMENTS",
      "storyId": "US-054",
      "acId": "US-054-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "card payment"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": 6,
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-030",
      "acId": "US-030-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "order summary id"
    },
    {
      "journeyId": "JRN-12",
      "stepNo": 1,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-058",
      "acId": "US-058-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "installed Commerce Analytics dashboards"
    },
    {
      "journeyId": "JRN-12",
      "stepNo": 2,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-059",
      "acId": "US-059-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "orders dashboard review"
    },
    {
      "journeyId": "JRN-12",
      "stepNo": 3,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-060",
      "acId": "US-060-AC-01",
      "personaId": "PER-FINANCE",
      "handoff": "finance dashboard review"
    },
    {
      "journeyId": "JRN-12",
      "stepNo": 4,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-061",
      "acId": "US-061-AC-04",
      "personaId": "PER-ADMIN",
      "handoff": "installed Intelligence Analytics dashboards"
    },
    {
      "journeyId": "JRN-12",
      "stepNo": 5,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-062",
      "acId": "US-062-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "advanced insights review"
    },
    {
      "journeyId": "JRN-12",
      "stepNo": 6,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-063",
      "acId": "US-063-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "intelligence dashboard review"
    },
    {
      "journeyId": "JRN-13",
      "stepNo": 1,
      "stageId": "STG-CATALOG",
      "storyId": "US-064",
      "acId": "US-064-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "product information"
    },
    {
      "journeyId": "JRN-13",
      "stepNo": 2,
      "stageId": "STG-CATALOG",
      "storyId": "US-065",
      "acId": "US-065-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "product recommendations"
    },
    {
      "journeyId": "JRN-14",
      "stepNo": 1,
      "stageId": "STG-CART",
      "storyId": "US-066",
      "acId": "US-066-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "reordered cart"
    },
    {
      "journeyId": "JRN-15",
      "stepNo": 1,
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-067",
      "acId": "US-067-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "order status and order URL"
    },
    {
      "journeyId": "JRN-16",
      "stepNo": 1,
      "stageId": "STG-SERVICE",
      "storyId": "US-068",
      "acId": "US-068-AC-03",
      "personaId": "PER-BUYER",
      "handoff": "order linked case"
    },
    {
      "journeyId": "JRN-17",
      "stepNo": 1,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-069",
      "acId": "US-069-AC-03",
      "personaId": "PER-REP",
      "handoff": "unified profiles"
    },
    {
      "journeyId": "JRN-17",
      "stepNo": 2,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-071",
      "acId": "US-071-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "reorder cadence calculated insight"
    },
    {
      "journeyId": "JRN-17",
      "stepNo": 3,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-070",
      "acId": "US-070-AC-01",
      "personaId": "PER-REP",
      "handoff": "account brief"
    },
    {
      "journeyId": "JRN-17",
      "stepNo": 4,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-090",
      "acId": "US-090-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "suggested field update"
    },
    {
      "journeyId": "JRN-18",
      "stepNo": 1,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-072",
      "acId": "US-072-AC-01",
      "personaId": "PER-MANAGER",
      "handoff": "territory exceptions dashboard"
    },
    {
      "journeyId": "JRN-19",
      "stepNo": 1,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-073",
      "acId": "US-073-AC-03",
      "personaId": "PER-ADMIN",
      "handoff": "account reorder predictions"
    },
    {
      "journeyId": "JRN-19",
      "stepNo": 2,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-074",
      "acId": "US-074-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "triggered follow-up flow"
    },
    {
      "journeyId": "JRN-19",
      "stepNo": 3,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-075",
      "acId": "US-075-AC-03",
      "personaId": "PER-ADMIN",
      "handoff": "drafted follow-up note"
    },
    {
      "journeyId": "JRN-19",
      "stepNo": 4,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-076",
      "acId": "US-076-AC-02",
      "personaId": "PER-REP",
      "handoff": "confirmed record change"
    },
    {
      "journeyId": "JRN-19",
      "stepNo": 5,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-077",
      "acId": "US-077-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "follow-up outcome records"
    },
    {
      "journeyId": "JRN-20",
      "stepNo": 1,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-078",
      "acId": "US-078-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "guided shopping agent"
    },
    {
      "journeyId": "JRN-20",
      "stepNo": 2,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-079",
      "acId": "US-079-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "configured subagent"
    },
    {
      "journeyId": "JRN-20",
      "stepNo": 3,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-080",
      "acId": "US-080-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "custom action outputs"
    },
    {
      "journeyId": "JRN-20",
      "stepNo": 4,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-081",
      "acId": "US-081-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "custom action response"
    },
    {
      "journeyId": "JRN-20",
      "stepNo": 5,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-082",
      "acId": "US-082-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "standard action catalog"
    },
    {
      "journeyId": "JRN-20",
      "stepNo": 6,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-083",
      "acId": "US-083-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "guarded agent request"
    },
    {
      "journeyId": "JRN-20",
      "stepNo": 7,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-084",
      "acId": "US-084-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "batch test results"
    },
    {
      "journeyId": "JRN-20",
      "stepNo": 8,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-085",
      "acId": "US-085-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "agent session views"
    },
    {
      "journeyId": "JRN-21",
      "stepNo": 1,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-086",
      "acId": "US-086-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "query results"
    },
    {
      "journeyId": "JRN-21",
      "stepNo": 2,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-087",
      "acId": "US-087-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "published segment"
    },
    {
      "journeyId": "JRN-21",
      "stepNo": 3,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-088",
      "acId": "US-088-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "deployed data kit"
    },
    {
      "journeyId": "JRN-21",
      "stepNo": 4,
      "stageId": "STG-OPERATIONS",
      "storyId": "US-089",
      "acId": "US-089-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "Data 360 usage view"
    }
  ],
  "ui": {
    "site.title": "ABC Med · B2B Commerce Delivery Guide",
    "site.titleShort": "ABC Med Delivery Guide",
    "site.skip": "Skip to content",
    "site.brand.eyebrow": "Salesforce B2B Commerce",
    "site.brand.name": "ABC Med · Delivery Guide",
    "site.noscript": "Enable JavaScript to use the Delivery Guide.",
    "site.githubBase": "https://github.com/aispanda/B2B-Commerce/blob/main/DeliveryGuide/",
    "site.separator": "·",
    "nav.label": "Guide views",
    "nav.overview": "Overview",
    "nav.stages": "Stages",
    "nav.journeys": "Journeys",
    "nav.stories": "Stories",
    "nav.coverage": "Coverage",
    "nav.sources": "Sources",
    "back.overview": "← Overview",
    "back.stages": "← All stages",
    "back.stories": "← All stories",
    "back.journeys": "← All journeys",
    "export.button": "Use with AI",
    "export.caret": "▾",
    "export.menu.label": "Use with AI",
    "footer.disclaimer": "ABC Med · Delivery Guide · v{version} — Fictional ABC Med demo content, DRAFT, NOT RUN, no warranty. Not a real company, not approved requirements, not org-verified.",
    "footer.csvSource": "Source CSVs",
    "footer.sources": "Sources",
    "dialog.close": "Close",
    "toast.copied": "{label} copied.",
    "toast.copyFailed": "Copy failed.",
    "copy.label.gherkin": "Gherkin for {id}",
    "copy.label.markdown": "Markdown for {id}",
    "error.data": "DeliveryGuide data failed to load.",
    "error.stage": "Stage not found: {id}",
    "story.notFound": "Story not found: {id}",
    "error.journey": "Journey not found: {id}",
    "overview.eyebrow": "Reusable reference · worked example",
    "overview.title": "B2B Commerce Delivery Guide",
    "overview.lead": "ABC Med is a fictional medical-device provider used as a worked example for a reusable industry reference. It covers the full buying journey in {stages} stages, with {stories} user stories, {acceptanceCriteria} Gherkin acceptance criteria and {journeys} end to end journeys, each tied to official Salesforce sources.",
    "overview.note.title": "Read this correctly",
    "overview.note.body": "All rows are DRAFT candidates with verification NOT RUN — adapt them; do not treat them as accepted policy.",
    "overview.banner.label": "Coverage:",
    "overview.banner.ok": "{covered}/{inScope} in-scope capabilities mapped to stories. Every story appears in at least one end to end journey.",
    "overview.banner.gap": "Gaps present — not complete. {gapCount} capability gap(s) require attention before coverage can be considered complete. Every story appears in at least one end to end journey.",
    "stat.stages": "Stages",
    "stat.journeys": "Journeys",
    "stat.capabilities": "Capabilities",
    "stat.stories": "Stories",
    "stat.acceptanceCriteria": "Acceptance criteria",
    "stat.screens": "Screens",
    "stat.dataEntities": "Data entities",
    "stat.sources": "Sources",
    "overview.stages.eyebrow": "Journey spine",
    "overview.stages.title": "Stages",
    "overview.stages.lead": "Each stage collects its capabilities, stories, screens and data entities. Open a stage to see the linked slice.",
    "overview.path.label": "Stage path",
    "overview.journeys.eyebrow": "End to end journeys",
    "overview.journeys.title": "Journeys",
    "overview.journeys.lead": "Each journey is one path through the buying lifecycle, with story and acceptance-criterion steps in order.",
    "overview.browseStories": "Browse all {count} stories",
    "stage.eyebrow": "Stage · {id}",
    "stage.capabilities.title": "Capabilities",
    "stage.screens.title": "Screens (external storefront)",
    "stage.screens.note": "External LWR storefront screens only; internal Salesforce pages are out of scope.",
    "stage.entities.title": "Data entities",
    "stage.stories.title": "Stories in this stage",
    "stage.journeys.title": "Journeys in this stage",
    "stage.journeys.none": "No journeys use this stage.",
    "stage.meta.prerequisites": "Prerequisites",
    "stage.meta.limits": "Limits",
    "stage.meta.related": "Related objects",
    "stage.meta.stories": "Stories:",
    "stage.meta.sources": "Sources:",
    "stages.eyebrow": "Journey spine",
    "stages.title": "Stages",
    "stages.lead": "Each stage collects its capabilities, stories, screens and data entities.",
    "unit.capabilities.one": "{count} capability",
    "unit.capabilities.other": "{count} capabilities",
    "unit.stories.one": "{count} story",
    "unit.stories.other": "{count} stories",
    "unit.screens.one": "{count} screen",
    "unit.screens.other": "{count} screens",
    "unit.dataEntities.one": "{count} data entity",
    "unit.dataEntities.other": "{count} data entities",
    "unit.acs.one": "{count} AC",
    "unit.acs.other": "{count} ACs",
    "unit.steps.one": "{count} step",
    "unit.steps.other": "{count} steps",
    "journeys.eyebrow": "End to end journeys",
    "journeys.title": "Journeys",
    "journeys.lead": "Each journey is one path through the buying lifecycle. Open a journey to see its steps, handoffs and linked journey script.",
    "journeys.handoff": "Hands off: {handoff}",
    "journeys.scriptLink": "Open e2e script: {file}",
    "journeys.scriptPath": "build-spec/e2e/{id}.yaml",
    "journeys.persona": "Persona: {persona}",
    "stories.eyebrow": "Story catalogue",
    "stories.title": "Stories",
    "stories.lead": "All stories are DRAFT candidates with requirement sources and Gherkin acceptance criteria.",
    "stories.search.label": "Search stories",
    "stories.search.placeholder": "Search story, actor, capability...",
    "stories.filter.stage": "Stage",
    "stories.filter.persona": "Persona",
    "stories.filter.capability": "Capability",
    "stories.filter.journey": "Journey",
    "stories.filter.allStages": "All stages",
    "stories.filter.allPersonas": "All personas",
    "stories.filter.allCapabilities": "All capabilities",
    "stories.filter.allJourneys": "All journeys",
    "stories.count": "{visible} of {total} stories",
    "stories.empty": "No stories match your filters.",
    "stories.clearFilters": "Clear filters",
    "stories.legend.title": "Badge legend",
    "stories.legend.route": "Route",
    "stories.legend.draft": "DRAFT story",
    "stories.legend.notRun": "Verification NOT RUN",
    "stories.legend.acPositive": "Positive AC",
    "stories.legend.acNegative": "Negative AC",
    "stories.legend.acBoundary": "Boundary AC",
    "stories.legend.acFailure": "Failure AC",
    "stories.legend.acPermission": "Permission AC",
    "story.eyebrow": "{id} · {status}",
    "story.scope": "Scope",
    "story.outOfScope": "Out of scope",
    "story.acs": "Acceptance criteria",
    "story.traceability": "Traceability",
    "story.copyGherkin": "Copy Gherkin",
    "story.copyMarkdown": "Copy Markdown",
    "ac.given": "Given",
    "ac.when": "When",
    "ac.then": "Then",
    "ac.and": "And",
    "ac.showGherkin": "Show Gherkin",
    "ac.evidence": "Evidence:",
    "ac.verification": "Verification:",
    "trace.stage": "Stage",
    "trace.screens": "Screens",
    "trace.persona": "Persona",
    "trace.capabilities": "Capabilities",
    "trace.journeys": "Journeys",
    "trace.requirementSource": "Requirement source",
    "trace.applicability": "Applicability",
    "trace.docs": "Docs",
    "trace.evidence": "Evidence",
    "trace.verification": "Verification",
    "trace.journeyStep": "{journeyId} step {stepNo}",
    "trace.dash": "—",
    "coverage.eyebrow": "Generated from child-side links",
    "coverage.title": "Coverage",
    "coverage.lead": "Coverage is computed by the exporter. It never reports complete while a gap remains.",
    "coverage.stat.covered": "In-scope covered",
    "coverage.stat.status": "Coverage status",
    "coverage.stat.stories": "Stories",
    "coverage.stat.acs": "ACs",
    "coverage.gapYes": "Gap",
    "coverage.gapNo": "None",
    "table.coverage.capability": "Capability",
    "table.coverage.disposition": "Disposition",
    "table.coverage.stories": "Stories",
    "table.coverage.decision": "Decision / reason",
    "table.coverage.gap": "Gap",
    "table.screens.id": "ID",
    "table.screens.screen": "Screen / route",
    "table.screens.purpose": "Purpose",
    "table.screens.states": "Key states",
    "table.screens.capabilities": "Capabilities",
    "table.screens.entities": "Data entities",
    "table.screens.sources": "Sources",
    "table.entities.id": "ID",
    "table.entities.object": "Object / API",
    "table.entities.role": "Role / class",
    "table.entities.meaning": "Meaning",
    "table.entities.example": "Example / notes",
    "table.entities.source": "Source",
    "table.sources.id": "ID",
    "table.sources.source": "Source",
    "table.sources.version": "Version / checked",
    "table.sources.supports": "Supports",
    "table.sources.limits": "Limits",
    "table.sources.tier": "Tier / status",
    "table.decisions.id": "ID",
    "table.decisions.statement": "Statement",
    "table.decisions.owner": "Owner",
    "table.decisions.date": "Date",
    "table.decisions.status": "Status",
    "table.decisions.authority": "Authority",
    "sources.eyebrow": "Official documentation as capability harness",
    "sources.title": "Sources",
    "sources.lead": "Salesforce docs describe candidate functionality, not target-org verification or ABC Med requirements authority.",
    "sources.decisions.eyebrow": "Owner decisions",
    "sources.decisions.title": "Decisions",
    "sources.decisions.lead": "Requirement sources for the fictional worked example.",
    "sources.entityReference": "Object reference",
    "sources.use": "Use: {use}",
    "sources.topics": "Topics: {topics}",
    "sources.checked": "Checked {date}",
    "sources.unknown": "—",
    "stage.meta.details": "Prerequisites & limits",
    "coverage.ok.title": "No capability gaps in this slice.",
    "coverage.ok.text": "{covered} of {inScope} in-scope capabilities are mapped to at least one story; this is a coverage check, not org verification or acceptance.",
    "coverage.gap.title": "Gaps present — not complete.",
    "coverage.gap.text": "{gapCount} capability gap(s) require attention before coverage can be considered complete.",
    "site.baseUrl": "https://aispanda.github.io/B2B-Commerce/DeliveryGuide/",
    "site.githubTreeBase": "https://github.com/aispanda/B2B-Commerce/tree/main/DeliveryGuide/",
    "journeys.copyMarkdown": "Copy journey Markdown",
    "useAi.json": "JSON",
    "useAi.markdown": "Markdown",
    "useAi.llms": "llms.txt",
    "useAi.buildSpecs": "Build specs",
    "useAi.e2eScripts": "E2E scripts",
    "useAi.sourceCsv": "Source CSVs",
    "useAi.copyLink": "Copy link",
    "useAi.open": "Open",
    "useAi.download": "Download",
    "useAi.copyFallback": "Copy this link:",
    "toast.linkCopied": "{label} copied.",
    "copy.label.link": "{label} link",
    "story.copyLink": "Copy story link",
    "story.openBuildSpec": "Open build spec",
    "story.copyBuildSpec": "Copy build spec YAML",
    "copy.label.storyLink": "Story link for {id}",
    "copy.label.journeyMarkdown": "Journey Markdown for {id}",
    "copy.label.buildSpec": "Build spec for {id}",
    "llms.summary": "Fictional ABC Med worked example for the B2B Commerce Delivery Guide. All stories are DRAFT and verification is NOT RUN.",
    "llms.schema": "Schema",
    "llms.buildReadme": "Build spec README",
    "llms.section.data": "Data",
    "llms.section.build": "Build",
    "llms.desc.json": "full guide data, read by the page",
    "llms.desc.markdown": "same content for chat models",
    "llms.desc.schema": "field list and links",
    "nav.kpis": "KPIs",
    "back.kpis": "← All KPIs",
    "error.kpi": "KPI not found: {id}",
    "unit.kpis.one": "{count} KPI",
    "unit.kpis.other": "{count} KPIs",
    "kpis.eyebrow": "Performance measures",
    "kpis.title": "KPIs",
    "kpis.lead": "KPIs grouped by dashboard. Baselines and targets stay TODO until the business owner approves them.",
    "kpis.dashboard.audience": "Audience: {audience}",
    "kpis.dashboard.reports": "Reports",
    "kpis.detail.successFactor": "Success factor",
    "kpis.detail.measures": "What it measures",
    "kpis.detail.formula": "Formula",
    "kpis.detail.guardrail": "Guardrail",
    "kpis.detail.dashboard": "Dashboard",
    "kpis.detail.audience": "Audience",
    "kpis.detail.stages": "Stages",
    "kpis.detail.journeys": "Derived journeys",
    "kpis.detail.stories": "Derived stories",
    "kpis.detail.dataSource": "Data source",
    "kpis.detail.baseline": "Baseline",
    "kpis.detail.target": "Target",
    "kpis.detail.evidence": "Evidence",
    "kpis.detail.verification": "Verification",
    "kpis.detail.sources": "Sources",
    "kpis.related": "Related KPIs",
    "kpis.none": "No KPIs mapped.",
    "journeys.demo": "Demo scenario",
    "persona.eyebrow": "Persona",
    "persona.role": "Role",
    "persona.goals": "Goals",
    "persona.challenges": "Challenges",
    "persona.stages": "Primary stages",
    "persona.journeys": "Journeys",
    "persona.stories": "Stories",
    "persona.details": "Persona details",
    "error.persona": "Persona not found: {id}"
  }
};
