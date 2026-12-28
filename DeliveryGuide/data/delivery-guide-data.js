window.DELIVERY_GUIDE_DATA = {
  "meta": {
    "title": "ABC Med B2B Commerce Delivery Guide",
    "version": "0.1",
    "snapshotDate": "2026-12-27",
    "company": "ABC Med — fictional illustrative example",
    "release": "unverified",
    "counts": {
      "stages": 14,
      "personas": 5,
      "capabilities": 48,
      "stories": 55,
      "acceptanceCriteria": 178,
      "screens": 30,
      "dataEntities": 186,
      "decisions": 7,
      "sources": 144,
      "inScopeCapabilities": 48,
      "coveredCapabilities": 48,
      "gapCount": 0
    }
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
        "CAP-018"
      ],
      "storyIds": [
        "US-013",
        "US-014",
        "US-015",
        "US-016",
        "US-017"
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
        "CAP-049"
      ],
      "storyIds": [
        "US-001",
        "US-002",
        "US-003",
        "US-026",
        "US-027",
        "US-028",
        "US-029",
        "US-053"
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
        "CAP-030"
      ],
      "storyIds": [
        "US-030",
        "US-031",
        "US-033"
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
        "PER-ADMIN"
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
        "PER-ADMIN"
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
        "US-052"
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
        "PER-ADMIN"
      ],
      "capabilityIds": [
        "CAP-045",
        "CAP-046"
      ],
      "storyIds": [
        "US-047",
        "US-048"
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
      "role": "Authorized purchaser at a hospital, clinic or distributor account; browses the storefront, builds a cart, checks out and manages orders, returns and payment within their authority."
    },
    {
      "id": "PER-ADMIN",
      "name": "Admin",
      "role": "Umbrella administrative persona with role variants: buyer-side administrator/approver (users, roles, addresses, approvals, purchase limits) and manufacturer-side commerce/merchandising/integration operations owner (catalog, pricing, promotions, store settings, operations)."
    },
    {
      "id": "PER-FINANCE",
      "name": "Finance",
      "role": "Finance, accounts payable, tax and billing operations persona: invoices, credits, refunds, settlement, reconciliation and tax policy/configuration."
    },
    {
      "id": "PER-INVENTORY",
      "name": "Inventory",
      "role": "Receiving, inventory, consignment and warehouse/fulfillment operations persona: stock availability, fulfillment, shipments, receiving, returns inspection and discrepancy handling."
    },
    {
      "id": "PER-SERVICE",
      "name": "Service",
      "role": "Customer service, order support, returns/RMA and warranty/service coordination persona: handles post-order issues, cases, returns support and service entitlements."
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
        "US-045"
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
      "scope": "Native quantity-rule configuration on a simple product or variation. Shows minimum, maximum and increment and prevents adding an invalid quantity.",
      "outOfScope": "Unit conversion, clinical limits, cross-order quota, custom/headless cart enforcement and pricing beyond the standard component.",
      "route": "Configurable",
      "requirementSource": "DEC-001",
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
      "scope": "Standard cart component for an authorized buyer. Reviews cart lines and subtotal, applies a valid quantity change, removes a line and shows the empty-cart state when the last line is removed.",
      "outOfScope": "Guest quick order, wishlist transfer, promotions and coupons, saved carts and pricing beyond the standard cart component.",
      "route": "Configurable",
      "requirementSource": "DEC-001",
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
      "title": "Submit a purchase-order checkout",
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
      "iWant": "to submit an order with a purchase-order reference",
      "soThat": "I can receive a confirmation reference for replenishment",
      "scope": "Standard purchase-order component for one authorized buyer and account. Captures a purchase-order reference, shows recalculated charges, submits the order and displays a confirmation reference.",
      "outOfScope": "Invoicing, credit approval, payment collection and gateway configuration; guest checkout; order changes after submission.",
      "route": "Configurable",
      "requirementSource": "DEC-001",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As an authorized hospital buyer, I want to submit an order with a purchase-order reference, so that I can receive a confirmation reference for replenishment.",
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
      "title": "Enable a business or person account as a buyer",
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
      "outOfScope": "Disabling a buyer account and its removal of buyer group associations; target org role and permission verification; self-registration, login and identity provider setup.",
      "route": "Configurable",
      "requirementSource": "DEC-005",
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
      "iWant": "to associate an account-based buyer group with a store and assign buyer accounts to it",
      "soThat": "buyers in those accounts receive the store access, price books and entitlement policies tied to the group",
      "scope": "Create an account-based buyer group, assign buyer accounts, and associate the buyer group with a store.",
      "outOfScope": "Product and price outcomes for buyers, which depend on store, market and entitlement configuration; disabling buyer accounts; price book and entitlement policy setup.",
      "route": "Configurable",
      "requirementSource": "DEC-005",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to associate an account-based buyer group with a store and assign buyer accounts to it, so that buyers in those accounts receive the store access, price books and entitlement policies tied to the group.",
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
      "requirementSource": "DEC-005",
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
      "requirementSource": "DEC-005",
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
      "requirementSource": "DEC-005",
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
      "scope": "Self-registration from the Register page with the configured profile, permission set group, account record type and default buyer groups.",
      "outOfScope": "Identity verification, password policy, SSO and identity-provider setup; default group assignment beyond 20; manual buyer group assignment.",
      "route": "Configurable",
      "requirementSource": "DEC-005",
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
      "requirementSource": "DEC-005",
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
      "scope": "Standard Experience Builder login and forgot-password pages.",
      "outOfScope": "Change password: US-006 (CAP-011); password policy, SSO, MFA, identity-provider setup and redirect rules; login provider configuration; storefront page layout beyond the standard pages.",
      "route": "OOTB",
      "requirementSource": "DEC-005",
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
      "requirementSource": "DEC-005",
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
      "scope": "Create product catalogs and categories, assign products to categories, and assign the catalog to the B2B LWR store.",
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
      "title": "Assign price books and resolve buyer prices",
      "stageId": "STG-PRICING",
      "capabilityIds": [
        "CAP-019"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to assign price books to stores and buyer groups and resolve the effective price for each buyer",
      "soThat": "buyers see the price book that applies to their account context",
      "scope": "Assign price books to stores and buyer groups and resolve effective product prices from price book entries.",
      "outOfScope": "Market-specific currency conversion; entitlement policy setup; live price verification outside the target org.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to assign price books to stores and buyer groups and resolve the effective price for each buyer, so that buyers see the price book that applies to their account context.",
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
      "title": "Apply contract-based buyer pricing",
      "stageId": "STG-PRICING",
      "capabilityIds": [
        "CAP-021"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to apply contract-based and advanced pricing for contracted products and buyers",
      "soThat": "contracted buyers receive their negotiated prices",
      "scope": "Configure contract-based pricing for contracted products and buyers using Commerce pricing entitlements and procedures.",
      "outOfScope": "Contract authoring and legal terms; pricing entitlement licensing; live effective price verification.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to apply contract-based and advanced pricing for contracted products and buyers, so that contracted buyers receive their negotiated prices.",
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
      "outOfScope": "Seller-side quote management in Sales Cloud or Revenue Cloud; quote access and status visibility configuration; subscription quote behavior.",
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
      "outOfScope": "Quotes that are not approved; subscription and advanced pricing behavior; seller-side acceptance terms.",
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
      "iWant": "to enter SKUs or product lines on the Quick Order page and add multiple products to the cart",
      "soThat": "I can build a large order faster",
      "scope": "Enter SKUs or product lines on the Quick Order page and add multiple products to the cart.",
      "outOfScope": "Component availability and exact org setup; SKU entry behavior outside the configured Quick Order page; pricing and entitlement outcomes.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a hospital buyer, I want to enter SKUs or product lines on the Quick Order page and add multiple products to the cart, so that I can build a large order faster.",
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
      "outOfScope": "Template data model and object implementation; store releases before Winter 27; target-org verification of template behavior.",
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
      "outOfScope": "Order Management installation, licensing and flow activation; synchronous summary availability; external system reconciliation.",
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
      "outOfScope": "Order visibility outside the buyer sharing and account-switching context; order data field configuration; order management internals.",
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
      "outOfScope": "Order Management and Omnichannel Inventory installation and licensing; routing algorithm tuning; target-org configuration verification.",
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
      "scope": "Create return orders after fulfillment through the Return Item or RMA flows, with optional return fees, and record received and rejected quantities when closing a managed RMA return.",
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
      "outOfScope": "Payment provider credentials and PCI compliance; provider-specific 3D Secure behavior; payment method availability without gateway configuration.",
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
      "title": "Handle pending and failed asynchronous payments",
      "stageId": "STG-PAYMENTS",
      "capabilityIds": [
        "CAP-042"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce administrator",
      "iWant": "to handle pending payment processing states, asynchronous status polling and gateway errors during checkout",
      "soThat": "pending and failed payments are visible and recorded for operations",
      "scope": "Handle pending payment processing states, asynchronous status polling and gateway errors during checkout.",
      "outOfScope": "Operational monitoring and reconciliation procedures; orphaned payment cleanup; gateway provider behavior.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce administrator, I want to handle pending payment processing states, asynchronous status polling and gateway errors during checkout, so that pending and failed payments are visible and recorded for operations.",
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
      "title": "Create a case for a post-order buyer issue",
      "stageId": "STG-SERVICE",
      "capabilityIds": [
        "CAP-043"
      ],
      "screenIds": [],
      "personaId": "PER-SERVICE",
      "asA": "a customer service agent",
      "iWant": "to record buyer post-order issues in cases linked to the buyer account and contact",
      "soThat": "service can investigate and resolve the buyer issue",
      "scope": "Record buyer post-order issues in cases linked to the buyer account and contact, and close solved cases with optional contact notification.",
      "outOfScope": "Service Cloud licensing and case process configuration; entitlement policy setup; buyer portal case experience.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a customer service agent, I want to record buyer post-order issues in cases linked to the buyer account and contact, so that service can investigate and resolve the buyer issue.",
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
      "outOfScope": "Manufacturing Cloud Warranty Lifecycle Management licensing and enablement; Service Cloud entitlement configuration; supplier recovery and claims adjudication.",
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
      "title": "Track asynchronous order operations and process exceptions",
      "stageId": "STG-OPERATIONS",
      "capabilityIds": [
        "CAP-045"
      ],
      "screenIds": [],
      "personaId": "PER-ADMIN",
      "asA": "a commerce operations administrator",
      "iWant": "to track asynchronous order and integration operations and record process exceptions for failed or stalled transactions",
      "soThat": "failed or stalled order processing can be investigated",
      "scope": "Track asynchronous order and integration operations and record process exceptions for failed or stalled transactions.",
      "outOfScope": "Alerting setup; integration-specific failure modes; automatic remediation beyond the Retrigger Place Order flow.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Candidate",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a commerce operations administrator, I want to track asynchronous order and integration operations and record process exceptions for failed or stalled transactions, so that failed or stalled order processing can be investigated.",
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
      "outOfScope": "Carrier integration setup; multi-carrier behavior; live tracking events without target-org verification.",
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
      "iWant": "to have credit memos generated for closed managed RMA returns and view their details and line items",
      "soThat": "the credit and refund for returned items are recorded against the order",
      "scope": "Generate credit memos when a managed RMA return order closes and view credit memo details, amount available for allocation and line items.",
      "outOfScope": "External finance system refund reconciliation; payment application policy; finance policy for adjustments.",
      "route": "Configurable",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a finance operations specialist, I want to have credit memos generated for closed managed RMA returns and view their details and line items, so that the credit and refund for returned items are recorded against the order.",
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
      "iWant": "to exchange an order item for a replacement before fulfillment or after fulfillment with an RMA return",
      "soThat": "the buyer receives a replacement product with any price difference handled",
      "scope": "Exchange an order item through an even exchange before fulfillment or an RMA exchange after fulfillment.",
      "outOfScope": "Exchange authorization policy; buyer-facing LWR entry; carrier logistics; finance reconciliation.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a customer service agent, I want to exchange an order item for a replacement before fulfillment or after fulfillment with an RMA return, so that the buyer receives a replacement product with any price difference handled.",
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
      "outOfScope": "Reship eligibility policy; buyer-facing LWR entry; carrier claim handling; finance reconciliation.",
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
      "title": "Apply a post-order discount to an order item",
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
      "outOfScope": "Buyer-initiated discounts; cart promotions; discount approval authority; external finance reconciliation.",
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
      "iWant": "to place an order on behalf of a customer and generate a payment link for the amount owed",
      "soThat": "the customer receives a link to pay for the assisted order",
      "scope": "Create an order on behalf of a B2B customer with the Order on Behalf Of flow and generate a payment link for payment.",
      "outOfScope": "Buyer self-service checkout; payment processor settlement; finance reconciliation; storefront LWR entry.",
      "route": "License-gated",
      "requirementSource": "DEC-006",
      "applicability": "Fictional example",
      "evidenceStatus": "Documented",
      "verificationStatus": "NOT RUN",
      "status": "DRAFT",
      "userStory": "As a customer service agent, I want to place an order on behalf of a customer and generate a payment link for the amount owed, so that the customer receives a link to pay for the assisted order.",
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
      "asA": "a commerce administrator acting as seller",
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
      "userStory": "As a commerce administrator acting as seller, I want to review a buyer quote and approve it, so that the buyer can see the approved status and proceed with the quoted items.",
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
      "scope": "Start a self-service return for eligible items from the buyer order history; the store validates the return before a refund is issued.",
      "outOfScope": "Return receipt and inspection; refund settlement; return label provider setup; buyer-facing LWR component design.",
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
        "selects a valid quantity"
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
        "the empty-cart state appears"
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
      "scenario": "Submit a purchase-order checkout",
      "given": [
        "an authorized buyer on an active account has a valid cart",
        "delivery and tax are configured",
        "a published purchase-order component is available",
        "the buyer has entered a valid purchase-order reference and reviewed the recalculated charges"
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
      "scenario": "Block a missing purchase-order reference",
      "given": [
        "an authorized buyer has a valid cart",
        "the purchase-order reference is empty"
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
        "the buyer has submitted a purchase-order checkout and the outcome is pending or failed"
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
        "a B2B LWR store exists",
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
        "a B2B LWR store exists",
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
      "scenario": "Assign buyer accounts to an account-based buyer group",
      "given": [
        "an account-based buyer group exists",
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
        "an account-based buyer group exists",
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
      "scenario": "Reject a non-ISO country or state value",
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
        "self-registration is enabled with an account record type and optional permission set group"
      ],
      "when": [
        "the visitor submits the registration form with valid details"
      ],
      "then": [
        "a buyer account is created for the visitor",
        "the Register page shows a success or verification-pending state"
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
        "self-registration is configured with 20 default account-based buyer groups"
      ],
      "when": [
        "the visitor completes self-registration"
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
        "the Register page is available with self-registration enabled"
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
        "product field-level security allows guest search fields"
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
      "scenario": "Keep a guest cart after sign-in",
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
        "the buyer submits valid sign-in credentials"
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
      "scenario": "Submit a forgot-password request",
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
        "the buyer submits invalid sign-in credentials"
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
        "the buyer enters SKUs on the Quick Order page and adds the lines to the cart"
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
      "scenario": "Show Quick Order error state for an invalid SKU",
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
      "scenario": "No refund before an RMA return is closed",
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
        "Salesforce Payments or a third-party payment service setup exists"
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
      "scenario": "Poll a pending payment status",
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
        "a case exists for a buyer post-order issue"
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
        "product-to-warranty links exist",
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
        "a B2B LWR store exists",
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
      "scenario": "Show no-results state for a search",
      "given": [
        "the Search Results page is available",
        "no products match the search term"
      ],
      "when": [
        "the buyer searches for that term"
      ],
      "then": [
        "the Search Results page shows the no-results state"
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
      "scenario": "Bulk move all wishlist items is not supported in the LWR UI",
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
      "scenario": "Address validation fails without ship-to countries",
      "given": [
        "native shipping is set up",
        "no ship-to countries are selected"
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
        "an invoice is created and the action returns the invoice ID"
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
      "scenario": "Generate a credit memo when a managed RMA return closes",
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
      "scenario": "Record received and rejected items and close a managed RMA return",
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
        "a managed RMA return order is not closed"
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
        "an order item is eligible for a same-value pre-fulfillment exchange",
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
      "scenario": "Process an uneven exchange after fulfillment with an RMA return",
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
        "the even exchange is not available and an exchange with an RMA return is required"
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
      "scenario": "Place an order on behalf of a B2B customer",
      "given": [
        "the Order on Behalf Of flow is configured",
        "a customer account and buyer context exist"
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
        "an amount is owed by the customer"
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
        "a B2B order is being placed on behalf of a customer",
        "the customer has a related buyer account"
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
        "self-service returns are enabled"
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
        "a buyer-submitted return request exists"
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
      "status": "Accepted",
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
      "status": "Accepted",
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
      "status": "Accepted",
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
      "lastChecked": "2026-10-23",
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
      "lastChecked": "2026-10-23",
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
      "lastChecked": "2026-10-23",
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
      "lastChecked": "2026-10-23",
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
      "lastChecked": "2026-11-01",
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
      "lastChecked": "2026-10-23",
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
      "lastChecked": "2026-12-27",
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
        "US-045"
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
    }
  ],
  "journeys": [
    {
      "id": "JRN-01",
      "name": "Store setup",
      "personaId": "PER-ADMIN",
      "narrative": "An administrator enables the buyer account, links the buyer group to the store, publishes the catalog and sets prices, promotions, shipping, tax and payment, leaving the store ready for a buyer to order.",
      "storyIds": "US-004;US-005;US-013;US-018;US-019;US-020;US-021;US-029;US-036;US-042"
    },
    {
      "id": "JRN-02",
      "name": "Buy to pay",
      "personaId": "PER-BUYER",
      "narrative": "A signed in buyer finds a product, builds a cart with a coupon, submits checkout, and the order is fulfilled, shipped, invoiced and paid; the buyer then reviews and reorders.",
      "storyIds": "US-011;US-014;US-015;US-018;US-001;US-002;US-022;US-021;US-053;US-036;US-042;US-003;US-030;US-037;US-034;US-035;US-040;US-043;US-031"
    },
    {
      "id": "JRN-03",
      "name": "Quote to order",
      "personaId": "PER-BUYER",
      "narrative": "A buyer requests a quote from the cart, reviews it once approved, accepts it into the cart at the approved prices and checks out.",
      "storyIds": "US-023;US-055;US-024;US-025;US-003;US-030"
    },
    {
      "id": "JRN-04",
      "name": "Cancel, return and refund",
      "personaId": "PER-SERVICE",
      "narrative": "Service cancels an unshipped item, then returns a delivered item; finance issues the credit memo and refund. Separate eligible items exercise an uneven exchange and a reship.",
      "storyIds": "US-038;US-037;US-056;US-039;US-041;US-043;US-049;US-050"
    },
    {
      "id": "JRN-05",
      "name": "Service",
      "personaId": "PER-SERVICE",
      "narrative": "Service logs a case for a buyer issue, checks warranty coverage, applies a goodwill discount, places an assisted order with a payment link and closes the case.",
      "storyIds": "US-045;US-046;US-051;US-052"
    },
    {
      "id": "JRN-06",
      "name": "Guest to registered buyer",
      "personaId": "PER-BUYER",
      "narrative": "A visitor browses and places an order as a guest, then registers, signs in with the guest cart kept, maintains profile and saved addresses, and recovers access.",
      "storyIds": "US-010;US-009;US-011;US-006;US-007;US-008"
    },
    {
      "id": "JRN-07",
      "name": "Faster repeat ordering",
      "personaId": "PER-BUYER",
      "narrative": "A buyer saves favorites, adds products in bulk, saves and shares carts and templates, and checks out from a template.",
      "storyIds": "US-017;US-016;US-027;US-026;US-028;US-003"
    },
    {
      "id": "JRN-08",
      "name": "Buy for a managed account",
      "personaId": "PER-BUYER",
      "narrative": "A buyer manager switches to an external managed account, orders for it and sees the order in that account's history.",
      "storyIds": "US-012;US-031"
    },
    {
      "id": "JRN-09",
      "name": "Subscription lifecycle",
      "personaId": "PER-BUYER",
      "narrative": "A buyer reviews subscription products and terms, sees the amendment history and cancels an active subscription.",
      "storyIds": "US-033"
    },
    {
      "id": "JRN-10",
      "name": "Order exceptions and audit",
      "personaId": "PER-ADMIN",
      "narrative": "An administrator handles a pending or failed payment, records and retriggers a failed order operation, releases reservations and audits the changes.",
      "storyIds": "US-044;US-047;US-048"
    },
    {
      "id": "JRN-11",
      "name": "Buy with card",
      "personaId": "PER-BUYER",
      "narrative": "A signed-in buyer builds a cart, chooses a shipping address and delivery method, pays by card at checkout and receives an order summary.",
      "storyIds": "US-011;US-002;US-053;US-054;US-030"
    }
  ],
  "journeySteps": [
    {
      "journeyId": "JRN-01",
      "stepNo": "1",
      "stageId": "STG-ACCESS",
      "storyId": "US-004",
      "acId": "US-004-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "buyer account"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "2",
      "stageId": "STG-ACCESS",
      "storyId": "US-004",
      "acId": "US-004-AC-03",
      "personaId": "PER-ADMIN",
      "handoff": "buyer user"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "3",
      "stageId": "STG-ACCESS",
      "storyId": "US-005",
      "acId": "US-005-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "buyer group membership"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "4",
      "stageId": "STG-ACCESS",
      "storyId": "US-005",
      "acId": "US-005-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "store to buyer group link"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "5",
      "stageId": "STG-CATALOG",
      "storyId": "US-013",
      "acId": "US-013-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "catalog on store"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "6",
      "stageId": "STG-CATALOG",
      "storyId": "US-013",
      "acId": "US-013-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "categorized products"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "7",
      "stageId": "STG-PRICING",
      "storyId": "US-018",
      "acId": "US-018-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "price books"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "8",
      "stageId": "STG-PRICING",
      "storyId": "US-019",
      "acId": "US-019-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "tier adjustment"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "9",
      "stageId": "STG-PRICING",
      "storyId": "US-020",
      "acId": "US-020-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "contract price"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "10",
      "stageId": "STG-PROMOTIONS",
      "storyId": "US-021",
      "acId": "US-021-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "promotion"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "11",
      "stageId": "STG-CART",
      "storyId": "US-029",
      "acId": "US-029-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "shipping profile"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "12",
      "stageId": "STG-TAX",
      "storyId": "US-036",
      "acId": "US-036-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "tax calculation"
    },
    {
      "journeyId": "JRN-01",
      "stepNo": "13",
      "stageId": "STG-PAYMENTS",
      "storyId": "US-042",
      "acId": "US-042-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "payment gateway"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "1",
      "stageId": "STG-ACCESS",
      "storyId": "US-011",
      "acId": "US-011-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "buyer session"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "2",
      "stageId": "STG-CATALOG",
      "storyId": "US-014",
      "acId": "US-014-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "category product list"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "3",
      "stageId": "STG-CATALOG",
      "storyId": "US-015",
      "acId": "US-015-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "product detail"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "4",
      "stageId": "STG-PRICING",
      "storyId": "US-018",
      "acId": "US-018-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "resolved buyer price"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "5",
      "stageId": "STG-CART",
      "storyId": "US-001",
      "acId": "US-001-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "valid quantity"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "6",
      "stageId": "STG-CART",
      "storyId": "US-002",
      "acId": "US-002-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "cart"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "7",
      "stageId": "STG-PROMOTIONS",
      "storyId": "US-022",
      "acId": "US-022-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "coupon adjustment"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "8",
      "stageId": "STG-PROMOTIONS",
      "storyId": "US-021",
      "acId": "US-021-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "promotion discount"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "9",
      "stageId": "STG-CART",
      "storyId": "US-053",
      "acId": "US-053-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "delivery address and method"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "10",
      "stageId": "STG-TAX",
      "storyId": "US-036",
      "acId": "US-036-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "cart tax"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "11",
      "stageId": "STG-PAYMENTS",
      "storyId": "US-042",
      "acId": "US-042-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "payment method choice"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "12",
      "stageId": "STG-CART",
      "storyId": "US-003",
      "acId": "US-003-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "order number"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "13",
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-030",
      "acId": "US-030-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "order summary id"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "14",
      "stageId": "STG-TAX",
      "storyId": "US-037",
      "acId": "US-037-AC-01",
      "personaId": "PER-FINANCE",
      "handoff": "order line tax"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "15",
      "stageId": "STG-FULFILLMENT",
      "storyId": "US-034",
      "acId": "US-034-AC-01",
      "personaId": "PER-INVENTORY",
      "handoff": "fulfillment order id"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "16",
      "stageId": "STG-FULFILLMENT",
      "storyId": "US-035",
      "acId": "US-035-AC-01",
      "personaId": "PER-INVENTORY",
      "handoff": "shipment id"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "17",
      "stageId": "STG-FULFILLMENT",
      "storyId": "US-035",
      "acId": "US-035-AC-02",
      "personaId": "PER-INVENTORY",
      "handoff": "shipment status"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "18",
      "stageId": "STG-INVOICES",
      "storyId": "US-040",
      "acId": "US-040-AC-01",
      "personaId": "PER-FINANCE",
      "handoff": "invoice id"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "19",
      "stageId": "STG-PAYMENTS",
      "storyId": "US-043",
      "acId": "US-043-AC-04",
      "personaId": "PER-FINANCE",
      "handoff": "funds applied"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "20",
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-031",
      "acId": "US-031-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "order detail view"
    },
    {
      "journeyId": "JRN-02",
      "stepNo": "21",
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-031",
      "acId": "US-031-AC-04",
      "personaId": "PER-BUYER",
      "handoff": "reorder cart"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": "1",
      "stageId": "STG-QUOTES",
      "storyId": "US-023",
      "acId": "US-023-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "quote id"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": "2",
      "stageId": "STG-QUOTES",
      "storyId": "US-055",
      "acId": "US-055-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "approved quote"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": "3",
      "stageId": "STG-QUOTES",
      "storyId": "US-024",
      "acId": "US-024-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "quote detail"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": "4",
      "stageId": "STG-QUOTES",
      "storyId": "US-025",
      "acId": "US-025-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "cart at approved prices"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": "5",
      "stageId": "STG-CART",
      "storyId": "US-003",
      "acId": "US-003-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "order number"
    },
    {
      "journeyId": "JRN-03",
      "stepNo": "6",
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-030",
      "acId": "US-030-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "order summary id"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": "1",
      "stageId": "STG-RETURNS",
      "storyId": "US-038",
      "acId": "US-038-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "change order"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": "2",
      "stageId": "STG-TAX",
      "storyId": "US-037",
      "acId": "US-037-AC-04",
      "personaId": "PER-FINANCE",
      "handoff": "tax reversal"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": "3",
      "stageId": "STG-RETURNS",
      "storyId": "US-056",
      "acId": "US-056-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "return request"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": "4",
      "stageId": "STG-RETURNS",
      "storyId": "US-039",
      "acId": "US-039-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "return order id"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": "5",
      "stageId": "STG-RETURNS",
      "storyId": "US-039",
      "acId": "US-039-AC-04",
      "personaId": "PER-SERVICE",
      "handoff": "closed return"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": "6",
      "stageId": "STG-INVOICES",
      "storyId": "US-041",
      "acId": "US-041-AC-01",
      "personaId": "PER-FINANCE",
      "handoff": "credit memo id"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": "7",
      "stageId": "STG-INVOICES",
      "storyId": "US-041",
      "acId": "US-041-AC-02",
      "personaId": "PER-FINANCE",
      "handoff": "credit memo detail"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": "8",
      "stageId": "STG-PAYMENTS",
      "storyId": "US-043",
      "acId": "US-043-AC-05",
      "personaId": "PER-FINANCE",
      "handoff": "refund request"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": "9",
      "stageId": "STG-RETURNS",
      "storyId": "US-049",
      "acId": "US-049-AC-02",
      "personaId": "PER-SERVICE",
      "handoff": "exchange return order"
    },
    {
      "journeyId": "JRN-04",
      "stepNo": "10",
      "stageId": "STG-RETURNS",
      "storyId": "US-050",
      "acId": "US-050-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "reship fulfillment order"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": "1",
      "stageId": "STG-SERVICE",
      "storyId": "US-045",
      "acId": "US-045-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "case id"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": "2",
      "stageId": "STG-SERVICE",
      "storyId": "US-046",
      "acId": "US-046-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "asset warranty"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": "3",
      "stageId": "STG-SERVICE",
      "storyId": "US-046",
      "acId": "US-046-AC-02",
      "personaId": "PER-SERVICE",
      "handoff": "coverage"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": "4",
      "stageId": "STG-SERVICE",
      "storyId": "US-051",
      "acId": "US-051-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "item discount"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": "5",
      "stageId": "STG-SERVICE",
      "storyId": "US-051",
      "acId": "US-051-AC-02",
      "personaId": "PER-SERVICE",
      "handoff": "change order"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": "6",
      "stageId": "STG-SERVICE",
      "storyId": "US-052",
      "acId": "US-052-AC-01",
      "personaId": "PER-SERVICE",
      "handoff": "assisted order"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": "7",
      "stageId": "STG-SERVICE",
      "storyId": "US-052",
      "acId": "US-052-AC-02",
      "personaId": "PER-SERVICE",
      "handoff": "payment link"
    },
    {
      "journeyId": "JRN-05",
      "stepNo": "8",
      "stageId": "STG-SERVICE",
      "storyId": "US-045",
      "acId": "US-045-AC-03",
      "personaId": "PER-SERVICE",
      "handoff": "closed case"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": "1",
      "stageId": "STG-ACCESS",
      "storyId": "US-010",
      "acId": "US-010-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "guest session"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": "2",
      "stageId": "STG-ACCESS",
      "storyId": "US-010",
      "acId": "US-010-AC-04",
      "personaId": "PER-BUYER",
      "handoff": "guest order confirmation"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": "3",
      "stageId": "STG-ACCESS",
      "storyId": "US-009",
      "acId": "US-009-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "new buyer account"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": "4",
      "stageId": "STG-ACCESS",
      "storyId": "US-011",
      "acId": "US-011-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "buyer session"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": "5",
      "stageId": "STG-ACCESS",
      "storyId": "US-010",
      "acId": "US-010-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "cart kept after sign in"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": "6",
      "stageId": "STG-ACCESS",
      "storyId": "US-006",
      "acId": "US-006-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "profile"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": "7",
      "stageId": "STG-ACCESS",
      "storyId": "US-006",
      "acId": "US-006-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "new password"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": "8",
      "stageId": "STG-ACCESS",
      "storyId": "US-007",
      "acId": "US-007-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "saved address"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": "9",
      "stageId": "STG-ACCESS",
      "storyId": "US-007",
      "acId": "US-007-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "edited address"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": "10",
      "stageId": "STG-ACCESS",
      "storyId": "US-008",
      "acId": "US-008-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "address removed"
    },
    {
      "journeyId": "JRN-06",
      "stepNo": "11",
      "stageId": "STG-ACCESS",
      "storyId": "US-011",
      "acId": "US-011-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "reset request"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": "1",
      "stageId": "STG-CATALOG",
      "storyId": "US-017",
      "acId": "US-017-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "wishlist item"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": "2",
      "stageId": "STG-CATALOG",
      "storyId": "US-016",
      "acId": "US-016-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "bundle shown"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": "3",
      "stageId": "STG-CATALOG",
      "storyId": "US-016",
      "acId": "US-016-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "set items in cart"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": "4",
      "stageId": "STG-CART",
      "storyId": "US-027",
      "acId": "US-027-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "quick order lines"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": "5",
      "stageId": "STG-CART",
      "storyId": "US-026",
      "acId": "US-026-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "saved cart"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": "6",
      "stageId": "STG-CART",
      "storyId": "US-026",
      "acId": "US-026-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "shared cart"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": "7",
      "stageId": "STG-CART",
      "storyId": "US-028",
      "acId": "US-028-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "order template"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": "8",
      "stageId": "STG-CART",
      "storyId": "US-028",
      "acId": "US-028-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "template items in cart"
    },
    {
      "journeyId": "JRN-07",
      "stepNo": "9",
      "stageId": "STG-CART",
      "storyId": "US-003",
      "acId": "US-003-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "order number"
    },
    {
      "journeyId": "JRN-08",
      "stepNo": "1",
      "stageId": "STG-ACCESS",
      "storyId": "US-012",
      "acId": "US-012-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "order for managed account"
    },
    {
      "journeyId": "JRN-08",
      "stepNo": "2",
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-031",
      "acId": "US-031-AC-05",
      "personaId": "PER-BUYER",
      "handoff": "order in history"
    },
    {
      "journeyId": "JRN-09",
      "stepNo": "1",
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-033",
      "acId": "US-033-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "subscription terms"
    },
    {
      "journeyId": "JRN-09",
      "stepNo": "2",
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-033",
      "acId": "US-033-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "amendment history"
    },
    {
      "journeyId": "JRN-09",
      "stepNo": "3",
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-033",
      "acId": "US-033-AC-04",
      "personaId": "PER-BUYER",
      "handoff": "cancelled subscription"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": "1",
      "stageId": "STG-PAYMENTS",
      "storyId": "US-044",
      "acId": "US-044-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "payment status"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": "2",
      "stageId": "STG-PAYMENTS",
      "storyId": "US-044",
      "acId": "US-044-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "payment failure record"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": "3",
      "stageId": "STG-OPERATIONS",
      "storyId": "US-047",
      "acId": "US-047-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "process exception"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": "4",
      "stageId": "STG-OPERATIONS",
      "storyId": "US-047",
      "acId": "US-047-AC-03",
      "personaId": "PER-ADMIN",
      "handoff": "released reservations"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": "5",
      "stageId": "STG-OPERATIONS",
      "storyId": "US-047",
      "acId": "US-047-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "retriggered placement"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": "6",
      "stageId": "STG-OPERATIONS",
      "storyId": "US-048",
      "acId": "US-048-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "change event"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": "7",
      "stageId": "STG-OPERATIONS",
      "storyId": "US-048",
      "acId": "US-048-AC-02",
      "personaId": "PER-ADMIN",
      "handoff": "status change event"
    },
    {
      "journeyId": "JRN-10",
      "stepNo": "8",
      "stageId": "STG-OPERATIONS",
      "storyId": "US-048",
      "acId": "US-048-AC-04",
      "personaId": "PER-ADMIN",
      "handoff": "change order"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": "1",
      "stageId": "STG-ACCESS",
      "storyId": "US-011",
      "acId": "US-011-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "buyer session"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": "2",
      "stageId": "STG-CART",
      "storyId": "US-002",
      "acId": "US-002-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "cart"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": "3",
      "stageId": "STG-CART",
      "storyId": "US-053",
      "acId": "US-053-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "delivery address and method"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": "4",
      "stageId": "STG-PAYMENTS",
      "storyId": "US-054",
      "acId": "US-054-AC-02",
      "personaId": "PER-BUYER",
      "handoff": "card payment option"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": "5",
      "stageId": "STG-PAYMENTS",
      "storyId": "US-054",
      "acId": "US-054-AC-01",
      "personaId": "PER-BUYER",
      "handoff": "card payment"
    },
    {
      "journeyId": "JRN-11",
      "stepNo": "6",
      "stageId": "STG-ORDERCAPTURE",
      "storyId": "US-030",
      "acId": "US-030-AC-01",
      "personaId": "PER-ADMIN",
      "handoff": "order summary id"
    }
  ],
  "sourceFiles": {
    "acceptance-criteria.csv": "id,storyId,type,tags,scenario,given,when,then,evidence,sourceIds,verificationStatus,status\nUS-001-AC-01,US-001,Positive,@positive @opt-cap005-01 @opt-cap005-02 @opt-cap005-04,Quantity rule is shown and applied,\"an authorized buyer opens a product with a configured purchase quantity rule | the rule display is enabled with minimum 5, maximum 50 and increment 5\",selects a valid quantity,\"minimum 5, maximum 50 and increment 5 are shown and the selected quantity is accepted\",\"Product page quantity display and accepted cart quantity; rule display on the product page from screen map, SRC-001 documents rule values only\",SRC-001;SRC-004,NOT RUN,\nUS-001-AC-02,US-001,Negative,@negative @opt-cap005-01 @opt-cap005-08,Reject or correct an invalid quantity,\"a cart line with a valid quantity | the configured rule is minimum 5, maximum 50, increment 5\",the buyer sets a quantity that is not a multiple of the increment,the cart line does not keep that quantity,Cart line quantity after each invalid attempt,SRC-001;SRC-004,NOT RUN,\nUS-002-AC-01,US-002,Positive,@positive @opt-cap005-01 @opt-cap005-03,Review cart lines and subtotal,an authorized buyer has a cart with a priced product at a valid quantity and no promotion,the buyer reviews the cart,\"the product, quantity and product subtotal are displayed\",Cart line and subtotal display,SRC-002;SRC-004,NOT RUN,\nUS-002-AC-02,US-002,Positive,@positive @opt-cap005-01,Change a cart line to a valid quantity,a cart line with a valid quantity,the buyer changes the quantity to a valid value,the cart line and product subtotal recalculate,Recalculated cart line and product subtotal,SRC-002;SRC-004,NOT RUN,\nUS-002-AC-03,US-002,Permission,@permission @opt-cap005-01,Deny access to another account cart,a buyer is authorized for Account A and not for Account B,the buyer attempts to open or change a cart line belonging to Account B,\"access is denied without exposing product, price or quantity and no cart line changes\",\"Access denial response and unchanged Account B cart line; cross-account denial not in excerpts, sharing behavior inferred\",SRC-002;SRC-004,NOT RUN,\nUS-002-AC-04,US-002,Positive,@positive @opt-cap005-01,Remove the last cart line,a cart with one cart line,the buyer removes the last line,the line is removed | the empty-cart state appears,Empty-cart state and cart line count of zero,SRC-002;SRC-004,NOT RUN,\nUS-003-AC-01,US-003,Positive,@positive @opt-cap006-01 @opt-cap006-02 @opt-cap006-03 @opt-cap006-04,Submit a purchase-order checkout,an authorized buyer on an active account has a valid cart | delivery and tax are configured | a published purchase-order component is available | the buyer has entered a valid purchase-order reference and reviewed the recalculated charges,the buyer submits the order,an order confirmation reference is shown,Confirmation reference and the created order record; purchase-order field not in excerpts; SRC-003 documents order creation on place order,SRC-002;SRC-003,NOT RUN,\nUS-003-AC-02,US-003,Negative,@negative @opt-cap006-01,Block a missing purchase-order reference,an authorized buyer has a valid cart | the purchase-order reference is empty,the buyer attempts to submit the order,submission is blocked with an actionable error and no confirmation reference is issued,Validation error and absence of confirmation reference; validation message not in excerpts,SRC-002;SRC-003,NOT RUN,\nUS-003-AC-03,US-003,Failure,@failure @opt-cap006-01,Reconcile an uncertain submission before retry,the buyer has submitted a purchase-order checkout and the outcome is pending or failed,the buyer attempts to retry the submission,the existing pending or failed submission status is shown | no second order reference is created,\"Submission status and single order record; duplicate prevention inferred; SRC-003 says Start Checkout reuses an existing session ; Edge case, owner decision OQ-01: not tested\",SRC-002;SRC-003,NOT RUN,NOT AUTOMATED\nUS-004-AC-01,US-004,Positive,@positive @opt-cap007-01 @opt-cap007-02 @opt-cap007-03,Enable a business account as a buyer,a B2B LWR store exists | a business account exists | a contact exists on the account | the account currency is set,the administrator selects Enable as Buyer on the business account,the business account is enabled as a buyer account,Account record shows buyer enabled,SRC-085;SRC-086,NOT RUN,\nUS-004-AC-02,US-004,Positive,@positive @opt-cap007-01 @opt-cap007-02,Enable a person account as a buyer,a B2B LWR store exists | a person account exists,the administrator enables the person account as a buyer account,the person account is enabled as a buyer account,Account record shows buyer enabled for the person account,SRC-085,NOT RUN,\nUS-004-AC-03,US-004,Positive,@positive @opt-cap007-01 @opt-cap007-04 @opt-cap007-05,Enable a contact as a customer user,\"a business account is enabled as a buyer | a contact exists on the account | an External Apps license or higher, a profile and the Buyer permission set are available\",the administrator enables the contact as a customer user,the contact is enabled as a customer user for the buyer account,\"A customer user exists for the contact with the chosen license, profile and permission set\",SRC-086,NOT RUN,\nUS-004-AC-04,US-004,Permission,@permission @opt-cap007-05,Deny store access without the Buyer permission set,a contact is enabled as a customer user | that customer user has no Buyer permission set,the customer user signs in to the store,store access is denied,Store access is denied for the contact,SRC-032,NOT RUN,\nUS-005-AC-01,US-005,Positive,@positive @opt-cap008-01 @opt-cap008-04,Assign buyer accounts to an account-based buyer group,an account-based buyer group exists | buyer accounts exist | an administrator has permission to manage buyer group members,the administrator assigns buyer accounts to the buyer group,the accounts are listed as buyer group members,Buyer group member records for the assigned accounts,SRC-087,NOT RUN,\nUS-005-AC-02,US-005,Positive,@positive @opt-cap008-01 @opt-cap008-03 @opt-cap008-05 @opt-cap008-06,Associate a buyer group with a store,an account-based buyer group exists | a B2B store exists | entitlement policies and price books exist for the buyer population,the administrator associates the buyer group with the store,the store is associated with the buyer group,Buyer group store association record,SRC-085;SRC-088,NOT RUN,\nUS-005-AC-03,US-005,Permission,@permission @opt-cap008-07,Deny unassigning another user's account without Modify All Data,an account was added to the buyer group by another user | a user can edit the buyer group but does not have Modify All Data on Buyer Group,the user attempts to unassign the account from the buyer group,the unassignment is denied | the account remains a buyer group member,Permission response and remaining buyer group member record,SRC-087,NOT RUN,\nUS-006-AC-01,US-006,Positive,@positive @opt-cap011-01 @opt-cap011-02,View profile details,\"an authenticated buyer exists | the buyer account and contact exist | the My Account, Profile and Change Password pages are available\",the buyer opens the Profile page,profile details for the buyer are shown,Profile page displays buyer profile details,SRC-004;SRC-076;SRC-083,NOT RUN,\nUS-006-AC-02,US-006,Positive,@positive @opt-cap011-01 @opt-cap011-02,Change the account password,an authenticated buyer exists | the Change Password page is available,the buyer submits a valid password change,the password is changed and the page shows the success state,\"Change Password page success state; success and validation display inferred, not in excerpts\",SRC-004;SRC-083,NOT RUN,\nUS-006-AC-03,US-006,Failure,@failure @opt-cap011-01 @opt-cap011-08,Reject a password change with validation feedback,an authenticated buyer is on the Change Password page,the buyer submits a new password that fails configured validation,validation feedback is shown | the password is not changed,\"Validation feedback on the Change Password page and unchanged password state; success and validation display inferred, not in excerpts\",SRC-004;SRC-083,NOT RUN,\nUS-007-AC-01,US-007,Positive,@positive @opt-cap011-01 @opt-cap011-02 @opt-cap011-03 @opt-cap011-04,Add a saved address,an authenticated buyer exists | the buyer account and contact exist | the Address List and Address Form pages are available,the buyer saves a billing or shipping address,the address appears in the Address List with the selected type,Address List row and Contact Point Address record for the buyer account,SRC-004;SRC-076;SRC-089,NOT RUN,\nUS-007-AC-02,US-007,Positive,@positive @opt-cap011-01 @opt-cap011-03 @opt-cap011-04,Edit a saved address,an authenticated buyer has a saved billing address | the Address List and Address Form pages are available,the buyer saves an edit to the saved address,the updated address appears in the Address List,Updated Address List row and Contact Point Address record,SRC-004;SRC-076;SRC-089,NOT RUN,\nUS-007-AC-03,US-007,Failure,@failure @opt-cap011-01 @opt-cap011-06,Reject a non-ISO country or state value,an authenticated buyer is on the Address Form page,the buyer submits a country or state value that is not an ISO code,the address is not saved with that value,No Contact Point Address record stores a non-ISO country or state value,SRC-004;SRC-076;SRC-089,NOT RUN,\nUS-007-AC-04,US-007,Boundary,@boundary @opt-cap011-01 @opt-cap011-03 @opt-cap011-05,Reject an address above the account limit,\"the buyer account has 2,000 contact point addresses | the buyer is on the Address Form page\",the buyer submits another address,\"the address is not saved | the account still has 2,000 contact point addresses\",\"Account Contact Point Address count remains 2,000 and no new address appears; storefront behavior at the limit inferred from admin documentation ; Platform limit, owner decision OQ-04: not tested\",SRC-004;SRC-076;SRC-089,NOT RUN,NOT AUTOMATED\nUS-008-AC-01,US-008,Positive,@positive @opt-cap011-01 @opt-cap011-03 @opt-cap011-13 @opt-cap011-14,Remove the only saved address,an authenticated buyer has one saved address | the Address List page is available,the buyer removes the saved address,the address is removed from the Address List | the empty state is shown,Address List empty state and Contact Point Address record removal,SRC-004;SRC-076;SRC-089,NOT RUN,\nUS-008-AC-02,US-008,Negative,@negative @opt-cap011-01 @opt-cap011-03 @opt-cap011-14,Cancel removal of a saved address,an authenticated buyer has a saved address | the Address List page is available,the buyer cancels the delete confirmation,the address remains in the Address List,\"Address List still shows the saved address; delete confirmation from screen keyStates, not in excerpts\",SRC-004;SRC-076;SRC-089,NOT RUN,\nUS-009-AC-01,US-009,Positive,@positive @opt-cap009-01 @opt-cap009-02 @opt-cap009-03 @opt-cap009-04 @opt-cap009-05,Register a buyer from the Register page,the store is published | site membership is configured for the customer profile | self-registration is enabled with an account record type and optional permission set group,the visitor submits the registration form with valid details,a buyer account is created for the visitor | the Register page shows a success or verification-pending state,\"Buyer account record and Register page confirmation state; display state from screen keyStates, not in excerpts\",SRC-030;SRC-083,NOT RUN,\nUS-009-AC-02,US-009,Boundary,@boundary @opt-cap009-01 @opt-cap009-04 @opt-cap009-06,Assign the maximum default buyer groups,self-registration is configured with 20 default account-based buyer groups,the visitor completes self-registration,the new buyer account is assigned to the 20 default buyer groups,Buyer group membership records show 20 default groups,SRC-030,NOT RUN,\nUS-009-AC-03,US-009,Failure,@failure @opt-cap009-01 @opt-cap009-08,Reject an invalid registration form,the Register page is available with self-registration enabled,the visitor submits the registration form with invalid or missing details,the Register page shows an error state | no buyer account is created,\"Register page error state and no new buyer account record; display state from screen keyStates, not in excerpts\",SRC-030;SRC-083,NOT RUN,\nUS-010-AC-01,US-010,Positive,@positive @opt-cap010-01 @opt-cap010-02 @opt-cap010-03,Browse the store as a guest,guest access is enabled | entitlements and price books are assigned to the market | product field-level security allows guest search fields,the guest shopper browses the store,the guest sees products allowed by the guest buyer profile entitlements,Guest storefront product view,SRC-084,NOT RUN,\nUS-010-AC-02,US-010,Positive,@positive @opt-cap010-01 @opt-cap010-04,Keep a guest cart after sign-in,Preserve Guest Cart is enabled | the guest has items in the cart,the guest signs in to the store,the guest cart items remain in the cart,Cart lines before and after sign-in,SRC-084,NOT RUN,\nUS-010-AC-03,US-010,Failure,@failure @opt-cap010-01,Block guest browsing when guest access is disabled,guest access is disabled for the store,an unauthenticated shopper opens the store,guest browsing is not available | the shopper cannot view guest products,Guest buyer profile has no assigned buyer groups and the storefront shows no guest products,SRC-084,NOT RUN,\nUS-011-AC-01,US-011,Positive,@positive @opt-cap012-01 @opt-cap012-02 @opt-cap012-03,Sign in from the Login page,the Experience Cloud site login pages are configured and published | a registered buyer user exists,the buyer submits valid sign-in credentials,the buyer is signed in to the store,Signed-in session,SRC-083,NOT RUN,\nUS-011-AC-02,US-011,Positive,@positive @opt-cap012-01 @opt-cap012-02,Submit a forgot-password request,the Forgot Password page is available,the buyer submits the Forgot Password form,the page shows the submitted state,\"Forgot Password page submitted state; display state from screen keyStates, not in excerpts\",SRC-083,NOT RUN,\nUS-011-AC-03,US-011,Failure,@failure @opt-cap012-01 @opt-cap012-06,Reject invalid login credentials,the Login page is available,the buyer submits invalid sign-in credentials,the Login page shows a validation error,\"Validation error on the Login page and no signed-in session; display state from screen keyStates, not in excerpts\",SRC-083,NOT RUN,\nUS-012-AC-01,US-012,Positive,@positive @opt-cap013-01 @opt-cap013-02 @opt-cap013-04 @opt-cap013-05 @opt-cap013-07,Switch to an external managed account and buy for it,the buyer manager has the Buyer Manager permission set with system permissions and Customer Community Plus | accounts are in buyer groups assigned to the same store | a business external managed account is configured with Buy For access | Account Switcher is on the profile menu,the buyer manager selects the external managed account from Account Switcher,the store context switches to the external account | the buyer manager can place an order for that account,Effective account context and order reference for the external account,SRC-032;SRC-085;SRC-090,NOT RUN,\nUS-012-AC-02,US-012,Permission,@permission @opt-cap013-01 @opt-cap013-03,Deny user management without delegated rights,the buyer manager can switch to the external account with Buy For access | the buyer manager lacks delegated external user administration,the buyer manager attempts to manage users for the external account,user management is denied | external account users remain unchanged,Permission response and external account user list,SRC-090,NOT RUN,\nUS-012-AC-03,US-012,Boundary,@boundary @opt-cap013-06,Stop at the external managed account limit,the buyer manager has 200 external managed accounts,an administrator attempts to configure another external managed account for the buyer manager,the additional external managed account is not created | the count remains 200,\"External Managed Account count remains 200; behavior beyond 200 inferred from the documented limit ; Platform limit, owner decision OQ-04: not tested\",SRC-090,NOT RUN,NOT AUTOMATED\nUS-018-AC-01,US-018,Positive,@positive @opt-cap019-01 @opt-cap019-02 @opt-cap019-03 @opt-cap019-04,Assign price books to the store and buyer group,products with price book entries exist | market and currency setup exists | a store and buyer group exist,the administrator assigns price books to the store and buyer group,the assigned price books are available for the buyer context,Store and buyer group price book assignments,SRC-010;SRC-011;SRC-027;SRC-028,NOT RUN,\nUS-018-AC-02,US-018,Positive,@positive @opt-cap019-01 @opt-cap019-02,Resolve a product price for a buyer,a product has a price book entry in the buyer price book,the buyer views the product price,the product shows the lowest price among the store's price books,Displayed product price and matching price book entry,SRC-028,NOT RUN,\nUS-018-AC-03,US-018,Negative,@negative @opt-cap019-01,Ignore an unassigned price book,a price book is not assigned to the store or buyer group,the buyer views the product price,the unassigned price book entry is not used for the displayed price,Displayed price does not match the unassigned price book entry; exclusion of unassigned price books inferred,SRC-010;SRC-027,NOT RUN,\nUS-019-AC-01,US-019,Positive,@positive @opt-cap020-01 @opt-cap020-02 @opt-cap020-03,Apply a quantity tier adjustment,price book entries exist | a pricing procedure is configured | a price adjustment schedule has quantity tiers,the buyer quantity reaches a configured tier,the tier price adjustment applies to the product price,Applied price adjustment schedule and displayed tier price,SRC-011;SRC-093,NOT RUN,\nUS-019-AC-02,US-019,Boundary,@boundary @opt-cap020-01,Apply the adjacent tier at a configured boundary,a tier starts at a whole quantity,the buyer enters a fractional quantity just below that tier start,the lower tier applies and the fractional quantity still shows in the cart,Displayed price at the tier boundary matches the configured tier,SRC-093,NOT RUN,\nUS-019-AC-03,US-019,Positive,@positive @opt-cap020-01,Apply an override tier price,a tier uses Override exact selling price,the buyer quantity reaches that tier,the product price equals the override price,Displayed product price equals the override price,SRC-093,NOT RUN,\nUS-020-AC-01,US-020,Positive,@positive @opt-cap021-01 @opt-cap021-02 @opt-cap021-03 @opt-cap021-04,Apply a contract price for a contracted buyer,Commerce pricing entitlements are configured | a contracted buyer and contracted product exist | price books and pricing procedures are configured,the contracted buyer views the contracted product price,the contract price replaces the standard price book price on store pages,Contract price book entry and displayed buyer price,SRC-094,NOT RUN,\nUS-020-AC-02,US-020,Positive,@positive @opt-cap021-01 @opt-cap021-03,Resolve contract pricing through the pricing procedure,a contract price and a volume adjustment exist,the buyer quantity meets the volume condition,the volume adjustment applies on top of the contract price,Displayed price includes the volume adjustment over the contract price,SRC-094,NOT RUN,\nUS-021-AC-01,US-021,Positive,@positive @opt-cap022-01 @opt-cap022-02 @opt-cap022-03 @opt-cap022-04,Create a promotion targeted to a buyer group and category,promotion segments and rules exist | products or categories are available to target | store and buyer group assignments exist,the administrator creates a promotion with an audience and target,the promotion is saved with its audience and target,Promotion record with eligibility rule and target,SRC-029;SRC-004,NOT RUN,\nUS-021-AC-02,US-021,Positive,@positive @opt-cap022-01,Apply an eligible promotion in the cart,a promotion is active for the buyer group and targeted product,an eligible buyer adds the targeted product to the cart,the eligible promotion discount is applied to the cart price,Cart line and applied promotion showing the discount,SRC-003;SRC-004,NOT RUN,\nUS-021-AC-03,US-021,Negative,@negative @opt-cap022-01,Skip a promotion when the buyer is ineligible,a promotion targets a buyer group that does not include the buyer,the buyer adds the targeted product to the cart,the promotion is not applied to the cart,Cart shows no applied promotion for the ineligible buyer; buyer group eligibility inferred from SRC-029 audience rules,SRC-029;SRC-004,NOT RUN,\nUS-022-AC-01,US-022,Positive,@positive @opt-cap023-01 @opt-cap023-02 @opt-cap023-03,Apply a valid coupon code,a manual promotion and coupon exist | the Promotions component is on the Cart page | the buyer has an eligible cart,the buyer enters a valid coupon code,the promotion is applied and the cart price adjustment is shown,Applied promotion and cart price adjustment on the Cart page,SRC-004;SRC-021;SRC-029,NOT RUN,\nUS-022-AC-02,US-022,Positive,@positive @opt-cap023-01,Show applied promotions and adjustments,a coupon is applied to the buyer cart,the buyer views the cart summary,the applied promotion and cart price adjustment are displayed,Cart summary with applied promotion and adjustment,SRC-004;SRC-021,NOT RUN,\nUS-022-AC-03,US-022,Negative,@negative @opt-cap023-01 @opt-cap023-04,Do not apply a coupon to a quoted cart,the buyer cart contains quoted items,the buyer enters a coupon code,the coupon is not applied to the quoted cart,Cart shows no coupon adjustment for the quoted item,SRC-091,NOT RUN,\nUS-023-AC-01,US-023,Positive,@positive @opt-cap024-01 @opt-cap024-02 @opt-cap024-04,Request a quote from the Product Detail page,Quotes are enabled in Quotes Settings | the Request Quote for Product component is on the product page | the buyer has entered a quantity and target price,the buyer submits the quote request,the quote request is created and the Quote Confirmation page is shown,\"Quote record with line item and Quote Confirmation page; Quote Confirmation page from screen keyStates, not in excerpts; target price documented for cart requests (SRC-091)\",SRC-080;SRC-091,NOT RUN,\nUS-023-AC-02,US-023,Positive,@positive @opt-cap024-01 @opt-cap024-03,Request a quote from the cart,the buyer has products in the cart | the Request Quote component is on the Cart page,the buyer requests a quote for the cart items,a quote is created with the requested cart items,Quote record and quote line items for the cart products,SRC-080;SRC-091,NOT RUN,\nUS-023-AC-03,US-023,Negative,@negative @opt-cap024-01 @opt-cap024-05,Do not apply a coupon to quoted items,the buyer cart contains quoted items,the buyer applies a coupon to the cart,the coupon is not applied to the quoted items,Quoted cart lines show no promotion or coupon adjustment,SRC-091,NOT RUN,\nUS-024-AC-01,US-024,Positive,@positive @opt-cap025-01 @opt-cap025-03,View the quote list,the buyer has quotes | the Quote List page is available,the buyer opens the Quote List page,the quotes and their statuses are listed,Quote List page with quote rows and statuses; Quote List page name from screen map; SRC-091 states buyers see status updates in the store,SRC-080;SRC-091,NOT RUN,\nUS-024-AC-02,US-024,Positive,@positive @opt-cap025-01 @opt-cap025-02 @opt-cap025-03,View quote details and notes,a quote exists with line items and notes | the Quote Details and Quote Summary Details pages are available,the buyer opens the quote details,\"quote details, line items, notes and status are shown\",\"Quote Details page showing line items, notes and status\",SRC-080;SRC-091,NOT RUN,\nUS-024-AC-03,US-024,Positive,@positive @opt-cap025-01 @opt-cap025-06,Show empty Quote List state,the buyer has no quotes,the buyer opens the Quote List page,the Quote List page shows the empty state,\"Empty state on the Quote List page; empty state from screen keyStates, not in excerpts\",SRC-004;SRC-080,NOT RUN,\nUS-025-AC-01,US-025,Positive,@positive @opt-cap026-01 @opt-cap026-02 @opt-cap026-03,Accept an approved quote and copy items to the cart,an approved quote exists for the buyer | the Quote Summary Details page has the Accept Quote and Buy and Copy Quote to Cart components,the buyer accepts the approved quote,quoted items are added to the cart at approved prices,Cart lines for the quoted items at approved prices,SRC-080;SRC-091,NOT RUN,\nUS-025-AC-02,US-025,Positive,@positive @opt-cap026-02 @opt-cap026-07,Request renegotiation of an approved quote,an approved quote exists for the buyer | the Quote Summary Details page has the Renegotiate or Decline Quote component,the buyer requests renegotiation with comments,the quote is returned to the seller with the buyer's comments,Quote shows the renegotiation comment; status change per target org,SRC-080;SRC-091,NOT RUN,\nUS-025-AC-03,US-025,Negative,@negative @opt-cap026-01 @opt-cap026-02,Do not accept a quote that is not approved,a quote exists for the buyer but is not approved,the buyer opens the quote's Quote Summary Details page,no accept action is offered for the quote,Quote Summary Details shows no Accept Quote & Buy action; cart unchanged,SRC-080;SRC-091,NOT RUN,\nUS-026-AC-01,US-026,Positive,@positive @opt-cap047-01 @opt-cap047-02 @opt-cap047-03 @opt-cap047-04,Create and save a cart,advanced cart management is enabled | the Cart List and Cart Detail pages are available | the buyer is authenticated,the buyer saves a cart from the Cart Detail page,the saved cart appears on the Cart List page,Cart List entry and saved cart detail,SRC-004;SRC-077,NOT RUN,\nUS-026-AC-02,US-026,Positive,@positive @opt-cap047-01,Share a saved cart with a collaborator,the buyer has a saved cart | cart collaboration is enabled,the buyer shares the saved cart with a collaborator,\"the collaborator sees the shared cart with the access level given (View, Edit or Checkout)\",Cart collaborator entry and shared cart access,SRC-077,NOT RUN,\nUS-026-AC-03,US-026,Boundary,@boundary @opt-cap047-01 @opt-cap047-08,Stop at the saved cart limit,the buyer has 100 saved carts,the buyer attempts to save another cart,the additional cart is not saved and the saved cart count remains 100,\"Saved cart count remains 100 and the additional cart is absent; behavior beyond 100 inferred from documented limit ; Platform limit, owner decision OQ-04: not tested\",SRC-004;SRC-077,NOT RUN,NOT AUTOMATED\nUS-026-AC-04,US-026,Negative,@negative @opt-cap047-06,Block saved carts for a guest shopper,a guest shopper is not authenticated,the guest shopper attempts to use saved cart actions,saved cart actions are unavailable to the guest,\"Guest session cannot access saved cart actions; guest restriction from capability limits, not excerpts\",SRC-077,NOT RUN,\nUS-027-AC-01,US-027,Positive,@positive @opt-cap048-01,Add multiple products from Quick Order,the Quick Order page and Quick Order component are configured | the buyer is authenticated,the buyer enters SKUs on the Quick Order page and adds the lines to the cart,the matching products are added to the cart,Cart lines for the entered SKUs,SRC-004,NOT RUN,\nUS-027-AC-02,US-027,Failure,@failure @opt-cap048-01 @opt-cap048-04,Show Quick Order error state for an invalid SKU,the Quick Order page is available,the buyer submits a SKU line that cannot be resolved,the Quick Order page shows an error state and the unresolved line is not added to the cart,\"Quick Order error state and cart lines exclude the unresolved SKU; error state from screen keyStates, not in excerpts\",SRC-004,NOT RUN,\nUS-028-AC-01,US-028,Positive,@positive @opt-cap049-01 @opt-cap049-02,Save a cart as an order template,the store supports order templates | Product Detail Purchase Options and Cart Detail settings are configured,the buyer saves a cart as an order template,the order template appears on the Order Templates list page,Order Templates list entry for the saved template,SRC-004;SRC-081,NOT RUN,\nUS-028-AC-02,US-028,Positive,@positive @opt-cap049-01,Add an order template back to the cart,the buyer has a saved order template,the buyer adds the order template to the cart,the template products are added to the cart,Cart lines matching the order template products,SRC-004;SRC-081,NOT RUN,\nUS-028-AC-03,US-028,Positive,@positive @opt-cap049-01 @opt-cap049-06,Show empty Order Templates list,the buyer has no saved order templates,the buyer opens the Order Templates list page,the Order Templates list page shows the empty state,\"Empty state on the Order Templates list page; empty state from screen keyStates, not in excerpts\",SRC-004;SRC-081,NOT RUN,\nUS-029-AC-01,US-029,Positive,@positive @opt-cap033-01 @opt-cap033-02 @opt-cap033-03,\"Configure a shipping profile, zone and rate\",shipping providers or native shipping setup exist | locations and shipping profiles are available,the administrator configures a shipping zone and rate in the shipping profile,the shipping profile stores the zone and rate for checkout,\"Shipping profile, zone and rate configuration records\",SRC-082;SRC-095;SRC-097,NOT RUN,\nUS-029-AC-02,US-029,Positive,@positive @opt-cap033-01 @opt-cap033-04,Enable split shipment for delivery addresses,the store uses current checkout components | shipping to multiple addresses is enabled,a registered buyer opens checkout,the Shipping Address component shows the Ship to Multiple Addresses button,Split Shipment page shows delivery address assignments,SRC-082,NOT RUN,\nUS-029-AC-03,US-029,Negative,@negative @opt-cap033-01 @opt-cap033-05,Exclude unsupported products from split shipment,shipping to multiple addresses is enabled | the cart contains a subscription product,the buyer opens the Split Shipment page,the subscription product cannot be split across delivery addresses,\"Split Shipment page leaves the unsupported product unassigned; SRC-082 states no support, storefront response inferred\",SRC-082,NOT RUN,\nUS-030-AC-01,US-030,Positive,@positive @opt-cap027-01 @opt-cap027-02 @opt-cap027-03,Create order summary records after checkout,the Create Order Summary flow is active | checkout order creation is configured,an order is activated,an order summary is created for the order,OrderSummary record for the order; order product summaries not in excerpts,SRC-035,NOT RUN,\nUS-030-AC-02,US-030,Negative,@negative @opt-cap027-01,Do not create an order summary for an unactivated order,the Create Order Summary flow is active | an order exists that is not activated,the order is saved without activation,no order summary is created,No OrderSummary for the unactivated order,SRC-035,NOT RUN,\nUS-031-AC-01,US-031,Positive,@positive @opt-cap028-01 @opt-cap028-02 @opt-cap028-03,View previous orders in My Account,the buyer has order records | Order List and Order Details components are on Experience Builder pages,the buyer opens the Orders page,previous orders and their summaries are listed,Orders page showing previous order rows,SRC-004;SRC-076,NOT RUN,\nUS-031-AC-02,US-031,Positive,@positive @opt-cap028-01,View order details,the buyer has an order with delivery groups and product summaries,the buyer opens the order detail page,\"the order amounts, status and products are shown\",\"Order Details page with amounts, status and products\",SRC-004;SRC-076,NOT RUN,\nUS-031-AC-03,US-031,Positive,@positive @opt-cap028-01 @opt-cap028-09,Show empty order history state,the buyer has no previous orders,the buyer opens the Orders page,the Orders page shows the empty state,\"Empty state on the Orders page; empty state from screen keyStates, not in excerpts\",SRC-004;SRC-076,NOT RUN,\nUS-033-AC-01,US-033,Positive,@positive @opt-cap030-01 @opt-cap030-02 @opt-cap030-03,View subscription products and terms,Salesforce Pricing and Revenue Cloud setup is available as applicable | the Subscriptions page and Subscription Card component are configured,the buyer opens the Subscriptions page,the buyer subscription products and terms are shown,Subscriptions page and Subscription Card showing products and terms,SRC-080;SRC-100,NOT RUN,\nUS-033-AC-02,US-033,Positive,@positive @opt-cap030-01,View subscription history,the buyer has a subscription with an amendment,the buyer opens the subscription history,the timeline shows the amendment,Subscription history timeline shows the amendment,SRC-100,NOT RUN,\nUS-033-AC-03,US-033,Positive,@positive @opt-cap030-01 @opt-cap030-09,Show empty Subscriptions page,the buyer has no subscription products,the buyer opens the Subscriptions page,the Subscriptions page shows the empty state,\"Empty state on the Subscriptions page; empty state from screen keyStates, not in excerpts\",SRC-004;SRC-080,NOT RUN,\nUS-034-AC-01,US-034,Positive,@positive @opt-cap031-01 @opt-cap031-02 @opt-cap031-03,Route an ordered line to a location and reserve inventory,Order Management and inventory configuration is available as applicable | routing and fulfillment flows are configured | inventory exists at a location,the ordered line is routed to the location,a fulfillment order is created for the location and delivery method,Fulfillment order record for the location and delivery method,SRC-034;SRC-036,NOT RUN,\nUS-034-AC-02,US-034,Positive,@positive @opt-cap031-01,Assign fulfillment work to the routed location,fulfillment work exists for an ordered line,the inventory specialist opens the fulfillment work,the work shows the assigned inventory location and line,Fulfillment work record with assigned location and line,SRC-034;SRC-035,NOT RUN,\nUS-036-AC-01,US-036,Positive,@positive @opt-cap034-01 @opt-cap034-02 @opt-cap034-03 @opt-cap034-04,Calculate estimated tax on cart lines,products are assigned tax policies | a tax engine or tax service is configured | checkout calculators are configured,the buyer enters a delivery address at checkout,the tax calculator runs and tax is shown for the cart lines,Cart and checkout tax estimate for the buyer cart,SRC-003;SRC-021,NOT RUN,\nUS-036-AC-02,US-036,Positive,@positive @opt-cap034-01 @opt-cap034-06,Recalculate tax after selecting a shipping method,the buyer has entered a delivery address,the buyer selects a shipping method,tax is recalculated,Tax is recalculated after shipping method selection,SRC-021,NOT RUN,\nUS-036-AC-03,US-036,Negative,@negative @opt-cap034-01,Show checkout validation state when tax calculation fails,checkout calculators are configured | the tax service does not return a tax result,the buyer continues through checkout,checkout status returns a calculator failure,Checkout validation error state and missing tax result,SRC-021;SRC-022,NOT RUN,\nUS-037-AC-01,US-037,Positive,@positive @opt-cap035-01 @opt-cap035-02 @opt-cap035-03,Store tax on order lines,Order Management flows are configured | tax calculation results exist for the order,the order is processed,tax amounts are stored on the order lines,Order line tax amounts and order tax summary; order line tax storage inferred,SRC-034;SRC-036;SRC-096,NOT RUN,\nUS-037-AC-02,US-037,Positive,@positive @opt-cap035-01 @opt-cap035-04,Create fulfillment order item taxes,an order has tax amounts | fulfillment processing is configured,fulfillment order lines are created,fulfillment order item tax records are created for the lines,Fulfillment order item tax records for the lines,SRC-034,NOT RUN,\nUS-038-AC-01,US-038,Positive,@positive @opt-cap036-01 @opt-cap036-02 @opt-cap036-03,Cancel an eligible item before shipment,Order Management cancel flows and eligibility rules are configured | an order item is not yet shipped,the service agent cancels the eligible order item,\"the item is canceled, a change order is created and the order summary totals are updated\",Canceled order item status and updated order summary,SRC-035;SRC-037,NOT RUN,\nUS-038-AC-02,US-038,Positive,@positive @opt-cap036-01,Cancel all eligible items,an order summary has several eligible items,the agent runs Cancel All,all eligible items are canceled,All eligible order items canceled and order summary updated,SRC-037,NOT RUN,\nUS-038-AC-03,US-038,Negative,@negative @opt-cap036-04,Allocated or fulfilled item is not listed for cancel,an order item is allocated or fulfilled,the agent runs the Cancel Item flow for the order summary,the item is not listed for cancellation,Cancel Item flow eligible items list excludes the allocated or fulfilled item,SRC-037,NOT RUN,\nUS-039-AC-01,US-039,Positive,@positive @opt-cap037-01 @opt-cap037-02 @opt-cap037-03,Create a return order for a delivered product,Order Management returns flows are configured | return eligibility and return order configuration exist | an order product is delivered,the service specialist creates a return order for the delivered product,a return order is created for the delivered product,Return order record for the delivered product,SRC-035;SRC-117,NOT RUN,\nUS-039-AC-02,US-039,Positive,@positive @opt-cap037-06,Add a return fee to a return order,a fee product and fee process are set up | a return order is being created,the agent specifies a return fee for an item,a return order line item of type Fee is created,Return order line item of type Fee for the specified fee product,SRC-117,NOT RUN,\nUS-039-AC-03,US-039,Negative,@negative @opt-cap037-04,No refund before an RMA return is closed,an RMA return order exists and is not Closed,the return order is saved with items not yet returned,no refund is processed,No refund processed for the open RMA return,SRC-035,NOT RUN,\nUS-042-AC-01,US-042,Positive,@positive @opt-cap040-01 @opt-cap040-02 @opt-cap040-03 @opt-cap040-04,Configure a payment gateway and method,a payment provider account exists | checkout page components are configured | Salesforce Payments or a third-party payment service setup exists,\"the administrator selects Alternate Provider and a gateway in Settings, Checkout, Payments\",checkout uses that gateway,Payment gateway configuration and enabled payment method record,SRC-102,NOT RUN,\nUS-042-AC-02,US-042,Positive,@positive @opt-cap040-01,Show enabled payment methods to the buyer,a payment method is enabled for the store,the buyer reaches the payment step at checkout,the enabled payment method is shown for selection,Payment method shown on the Checkout page,SRC-019;SRC-101,NOT RUN,\nUS-042-AC-03,US-042,Negative,@negative @opt-cap040-01,Do not show a disabled payment method,a payment provider or payment method is not enabled for the store,the buyer views payment methods at checkout,the disabled payment method is not shown,Checkout payment options exclude the disabled method; hiding a disabled method inferred from SRC-101,SRC-019;SRC-023,NOT RUN,\nUS-043-AC-01,US-043,Positive,@positive @opt-cap041-01 @opt-cap041-02 @opt-cap041-03 @opt-cap041-04,Accept a tokenized payment,checkout payment processing is configured | a gateway is configured | Order Management payment flows are configured,the buyer submits a tokenized payment,the payment is accepted for the checkout,Payment accepted for the checkout,SRC-023,NOT RUN,\nUS-043-AC-03,US-043,Negative,@negative @opt-cap041-01,Invalidate payment when the cart changes,a payment is set after the billing address,the buyer changes the cart,the payment is invalidated and the billing address is cleared,Payment invalidated and billing address cleared,SRC-023,NOT RUN,\nUS-044-AC-01,US-044,Positive,@positive @opt-cap042-01 @opt-cap042-02 @opt-cap042-03,Poll a pending payment status,asynchronous checkout and payment processing are configured | polling or event handling is configured,the payment processing status is pending,checkout status returns 202 while processing and 200 when complete,Checkout pending payment state and status polling record,SRC-022,NOT RUN,\nUS-044-AC-02,US-044,Positive,@positive @opt-cap042-01 @opt-cap042-04,Record a gateway error during checkout,a gateway is configured for checkout,the payment gateway returns an error,the payment failure state is recorded on the checkout,Recorded payment failure state and checkout error response; gateway error handling not in excerpts,SRC-013;SRC-022;SRC-023,NOT RUN,\nUS-045-AC-01,US-045,Positive,@positive @opt-cap043-01 @opt-cap043-02 @opt-cap043-03 @opt-cap043-04,Create a case for a damaged product,Salesforce Service setup is available | case assignment and buyer access are configured | order data is available to service users,the service specialist creates a case for a damaged product reported by a buyer,the case is linked to the buyer account and contact,Case record linked to the buyer account and contact,SRC-107,NOT RUN,\nUS-045-AC-02,US-045,Positive,@positive @opt-cap043-01,View case context for the buyer issue,a case exists for a buyer post-order issue,the service specialist opens the case,the case shows the buyer account and contact,Case page shows the buyer account and contact,SRC-107,NOT RUN,\nUS-046-AC-01,US-046,Positive,@positive @opt-cap044-01 @opt-cap044-02 @opt-cap044-03,Associate a purchased asset with a warranty term,assets and warranty terms are configured | product-to-warranty links exist | a buyer asset exists,the service specialist associates the asset with a warranty term,an asset warranty record links the asset to the warranty term,AssetWarranty record linking the asset to the warranty term,SRC-105;SRC-106;SRC-111,NOT RUN,\nUS-046-AC-02,US-046,Positive,@positive @opt-cap044-01,Determine support coverage for an asset,an entitlement is based on the asset,the agent opens the asset's entitlement,the support the account is eligible for is shown,Entitlement record showing eligible support for the account,SRC-108,NOT RUN,\nUS-046-AC-03,US-046,Permission,@permission @opt-cap044-01,Deny warranty term creation without permission,a user lacks the Warranty Lifecycle Management permission set,the user creates a warranty term,the warranty term is not created,No WarrantyTerm record created by the unauthorized user,SRC-114,NOT RUN,\nUS-047-AC-01,US-047,Positive,@positive @opt-cap045-01 @opt-cap045-02 @opt-cap045-03,Record a process exception for a failed asynchronous order operation,the store processes orders asynchronously | the admin has access to the Process Exception object,an order placement fails,a PlaceOrderFailed process exception is recorded,Process exception record of type PlaceOrderFailed,SRC-099,NOT RUN,\nUS-047-AC-02,US-047,Positive,@positive @opt-cap045-01 @opt-cap045-04,Retrigger a failed order placement,a PlaceOrderFailed exception exists | the Retrigger Place Order flow is active,the admin retriggers the order placement,order placement runs again for the order,Retrigger Place Order flow run for the exception,SRC-099,NOT RUN,\nUS-047-AC-03,US-047,Positive,@positive @opt-cap045-01,Release reserved items when an order fails,order failure management is on,an order fails,reserved items and coupon redemptions are released,Inventory reservation and coupon redemption released for the failed order,SRC-098,NOT RUN,\nUS-013-AC-01,US-013,Positive,@positive @opt-cap014-01 @opt-cap014-02 @opt-cap014-03 @opt-cap014-04,Assign a product catalog to the store,a B2B LWR store exists | product records exist | a catalog with category hierarchy exists,the administrator assigns the catalog to the store,products in the assigned catalog are available under its categories,Store catalog assignment and category hierarchy records,SRC-010;SRC-012;SRC-033,NOT RUN,\nUS-013-AC-02,US-013,Positive,@positive @opt-cap014-01 @opt-cap014-03,Place products in catalog categories,a catalog with categories exists | product records exist,the administrator assigns products to categories,the categories list the assigned products,Category product assignments in the catalog,SRC-012;SRC-033,NOT RUN,\nUS-013-AC-03,US-013,Negative,@negative @opt-cap014-01 @opt-cap014-04,Do not show products from an unassigned catalog,a product exists in a catalog that is not assigned to the store,a buyer browses the store catalog,the product is not shown in the storefront,Storefront category page excludes the unassigned product; exclusion of unassigned catalogs inferred from SRC-012 buyer visibility,SRC-004;SRC-010,NOT RUN,\nUS-015-AC-01,US-015,Positive,@positive @opt-cap016-01 @opt-cap016-02 @opt-cap016-03,View product details on the Product Detail page,product records exist | product media exists | Product Detail page components are configured,the buyer opens the Product Detail page,\"product details, media and price are shown\",\"Product Detail page displays product details, media and price; media display inferred from SRC-012 media links\",SRC-004;SRC-012,NOT RUN,\nUS-015-AC-02,US-015,Positive,@positive @opt-cap016-01 @opt-cap016-04,Select a product variation,a product has variation attributes and available variations,the buyer selects a variation on the Product Detail page,the selected variation details are shown on the page,\"Selected variation shown on the Product Detail page; variation display on the Product Detail page inferred, SRC-012 documents variation products only\",SRC-004;SRC-012,NOT RUN,\nUS-015-AC-03,US-015,Negative,@negative @opt-cap016-01,Hide a product the buyer is not entitled to view,a product exists that the buyer is not entitled to view,the buyer opens the product's Product Detail page,the product is not returned to the buyer,The product is not returned for the buyer,SRC-012,NOT RUN,\nUS-016-AC-01,US-016,Positive,@positive @opt-cap017-01 @opt-cap017-02 @opt-cap017-03,Display a product bundle,a product bundle is configured | product models and attributes exist | Product Detail page components are configured,the buyer opens the bundled product page,the bundle shows its parent and child products in an expandable section,Product Detail page bundle section shows child products,SRC-004;SRC-103,NOT RUN,\nUS-016-AC-02,US-016,Positive,@positive @opt-cap017-01,Add all or selected products from a product set,a product set with related products is configured,the buyer adds selected products from the set to the cart,only the selected products are added to the cart,Product set page offers add all and individual product actions,SRC-004;SRC-103,NOT RUN,\nUS-017-AC-01,US-017,Positive,@positive @opt-cap018-01 @opt-cap018-02 @opt-cap018-03 @opt-cap018-04,Save a product to a wishlist,wishlist feature configuration and components exist | the buyer is authenticated,the buyer saves a product to a wishlist,the product appears in the buyer wishlist,Wishlist record and My Lists entry for the product,SRC-004;SRC-018,NOT RUN,\nUS-017-AC-02,US-017,Positive,@positive @opt-cap018-01,Remove a product from a wishlist,the buyer has a wishlist with products,the buyer removes a product from the wishlist,the product is no longer listed in the wishlist,Wishlist no longer contains the item,SRC-018;SRC-004,NOT RUN,\nUS-017-AC-03,US-017,Positive,@positive @opt-cap018-01 @opt-cap018-07,Show empty My Lists state,the authenticated buyer has no saved wishlists,the buyer opens the My Lists page,the My Lists page shows the empty state,\"Empty state on the My Lists page; empty state from screen keyStates, not in excerpts\",SRC-004,NOT RUN,\nUS-014-AC-01,US-014,Positive,@positive @opt-cap015-01 @opt-cap015-03,Browse a product category,a category has assigned products | Results and Search components are configured | the buyer is on the storefront,the buyer opens the category page,the product list shows the category products with product cards,Category page lists assigned products with product cards,SRC-004;SRC-012;SRC-017;SRC-076,NOT RUN,\nUS-014-AC-02,US-014,Positive,@positive @opt-cap015-13 @opt-cap015-02 @opt-cap015-04 @opt-cap015-05,Search products with filters and sorting,searchable product data exists | Results and Search components are configured | search index settings are available,the buyer submits a product search with filters,\"search results show matching products with filters, sorting and product cards\",Search Results page with matching product cards and applied filters,SRC-004;SRC-012;SRC-017;SRC-076,NOT RUN,\nUS-014-AC-03,US-014,Boundary,@boundary @opt-cap015-13 @opt-cap015-07,Display four product fields on search results,the Results component is configured with 4 product fields,the buyer views the search results page,all 4 configured product fields are displayed on the product cards,\"Product cards show 4 configured product fields; the 4 field limit comes from the capability text, not the excerpts\",SRC-004;SRC-076,NOT RUN,\nUS-014-AC-04,US-014,Negative,@negative @opt-cap015-13 @opt-cap015-14,Show no-results state for a search,the Search Results page is available | no products match the search term,the buyer searches for that term,the Search Results page shows the no-results state,No-results state on the Search Results page,SRC-004;SRC-076,NOT RUN,\nUS-017-AC-04,US-017,Negative,@negative @opt-cap018-01,Bulk move all wishlist items is not supported in the LWR UI,the buyer has wishlist items in the LWR storefront,the buyer opens a wishlist page,no action is offered to move all wishlist items to a cart,My Lists page has no move-all wishlist items to cart action,SRC-018,NOT RUN,\nUS-016-AC-03,US-016,Negative,@negative @opt-cap017-01,Do not offer an unsupported configurable bundle component,a configurable bundle includes a subscription product,the buyer opens the configurable bundle page,the subscription product is not offered as a configurable bundle component,\"Bundle page does not show the subscription product as a configurable component; SRC-104 states a setup constraint, storefront behavior inferred\",SRC-104,NOT RUN,\nUS-016-AC-04,US-016,Positive,@positive @opt-cap017-01,Update price as configurable product selections change,a configurable product has dynamic attributes,the buyer changes the product selections,the total product price updates with the selections,Configurable product price updates after attribute selection,SRC-104,NOT RUN,\nUS-024-AC-04,US-024,Negative,@negative @opt-cap025-01,Buyer cannot change quote status,a quote exists for the buyer,the buyer reviews the Quote Details page,no action to change the quote status is offered,Quote Details page shows quote status without a buyer status-edit action; SRC-091 assigns status updates to sales reps; absence of a buyer status action inferred,SRC-080;SRC-091,NOT RUN,\nUS-025-AC-04,US-025,Positive,@positive @opt-cap026-06,Decline an approved quote,an approved quote exists for the buyer | the Quote Summary Details page has the Renegotiate or Decline Quote component,the buyer declines the quote,the quote is not accepted and no items are added to the cart,\"Quote no longer awaits buyer action; resulting status per target org, not in excerpts\",SRC-080,NOT RUN,\nUS-028-AC-04,US-028,Negative,@negative @opt-cap049-01,Guest shopper cannot use order templates,a guest shopper is not authenticated,the guest shopper opens the Order Templates list page,order templates are not available to the guest,Guest session has no order template access; guest restriction inferred from buyer wording,SRC-081,NOT RUN,\nUS-029-AC-04,US-029,Negative,@negative @opt-cap033-02,Address validation fails without ship-to countries,native shipping is set up | no ship-to countries are selected,a buyer enters a delivery address at checkout,address validation fails,Checkout address validation failure,SRC-095,NOT RUN,\nUS-033-AC-04,US-033,Positive,@positive @opt-cap030-01,Cancel an active subscription,the buyer has an active subscription,the buyer cancels the subscription from the subscriptions page,the subscription history shows the cancellation,Subscription history timeline shows the cancellation,SRC-100,NOT RUN,\nUS-021-AC-04,US-021,Negative,@negative @opt-cap022-01,Do not apply an inactive promotion,a promotion is saved without Active selected,an eligible buyer adds the targeted product,the promotion is not applied,Cart shows no applied promotion for the inactive promotion,SRC-029,NOT RUN,\nUS-035-AC-01,US-035,Positive,@positive @opt-cap032-01 @opt-cap032-02 @opt-cap032-03,Create a shipment from fulfillment work,a fulfillment order with fulfilled items exists | shipping carriers and delivery methods are configured,the inventory specialist creates the shipment for the fulfillment order,a Shipment record and ShipmentItem records are created for the fulfilled order items,Shipment and ShipmentItem records linked to the fulfillment order,SRC-119;SRC-120;SRC-034,NOT RUN,\nUS-035-AC-02,US-035,Positive,@positive @opt-cap032-01 @opt-cap032-04,Present shipment status progress,a shipment exists | the Shipment Tracking component is configured on the storefront page,the buyer views the shipment tracking component,the tracker shows shipment status progress,Shipment Tracking component showing status progress,SRC-004;SRC-119;SRC-120,NOT RUN,\nUS-035-AC-03,US-035,Boundary,@boundary @opt-cap032-01 @opt-cap032-06,Limit tracking tracker to documented status count,a shipment exists | the Shipment Tracking component is configured with more than five statuses,the buyer views the shipment tracking tracker,the tracker shows five statuses,Shipment Tracking component shows five statuses,SRC-004;SRC-120,NOT RUN,\nUS-040-AC-01,US-040,Positive,@positive @opt-cap038-01 @opt-cap038-02 @opt-cap038-03,Generate an invoice from a fulfillment order,a fulfillment order exists without an invoice | the Create an Invoice from Fulfillment Order flow action is configured,the flow action runs for the fulfillment order,an invoice is created and the action returns the invoice ID,Invoice record for the fulfillment order and returned invoice ID,SRC-121;SRC-122;SRC-034,NOT RUN,\nUS-040-AC-02,US-040,Positive,@positive @opt-cap038-01,Record amounts owed on invoice lines,\"an invoice exists for a fulfillment order with product, service or fee amounts\",the finance specialist opens the invoice's lines,each invoice line represents a portion of the invoice amount and records charge and tax amounts,Invoice Line records with charge and tax amounts,SRC-122;SRC-123,NOT RUN,\nUS-040-AC-03,US-040,Negative,@negative @opt-cap038-01 @opt-cap038-04,Do not create another invoice when one exists,a fulfillment order already has an invoice,the Create an Invoice from Fulfillment Order flow action runs for the fulfillment order,no additional invoice is created for that fulfillment order,No duplicate invoice for the fulfillment order; duplicate prevention inferred from the action's scope,SRC-121;SRC-122,NOT RUN,\nUS-048-AC-01,US-048,Positive,@positive @opt-cap046-01 @opt-cap046-02,Receive a change event when an OrderSummary record changes,Change Data Capture change events are enabled for OrderSummary | a subscriber is configured,\"an OrderSummary record is created, updated, deleted or undeleted\",a change event containing record change data is published to the subscriber,Change event received by the subscriber,SRC-139;SRC-034,NOT RUN,\nUS-048-AC-02,US-048,Positive,@positive @opt-cap046-01 @opt-cap046-02,Notify subscribers when an order summary status changes,\"an OrderSummary exists | a flow, Apex trigger or Pub/Sub API subscriber is configured\",the OrderSummary status changes,an OrderSumStatusChangedEvent notifies the subscriber with previous and new status values,OrderSumStatusChangedEvent received by the subscriber,SRC-140;SRC-034,NOT RUN,\nUS-048-AC-03,US-048,Positive,@positive @opt-cap046-01 @opt-cap046-04,Review setup changes in Setup Audit Trail,the administrator has View Setup and Configuration permission,the administrator opens View Setup Audit Trail,\"recent setup changes show date, user and change details and past 180 days can be downloaded\",Setup Audit Trail list and downloaded setup history,SRC-141,NOT RUN,\nUS-041-AC-01,US-041,Positive,@positive @opt-cap039-01 @opt-cap039-02 @opt-cap039-03,Generate a credit memo when a managed RMA return closes,a managed RMA return order is activated | Order Management returns flows are configured,the managed return order closes,\"a change order is created, a credit memo is generated and a refund is initiated\",\"Credit memo, change order and updated order financials\",SRC-035;SRC-126;SRC-117,NOT RUN,\nUS-041-AC-02,US-041,Positive,@positive @opt-cap039-01,View a credit memo and its line items,a credit memo exists for a processed return,the finance specialist opens the credit memo from the order summary or Credit Memo list and opens the Related tab,credit memo details and line items are shown,Credit Memo Details tab and Related tab line items,SRC-125;SRC-124,NOT RUN,\nUS-041-AC-03,US-041,Positive,@positive @opt-cap039-01 @opt-cap039-04,Show the credit memo amount available for allocation,a credit memo exists for an invoice,the finance specialist opens the credit memo,the credit memo balance shows the amount available for allocation,Credit memo balance field; allocation wording from capability text,SRC-124,NOT RUN,\nUS-031-AC-04,US-031,Positive,@positive @opt-cap028-13,Reorder items from a previous order,the buyer is signed in and opens the Order List page | Reorder Button component is configured,the buyer starts a new order from a previous order,a new order is started based on a previous order,Reorder Button starts a new order based on a previous order,SRC-004,NOT RUN,\nUS-031-AC-05,US-031,Positive,@positive @opt-cap028-01,Buyer manager sees orders placed for a managed account,a buyer manager has switched to an external managed account | an order was placed for that account,the buyer manager opens the Orders page in that account context,the order placed for the managed account is listed in its order history,Order List page in the managed account context,SRC-032,NOT RUN,\nUS-039-AC-04,US-039,Positive,@positive @opt-cap037-05 @opt-cap037-07,Record received and rejected items and close a managed RMA return,an activated managed RMA return order exists | returned items are received,\"the agent closes the return order with expected, received and rejected quantities\",item quantities and financial information are updated and a refund is processed,Return order line item quantities and updated order financials,SRC-035;SRC-126;SRC-127,NOT RUN,\nUS-041-AC-04,US-041,Negative,@negative @opt-cap039-01 @opt-cap039-05,No credit memo before the return closes,a managed RMA return order is not closed,the return order is saved with items not yet returned,no credit memo or refund is created,No credit memo or refund for the open return order,SRC-035;SRC-117,NOT RUN,\nUS-037-AC-03,US-037,Positive,@positive @opt-cap035-07,Record a tax transaction after order summary creation,the Create Tax Transaction flow is activated | an order summary is created,the Create Tax Transaction flow runs,a tax transaction is recorded for the order,Tax transaction recorded after order summary creation,SRC-035;SRC-135,NOT RUN,\nUS-037-AC-04,US-037,Positive,@positive @opt-cap035-07,Record a tax reversal when an item is returned or canceled,the Record Tax Reversals flow is activated | an order item is returned or canceled | order events are enabled,the Record Tax Reversals flow runs,a tax reversal is sent to the external tax system,Tax reversal recorded in the external tax system; external system result not verified,SRC-035;SRC-135,NOT RUN,\nUS-043-AC-04,US-043,Positive,@positive @opt-cap041-08,Ensure funds for an invoice,an invoice exists | an Order Management flow is configured with the Ensure Funds Async action,the Ensure Funds Async action runs for the invoice,funds are applied to the invoice,Invoice shows applied funds; background operation status,SRC-136;SRC-034,NOT RUN,\nUS-043-AC-05,US-043,Positive,@positive @opt-cap041-08,Ensure refunds for a credit memo or excess funds,a credit memo or excess funds exists | an Order Management flow is configured with the Ensure Refunds Async action,the Ensure Refunds Async action runs,a refund request is sent to the payment provider,Background operation status and refund request record,SRC-137;SRC-034,NOT RUN,\nUS-045-AC-03,US-045,Positive,@positive @opt-cap043-07,Close a solved case and notify the contact,a solved case has a contact | a case close template is configured,the service agent closes the case and selects Notify contact on case close,the case is closed and an email is sent to the contact,Closed case and sent case close email,SRC-107;SRC-143,NOT RUN,\nUS-047-AC-04,US-047,Positive,@positive @opt-cap045-07,Create a process exception for a processing issue not identified automatically,a processing issue exists that is not identified by order management processing logic | the operations administrator has access to Process Exceptions,the operations administrator creates a process exception and associates it with the order summary,the process exception is saved and assigned to the creator or another owner,Saved Process Exception record with owner and order summary,SRC-142,NOT RUN,\nUS-048-AC-04,US-048,Positive,@positive @opt-cap046-01 @opt-cap046-03,Record substantive order changes as change orders,an order summary exists,an item on the order summary is canceled,a change order records the financial change and updates the order summary values,Change order record and updated order summary,SRC-138,NOT RUN,\nUS-049-AC-01,US-049,Positive,@positive @opt-cap050-01 @opt-cap050-02 @opt-cap050-03 @opt-cap050-04 @opt-cap050-05,Process an even exchange before fulfillment,an order item is eligible for a same-value pre-fulfillment exchange | the Even Exchange flow is configured,the service agent submits an even exchange for the item,the original order items are canceled and the replacement items are added,Original items canceled and replacement items added,SRC-035;SRC-128,NOT RUN,\nUS-049-AC-02,US-049,Positive,@positive @opt-cap050-01 @opt-cap050-06,Process an uneven exchange after fulfillment with an RMA return,an order item has been fulfilled | the Exchanges with RMA flow is configured,the service agent places an exchange with an RMA return,a return order is created and funds for the replacement become available after it closes,Return order and new order with refund or additional funds,SRC-035;SRC-129,NOT RUN,\nUS-049-AC-03,US-049,Negative,@negative @opt-cap050-01 @opt-cap050-05,Even exchange unavailable after fulfillment,the order item has already been fulfilled | the requested replacement has a different value,the service agent attempts an even exchange,the even exchange is not available and an exchange with an RMA return is required,Even Exchange unavailable; RMA exchange path required,SRC-128;SRC-129,NOT RUN,\nUS-049-AC-04,US-049,Boundary,@boundary @opt-cap050-01 @opt-cap050-04,Limit items in one even exchange,more than five items are selected for one even exchange,the service agent attempts to exchange the items together,only five items can be exchanged at one time,Exchange Items selection limited to five items,SRC-128,NOT RUN,\nUS-050-AC-01,US-050,Positive,@positive @opt-cap051-01 @opt-cap051-02 @opt-cap051-03,Create a reship fulfillment order,a fulfilled order summary has missing or lost eligible items | the Reship Order flow is configured,the service agent completes the Reship Order flow for the items,a reship fulfillment order is created for the selected items,Reship fulfillment order for selected items,SRC-035;SRC-130,NOT RUN,\nUS-050-AC-02,US-050,Positive,@positive @opt-cap051-01,Ship reshipped items at no additional cost,a reship fulfillment order has been created,the reship fulfillment order is fulfilled,the items are shipped at no additional cost to the buyer,Reship fulfillment order shipped without additional charge,SRC-130,NOT RUN,\nUS-050-AC-03,US-050,Negative,@negative @opt-cap051-01 @opt-cap051-04,Ineligible items are not listed for reshipment,an order item is not eligible for reshipment,the service agent opens Create Reship Order,the ineligible item is not listed,Create Reship Order lists eligible items only,SRC-130,NOT RUN,\nUS-051-AC-01,US-051,Positive,@positive @opt-cap052-01 @opt-cap052-02 @opt-cap052-03,Apply an amount discount to an eligible order item,an order summary has eligible items | the Discount flow is configured,the service agent enters an amount discount and submits the discount,the entered amount is applied as the discount to the item,Order item discount amount and updated totals,SRC-035;SRC-131,NOT RUN,\nUS-051-AC-02,US-051,Positive,@positive @opt-cap052-01 @opt-cap052-04,Update order summary totals through change orders,eligible items are before allocation or after fulfillment,the service agent submits the discount,a change order is created for the discounted items and order summary totals are updated,Change order and updated order summary totals,SRC-131,NOT RUN,\nUS-051-AC-03,US-051,Negative,@negative @opt-cap052-01,Ineligible items are not listed for discount,an order item is not eligible for a discount,the service agent opens the Discount Items page,the ineligible item is not listed,Discount Items lists eligible items only,SRC-131,NOT RUN,\nUS-052-AC-01,US-052,Positive,@positive @opt-cap053-01 @opt-cap053-02 @opt-cap053-03 @opt-cap053-04,Place an order on behalf of a B2B customer,the Order on Behalf Of flow is configured | a customer account and buyer context exist,the service agent completes the Order on Behalf Of flow for the buyer,an order is created on behalf of the buyer,Order created for the buyer from the assisted order flow,SRC-035;SRC-132;SRC-133,NOT RUN,\nUS-052-AC-02,US-052,Positive,@positive @opt-cap053-01 @opt-cap053-05,Generate a payment link for the amount owed,Payments is configured for payment links | an amount is owed by the customer,the service agent runs the Generate Payment Link flow with a predefined amount,a payment link is generated with the chosen expiry setting,Generated payment link for the amount owed,SRC-134,NOT RUN,\nUS-052-AC-03,US-052,Negative,@negative @opt-cap053-01 @opt-cap053-07,Unsupported store features are unavailable in assisted ordering,the assisted order would include multiple payment types or multiple delivery groups,the service agent opens the Order on Behalf Of flow,multiple payment types and multiple delivery groups are not offered,Order on Behalf Of flow excludes unsupported store features,SRC-133,NOT RUN,\nUS-052-AC-04,US-052,Positive,@positive @opt-cap053-01 @opt-cap053-06,Select a buyer owner for a B2B assisted order,a B2B order is being placed on behalf of a customer | the customer has a related buyer account,the service agent places the B2B order,the selected buyer is the order owner,Buyer selected as order owner on the assisted order,SRC-133,NOT RUN,\nUS-053-AC-01,US-053,Positive,@positive @opt-cap033-01 @opt-cap033-02,Choose shipping address and delivery method,the buyer has a valid cart | shipping profiles and delivery methods are configured,the buyer enters a shipping address and selects an available delivery method at checkout,the selected delivery method is shown with its delivery cost and the checkout total updates,\"Checkout page shows selected shipping address, delivery method and delivery cost\",SRC-004;SRC-095;SRC-097,NOT RUN,\nUS-053-AC-02,US-053,Positive,@positive @opt-cap033-01 @opt-cap033-02,Show available delivery methods,the buyer has entered a shipping address,the buyer opens the delivery method choices at checkout,configured delivery methods available for the address and cart are shown,Checkout page lists available delivery methods for the address,SRC-095;SRC-097,NOT RUN,\nUS-054-AC-01,US-054,Positive,@positive @opt-cap041-01 @opt-cap041-02 @opt-cap041-03,Pay by card at checkout,checkout payment processing is configured | a card gateway is configured,the buyer submits card payment details at checkout,the card payment is accepted for the checkout,Checkout payment acceptance state,SRC-019;SRC-023,NOT RUN,\nUS-054-AC-02,US-054,Positive,@positive @opt-cap041-01 @opt-cap041-02,Show card payment option at checkout,a card payment method is enabled for the store,the buyer reaches the payment step at checkout,the card payment option is shown for selection,Checkout page shows card payment option,SRC-019,NOT RUN,\nUS-055-AC-01,US-055,Positive,@positive @opt-cap025-01 @opt-cap025-03,Seller approves a buyer quote,a buyer has submitted a quote,the seller reviews the quote and updates its status to Approved,the quote is approved and the buyer sees the approved status in the store,Quote status Approved and buyer-visible status update,SRC-080;SRC-091,NOT RUN,\nUS-055-AC-02,US-055,Positive,@positive @opt-cap025-01 @opt-cap025-02,Seller reviews quote details,a buyer quote exists,the seller opens the quote for review,quote details and line items are shown to the seller,Quote details and line items visible to seller,SRC-091,NOT RUN,\nUS-056-AC-01,US-056,Positive,@positive @opt-cap037-01 @opt-cap037-02,Buyer starts a return from order history,the buyer has a delivered order in order history | self-service returns are enabled,the buyer selects eligible items to return and submits the return request,a return request is created and awaits store validation,Return request created from the buyer order,SRC-144;SRC-035,NOT RUN,\nUS-056-AC-02,US-056,Positive,@positive @opt-cap037-04,Store validates return before refund,a buyer-submitted return request exists,the store validates the return,the refund is issued only after the return is validated,Store validation record before refund,SRC-144,NOT RUN,\nUS-010-AC-04,US-010,Positive,@positive @opt-cap010-01 @opt-cap010-04,Place an order as a guest,guest access and guest checkout are enabled | the guest has items in the cart,the guest enters contact and delivery details and submits the order at checkout,the order is created | the guest sees the order confirmation page,Order confirmation page and order record for the guest session,SRC-084,NOT RUN,\n",
    "capabilities.csv": "id,name,primaryStageId,route,whatItDoes,prerequisites,limits,relatedObjects,sourceIds,disposition,reason,decisionId,evidenceStatus,verificationStatus\nCAP-007,Enable buyer accounts,STG-ACCESS,Configurable,Enables a business account or person account as a buyer account and creates buyer users from contacts so authorized users can access the store.,\"B2B LWR store; buyer account record; contact enabled as a customer user; External Apps license or higher, profile and Buyer permission set\",Setup guidance only; disabling a buyer account removes its buyer group associations; role and permission behavior must be verified in the target org.,Account; BuyerAccount; Contact; BuyerGroup,SRC-032;SRC-085;SRC-086,In scope,,DEC-003,Documented,NOT RUN\nCAP-008,Manage buyer group store access,STG-ACCESS,Configurable,\"Associates buyer groups with a store and adds accounts to buyer groups so store access, price books and entitlement policies apply to those buyers.\",B2B store; account-based buyer groups; store association; entitlement policies and price books matching the buyer population.,Unassigning accounts added by another user requires Modify All Data on Buyer Group; entitlement and pricing outcomes depend on store and market configuration.,BuyerGroup; BuyerGroupMember; WebStoreBuyerGroup; CommerceEntitlementPolicy; CommerceEntitlementBuyerGroup; CommerceEntitlementProduct,SRC-026;SRC-027;SRC-085;SRC-087;SRC-088,In scope,,DEC-003,Documented,NOT RUN\nCAP-010,Guest browsing and guest checkout,STG-ACCESS,Configurable,\"Lets unauthenticated shoppers browse the store, build a cart and place an order with standard guest checkout; guest order lookup is not offered.\",Guest access enabled for the store; guest buyer profile and buyer group entitlements; product field-level security for searchable fields; optional Preserve Guest Cart enabled.,\"Guest visibility and checkout depend on store, market, entitlement and field security configuration; guest access is not available for every store template or product.\",BuyerGroup; WebCart,SRC-084,In scope,,DEC-003,Documented,NOT RUN\nCAP-009,Buyer self-registration,STG-ACCESS,Configurable,Lets a store visitor create a buyer account from the Register page when self-registration is enabled and configured.,\"Self-Registration component on the Register page; site membership for customer profiles; enabled self-registration with profile, optional permission set group, account record type and optional default buyer groups.\",Requires published store and site membership setup; assigns up to 20 default buyer groups if configured; the visitor becomes an authenticated buyer only after registration and login.,Account; BuyerAccount; Contact; BuyerGroup,SRC-030;SRC-083,In scope,,DEC-003,Documented,NOT RUN\nCAP-012,Buyer login and password management,STG-ACCESS,OOTB,\"Provides standard Experience Builder login, forgot-password and change-password pages for storefront authentication.\",Experience Cloud site with login pages configured and published; registered buyer user.,\"Generic Experience Builder page behavior; exact login providers, password policy and redirects require target-org verification.\",Contact,SRC-083,In scope,,DEC-003,Documented,NOT RUN\nCAP-011,Buyer profile and address self-service,STG-ACCESS,Configurable,\"Lets an authenticated buyer view profile details, change password, and manage saved billing and shipping addresses from My Account pages.\",\"LWR store with My Account, Profile, Address List and Address Form pages; buyer account and contact; Contact Point Address records.\",\"Up to 2,000 contact point addresses per buyer account; LWR stores allow ISO codes only for country and state or province; page layout and menu options depend on Experience Builder configuration.\",Account; BuyerAccount; Contact; ContactPointAddress,SRC-004;SRC-076;SRC-089,In scope,,DEC-003,Documented,NOT RUN\nCAP-013,External account switching for buyer managers,STG-ACCESS,License-gated,Lets a designated buyer manager switch to an external managed account and buy on its behalf or manage its users according to granted privileges.,Buyer Manager permission set with system permissions or equivalent; Customer Community Plus or higher license; delegated external user administration for user management; buyer and external accounts in buyer groups assigned to the same store; Account Switcher profile menu item.,Up to 200 external managed accounts per user; Account Switcher supports business accounts only; external account sharing and permissions must be configured and verified.,Account; BuyerAccount; Contact; DelegatedAccount; BuyerGroup,SRC-032;SRC-085;SRC-090,In scope,,DEC-003,Documented,NOT RUN\nCAP-014,Manage product catalog and categories,STG-CATALOG,Configurable,Organizes products in catalogs and category hierarchies and assigns them to the store so buyers can browse the assortment.,B2B LWR store; product records; catalogs and categories; store catalog assignment.,\"Setup guidance only; category depth, product limits and entitlement filtering must be verified in the target org.\",ProductCatalog; ProductCategory; ProductCategoryProduct; Product2; WebStore; WebStoreCatalog,SRC-010;SRC-012;SRC-033;SRC-004,In scope,,DEC-004,Documented,NOT RUN\nCAP-015,Search and browse products,STG-CATALOG,Configurable,\"Lets buyers browse category and product list pages and search with filters, sorting and product cards.\",Searchable product data; category assignments; Results and Search components; search index settings.,\"Search index, facets and field security require setup and verification; the Results component supports up to 4 product fields.\",Product2; ProductCategory; ProductCategoryProduct; WebStore,SRC-012;SRC-017;SRC-004;SRC-076,In scope,,DEC-004,Documented,NOT RUN\nCAP-016,View product details and variations,STG-CATALOG,Configurable,\"Shows product details, media, pricing, attachments and variation selection on the Product Detail page.\",Product records; Product Detail page components; product media and attachments; variation attributes when used.,\"Product media, variation attributes and pricing behavior depend on store configuration; configurable products are handled separately.\",Product2; ProductCategoryProduct,SRC-004;SRC-012,In scope,,DEC-004,Documented,NOT RUN\nCAP-017,\"Sell product bundles, sets and configurable products\",STG-CATALOG,Configurable,\"Presents product bundles, product sets and configurable products on storefront product pages.\",Product bundle or set configuration; product models and attributes; Product Detail page components.,Setup and runtime behavior for configurable and bundled products require target-org verification; component availability varies.,Product2; ProductCategoryProduct,SRC-004;SRC-103;SRC-104,In scope,,DEC-004,Documented,NOT RUN\nCAP-018,Manage wishlists and saved lists,STG-CATALOG,Configurable,Lets buyers save products to wishlists and view or manage those lists from the My Lists page.,Wishlist feature configuration; List Badge and Wishlist components; My Lists page; authenticated buyer.,Wishlist data model is not present in the captured DataModel snapshot; verify objects and availability before implementation.,Product2,SRC-018;SRC-004;SRC-075,In scope,,DEC-004,Documented,NOT RUN\nCAP-019,Apply price books and buyer-group pricing,STG-PRICING,Configurable,Assigns price books to stores and buyer groups and resolves the effective product price for the buyer context.,Products with price book entries; store and buyer-group price book assignments; market and currency setup.,\"Pricing resolution depends on market, buyer group and entitlement configuration; actual effective prices require org verification.\",Pricebook2; PricebookEntry; BuyerGroupPricebook; WebStorePricebook; BuyerGroup; Product2,SRC-010;SRC-011;SRC-027;SRC-028,In scope,,DEC-004,Documented,NOT RUN\nCAP-020,Configure tiered and volume pricing,STG-PRICING,Configurable,\"Applies tiered price adjustments based on quantity, configuration or product combinations.\",Price book entries; price adjustment schedules and tiers; configured pricing procedure.,Tier eligibility and calculation order require configuration and verification; not all products may support tiers.,PriceAdjustmentSchedule; PriceAdjustmentTier; PricebookEntry; PricebookEntryAdjustment; Product2,SRC-011;SRC-093,In scope,,DEC-004,Documented,NOT RUN\nCAP-021,Apply contract and advanced pricing,STG-PRICING,Configurable,Supports contract-based and advanced pricing strategies for buyer-specific negotiated prices.,Applicable Commerce pricing entitlements; price books and pricing procedures; contracted products and buyers.,Feature availability depends on Commerce pricing entitlements and configuration; verify in the target org.,Pricebook2; PricebookEntry; BuyerGroupPricebook; WebStorePricebook; PriceAdjustmentSchedule,SRC-011;SRC-094;SRC-027,In scope,,DEC-004,Documented,NOT RUN\nCAP-022,Create and apply promotions,STG-PROMOTIONS,Configurable,\"Creates promotions with eligibility rules, tiers and targets, and applies eligible discounts to storefront prices and carts.\",Promotion segments and rules; products or categories to target; store and buyer group assignments.,\"Promotion eligibility and stacking require configuration and testing; results depend on store, buyer group and cart context.\",Promotion; PromotionTier; PromotionQualifier; PromotionLineItemRule; PromotionSegment; PromotionSegmentBuyerGroup; PromotionSegmentSalesStore; PromotionTarget; Product2,SRC-029;SRC-004;SRC-003,In scope,,DEC-004,Documented,NOT RUN\nCAP-023,Apply coupons and cart price adjustments,STG-PROMOTIONS,Configurable,Lets buyers enter coupon codes and shows applied promotions and cart price adjustments.,Manual promotion and coupon setup; Promotions component on Cart and Checkout pages.,Coupons and promotions do not apply to carts containing quoted items; adjustment behavior requires store verification.,Coupon; CouponCodeRedemption; WebCartAdjustmentBasis; WebCartAdjustmentGroup; CartItemPriceAdjustment; CartDeliveryGroupMethodAdj; WebCart,SRC-004;SRC-021;SRC-029;SRC-091,In scope,,DEC-004,Documented,NOT RUN\nCAP-024,Submit a request for quote,STG-QUOTES,Configurable,Lets a buyer request a quote for products and quantities from the cart or product page with target pricing.,Quotes enabled in Quotes Settings; Request Quote component on Cart page; Request Quote for Product component on Product page.,Promotions and coupons do not apply to carts containing quoted items; quote submission fields and status values require configuration.,Quote; QuoteLineItem; Product2; WebCart,SRC-080;SRC-091,In scope,,DEC-004,Documented,NOT RUN\nCAP-025,Review and manage buyer quotes,STG-QUOTES,Configurable,\"Lets buyers and sellers review quote details, line items, notes, status and generated quote documents.\",\"Quote object page layouts and Notes related list; Quote List, Quote Details and Quote Confirmation pages.\",Seller-side quote management occurs in Sales Cloud or Revenue Cloud; access and status visibility must be configured.,Quote; QuoteLineItem; QuoteDocument; QuoteShare,SRC-080;SRC-091,In scope,,DEC-004,Documented,NOT RUN\nCAP-026,\"Accept, renegotiate or decline a quote\",STG-QUOTES,Configurable,\"Lets a buyer accept an approved quote and add quoted items to the cart, or request renegotiation or decline the quote.\",\"Quote Summary Details page with Accept Quote and Buy, Copy Quote to Cart, and Renegotiate or Decline Quote components; approved quote status.\",Acceptance converts quoted items at approved prices; subscription and pricing behavior require configuration and verification.,Quote; QuoteLineItem; WebCart,SRC-080;SRC-091,In scope,,DEC-004,Documented,NOT RUN\nCAP-005,Prepare a valid shopping cart,STG-CART,Configurable,\"Applies one purchase quantity rule (minimum, maximum, increment) to a simple product or variation and shows quantity selection and cart lines.\",B2B LWR store; standard quantity and cart components; purchase quantity rule enabled and assigned to the product.,\"Illustrative values (minimum 5, maximum 50, increment 5) are synthetic. Excludes unit conversion, clinical limits and cross-order quotas; custom/headless cart enforcement needs separate verification.\",PurchaseQuantityRule; Product2; WebCart; CartItem,SRC-001;SRC-002;SRC-004,In scope,,DEC-001,Documented,NOT RUN\nCAP-047,Manage saved carts and cart sharing,STG-CART,Configurable,\"Lets buyers create and manage multiple saved carts, share them with collaborators and import or export cart contents.\",Advanced cart management enabled for the store; Cart List and Cart Detail pages; authenticated buyers.,Requires feature enablement; guest shoppers cannot use saved carts; some configurable products and currency or locale constraints apply; up to 100 saved carts per buyer.,WebCart; CartItem; WebCartShare,SRC-004;SRC-077,In scope,,DEC-004,Documented,NOT RUN\nCAP-048,Quick order entry,STG-CART,Configurable,Lets buyers enter SKUs or product lines on the Quick Order page to add multiple products to the cart quickly.,Quick Order page and Quick Order component configured in Experience Builder.,Component availability and SKU entry behavior depend on store configuration; exact org setup is unverified.,Product2; WebCart; CartItem,SRC-004;SRC-075,In scope,,DEC-004,Documented,NOT RUN\nCAP-049,Save and reuse order templates,STG-CART,Configurable,Lets buyers save products or entire carts as order templates and add them back to a cart for repeat orders.,Order templates configured for the store; Product Detail Purchase Options and Cart Detail settings; Order Template list and detail pages.,Behavior depends on Winter 27 or later store setup; template data model is not present in the DataModel snapshot; verify in the target org.,Product2; WebCart; CartItem,SRC-004;SRC-081,In scope,,DEC-004,Documented,NOT RUN\nCAP-033,Configure shipping methods and split shipment,STG-CART,Configurable,\"Configures native shipping profiles, zones, rates and carrier methods and supports split shipment across delivery addresses.\",Shipping providers or native shipping setup; locations and shipping profiles; split shipping enabled where needed.,Does not support digital or subscription products for split shipments; live rates and carrier availability require verification.,ShippingCarrier; ShippingCarrierMethod; LocationShippingCarrierMethod; OrderDeliveryMethod; ShippingConfigurationSet; Location,SRC-004;SRC-082;SRC-095;SRC-097,In scope,,DEC-004,Documented,NOT RUN\nCAP-006,Submit a purchase-order checkout,STG-CART,Configurable,Provides a standard purchase-order checkout path where an authorized buyer reviews charges and submits with a purchase-order reference.,\"B2B LWR store; published purchase-order component; valid buyer, cart, pricing, delivery and tax configuration.\",\"Purchase-order entry does not itself trigger payment flows. Excludes invoicing, credit approval, payment collection and gateway configuration; exact org field mapping is unverified.\",WebCart; CartCheckoutSession; Order; OrderItem,SRC-002;SRC-003,In scope,,DEC-001,Documented,NOT RUN\nCAP-027,Create and manage order summaries after checkout,STG-ORDERCAPTURE,Configurable,\"Maintains order, order summary and order product summary records after checkout so later changes reflect the current order state.\",Salesforce Order Management setup as applicable; checkout order creation; order summary routing and related flows.,\"Order Management installation, licensing and flows are not verified; summaries depend on asynchronous processing.\",Order; OrderItem; OrderSummary; OrderItemSummary; OrderDeliveryGroup; OrderItemSummaryChange,SRC-034;SRC-035;SRC-036,In scope,,DEC-004,Documented,NOT RUN\nCAP-028,Review order history and reorder items,STG-ORDERCAPTURE,Configurable,\"Lets buyers view previous orders, order details and product summaries from My Account, and reorder items from a previous order.\",\"Order List, Order Details and Order Summary components on Experience Builder pages; buyer access to order records.\",Order visibility depends on sharing and account switching context; order data fields and reorder eligibility must be tested.,Order; OrderItem; OrderSummary; OrderItemSummary; OrderDeliveryGroup,SRC-004;SRC-032;SRC-034;SRC-076,In scope,,DEC-004,Documented,NOT RUN\nCAP-030,Manage subscription products,STG-ORDERCAPTURE,License-gated,Lets buyers view and manage subscription products and terms in the storefront subscription area.,Subscription products configured; Salesforce Pricing and Revenue Cloud setup as applicable; Subscriptions page and Subscription Card component.,Subscription data model is not present in the captured DataModel snapshot; availability and lifecycle depend on licensing and target-org verification.,Product2; Order; OrderItem,SRC-080;SRC-100,In scope,,DEC-004,Documented,NOT RUN\nCAP-031,Create fulfillment orders and allocate inventory,STG-FULFILLMENT,Configurable,Routes ordered products to inventory locations and creates fulfillment work with reserved inventory for lines assigned to a location.,Order Management and inventory configuration as applicable; locations and location groups; routing and fulfillment flows.,Inventory and routing flows depend on Order Management and Omnichannel Inventory configuration; not verified in the target org.,FulfillmentOrder; FulfillmentOrderLineItem; Location; LocationGroup; InventoryItemReservation; OrderSummaryRoutingSchedule,SRC-034;SRC-035;SRC-036;SRC-118,In scope,,DEC-004,Documented,NOT RUN\nCAP-032,Manage shipments and delivery tracking,STG-FULFILLMENT,Configurable,Creates shipments and shipment items from fulfillment work and presents shipment status progress to buyers.,Fulfillment orders; shipping carriers and delivery methods; Shipment Tracking component or service integration.,\"Carrier integration, tracking events and multi-carrier behavior require configuration and target-org verification; the Shipment Tracking tracker displays up to 5 tracking statuses.\",Shipment; ShipmentItem; FulfillmentOrder; FulfillmentOrderLineItem; Location,SRC-004;SRC-034;SRC-036;SRC-119;SRC-120,In scope,,DEC-004,Documented,NOT RUN\nCAP-034,Calculate tax in cart and checkout,STG-TAX,Configurable,Calculates estimated tax on cart lines during cart and checkout using native tax policies or a configured tax service.,Products assigned tax policies; tax engine or tax service configuration; checkout calculators.,External tax provider behavior and jurisdiction rules require configuration and verification; tax amounts are estimates until order.,CartTax; TaxEngine; TaxPolicy; TaxRate; TaxTreatment; WebCart,SRC-003;SRC-021;SRC-096;SRC-116;SRC-022,In scope,,DEC-004,Documented,NOT RUN\nCAP-035,\"Record tax on orders, fulfillment and returns\",STG-TAX,Configurable,\"Stores tax amounts on order lines, fulfillment lines and return lines and keeps current order tax summaries updated.\",Order Management flows; tax calculation results; returns and fulfillment processing.,Tax records depend on checkout and tax service outputs; corrections and external provider reconciliation require verification.,OrderItemTaxLineItem; OrderItemTaxLineItemSummary; FulfillmentOrderItemTax; ReturnOrderItemTax; TaxRate,SRC-034;SRC-035;SRC-036;SRC-096;SRC-135,In scope,,DEC-004,Documented,NOT RUN\nCAP-036,Cancel order items before fulfillment,STG-RETURNS,Configurable,Cancels eligible order items before shipment and records the resulting order summary changes.,Order Management cancel flows and eligibility rules; fulfillment status.,\"Eligibility, fees and fulfillment timing depend on configured Order Management flows; not verified in the target org.\",OrderItem; OrderItemSummaryChange; FulfillmentOrderLineItem; OrderSummary,SRC-035;SRC-037;SRC-034;SRC-117,In scope,,DEC-004,Documented,NOT RUN\nCAP-037,Create and manage return orders,STG-RETURNS,Configurable,\"Creates return orders for delivered products and records returned, received and rejected quantities and adjustments.\",Order Management returns flows; return eligibility and return order configuration.,\"Return authorization, receipt inspection, refund handoff and closed RMA credit memo generation require configuration and operational verification.\",ReturnOrder; ReturnOrderLineItem; ReturnOrderItemAdjustment; OrderItemSummaryChange; ReturnOrderShare,SRC-034;SRC-035;SRC-036;SRC-117;SRC-126;SRC-127;SRC-144,In scope,,DEC-004,Documented,NOT RUN\nCAP-038,Generate invoices and invoice lines,STG-INVOICES,Configurable,\"Creates invoices with invoice lines that record amounts owed for products, services or fees on an order.\",Order Management invoicing setup and order data; invoice generation flow.,Invoicing in B2B Commerce may be external; invoice generation and tax details require target-org verification.,Invoice; InvoiceLine; Order,SRC-034;SRC-036;SRC-038;SRC-121;SRC-122;SRC-123,In scope,,DEC-004,Documented,NOT RUN\nCAP-039,Issue credit memos and apply credits,STG-INVOICES,Configurable,Creates credit memos for returns and refunds after an invoice is generated and records the amount available for allocation.,Order Management returns flows; managed RMA return order; generated invoice.,Credit memo generation and refund initiation depend on RMA configuration; payment application and external finance reconciliation require verification.,CreditMemo; CreditMemoLine; CreditMemoInvApplication; Invoice; ReturnOrder; ChangeOrder,SRC-034;SRC-035;SRC-038;SRC-117;SRC-124;SRC-125;SRC-126;SRC-127,In scope,,DEC-004,Documented,NOT RUN\nCAP-040,Configure payment methods at checkout,STG-PAYMENTS,Configurable,Configures payment gateways and payment methods so authorized buyers can choose a payment method at checkout.,Payment provider account and credentials; checkout page components; Salesforce Payments or third-party payment service setup.,\"Gateway availability, 3D Secure support and payment method behavior vary by provider and require org verification.\",PaymentGateway; PaymentMethod; CardPaymentMethod; OrderPaymentSummary; PaymentGatewayLog,SRC-019;SRC-023;SRC-101;SRC-102,In scope,,DEC-004,Documented,NOT RUN\nCAP-041,\"Authorize, capture and refund payments\",STG-PAYMENTS,Configurable,\"Authorizes payment during checkout, records capture and refund transactions, and updates order payment summaries.\",Checkout payment processing; configured gateway; Order Management payment flows.,\"Capture timing, partial refunds and payment provider behavior require configuration and target-org verification.\",PaymentAuthorization; Payment; PaymentAuthAdjustment; Refund; PaymentCredit; OrderPaymentSummary,SRC-019;SRC-023;SRC-034;SRC-136;SRC-137,In scope,,DEC-004,Documented,NOT RUN\nCAP-042,Process asynchronous payments and failures,STG-PAYMENTS,Configurable,\"Handles pending payment processing states, asynchronous status polling and gateway errors during checkout.\",Asynchronous checkout and payment processing; polling or event handling; gateway configuration.,\"Pending, failed or orphaned payment outcomes require operational monitoring and reconciliation; status polling returns 202 while processing and 200 when complete; not verified in the target org\",Payment; PaymentAuthorization; PaymentGatewayLog; OrderPaymentSummary,SRC-013;SRC-022;SRC-023,In scope,,DEC-004,Documented,NOT RUN\nCAP-043,Manage post-order cases for buyer issues,STG-SERVICE,Configurable,Records buyer post-order issues such as damaged products in cases linked to the customer and order context.,Salesforce Service setup; case assignment and buyer access; order data available to service users.,\"Service entitlement and case features require Service Cloud configuration and licensing; object references from the DataModel workbook do not prove configured case process, permissions or org setup.\",Case; Order; OrderItem; Account; Contact,SRC-034;SRC-036;SRC-107;SRC-112;SRC-143,In scope,,DEC-004,Documented,NOT RUN\nCAP-044,\"Track assets, warranties and service entitlements\",STG-SERVICE,Configurable,Associates purchased assets with warranty terms and customer service entitlements to determine support coverage.,Assets and warranty terms configured; service entitlement setup; product-to-warranty links.,Warranty Lifecycle Management is a Manufacturing Cloud feature requiring separate licensing and enablement; service entitlements require Service Cloud setup; object references do not prove configured coverage rules or org setup.,Asset; AssetWarranty; WarrantyTerm; ProductWarrantyTerm; Entitlement; EntitlementHistory,SRC-034;SRC-036;SRC-105;SRC-106;SRC-108;SRC-109;SRC-110;SRC-111;SRC-112;SRC-113;SRC-114;SRC-115,In scope,,DEC-004,Documented,NOT RUN\nCAP-045,Monitor asynchronous order processing and exceptions,STG-OPERATIONS,Configurable,Tracks asynchronous order and integration operations and records process exceptions for failed or stalled transactions.,Order Management asynchronous processing; platform events and process exception queues; monitoring and retry procedures.,Retry automation and alerting require setup and operational testing; failure modes vary by integration.,AsyncOperationTracker; AsyncOperationLog; ProcessException; Order,SRC-034;SRC-098;SRC-099;SRC-142,In scope,,DEC-004,Documented,NOT RUN\nCAP-046,Audit order and setup changes with events and logs,STG-OPERATIONS,Configurable,\"Uses change data capture events, order summary status events, change objects and Setup Audit Trail to support operational monitoring and auditing.\",Change Data Capture and platform event subscriptions; Order Management change objects; Setup Audit Trail permissions.,Change events are notifications rather than business records; Setup Audit Trail covers setup changes only; analytics retention and event delivery require verification; Setup Audit Trail retains setup entity records for 180 days.,OrderSummary; OrderSummaryChange; OrderItemSummaryChange; OrderPaymentSummaryChange; OrderSumStatusChangedEvent,SRC-034;SRC-138;SRC-139;SRC-140;SRC-141,In scope,,DEC-004,Documented,NOT RUN\nCAP-050,Exchange order items before or after fulfillment,STG-RETURNS,License-gated,Exchanges an order item for a replacement before fulfillment or after fulfillment with an RMA return.,Order Management with exchange flows configured; exchange flow template configured; eligible order items and replacement products.,Even exchanges are same-value and pre-fulfillment only; RMA exchanges can be uneven and funds depend on return closure; buyer-facing LWR support must be verified.,OrderSummary; Order; ReturnOrder; ChangeOrder,SRC-035;SRC-128;SRC-129,In scope,,DEC-004,Documented,NOT RUN\nCAP-051,Reship missing or lost order items,STG-RETURNS,License-gated,Creates a reship fulfillment order for missing or lost order items and ships them at no additional cost.,fulfilled order summary with eligible items; shipping address and fulfillment location.,Only eligible items are listed for reshipment; buyer-facing entry and LWR support require verification.,OrderSummary; FulfillmentOrder; Shipment,SRC-035;SRC-130,In scope,,DEC-004,Documented,NOT RUN\nCAP-052,Apply post-order discounts and price adjustments,STG-SERVICE,License-gated,Applies an amount or percentage discount to one or more eligible order items after checkout.,order summary with eligible items; discount reason.,\"Discount creates change orders and updates order summary totals; not included in D2C Commerce; service-agent action, not a cart promotion.\",OrderSummary; OrderItemSummary; ChangeOrder,SRC-035;SRC-131,In scope,,DEC-004,Documented,NOT RUN\nCAP-053,Place assisted orders on behalf of a buyer,STG-SERVICE,License-gated,Lets a service agent create an order for a customer and generate a payment link for payment.,Order Management Growth or Connected Commerce license; Order on Behalf Of flow configured; customer account and buyer context; Payments setup for payment links.,B2B orders require verifying buyer identity and selecting a buyer owner; multiple payment types and multiple delivery groups are unavailable; payment link requires authorization and reconciliation design.,Order; Account; Cart; PaymentLink,SRC-035;SRC-132;SRC-133;SRC-134,In scope,,DEC-004,Documented,NOT RUN\n",
    "data-entities.csv": "id,name,apiName,primaryStageId,subcategory,classification,role,meaning,example,notes,sourceIds,sourceUrl,status\nJ021,Account,Account,STG-ACCESS,Buyer accounts and groups,Standard / system,Main,\"One organization the business deals with; here, the hospital customer.\",North Valley Hospital.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm,active\nJ022,Buyer Account,BuyerAccount,STG-ACCESS,Buyer accounts and groups,Standard / system,Main,\"Marks one account as enabled to buy in the store, with its buyer settings.\",North Valley Hospital enabled as a B2B buyer.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyeraccount.htm,active\nJ024,Buyer Group,BuyerGroup,STG-ACCESS,Buyer accounts and groups,Standard / system,Supporting,\"One group of buyers that share pricing, entitlement and promotion rules.\",Regional Hospitals buyer group.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergroup.htm,active\nJ027,Buyer Group Related Object,BuyerGroupRelatedObject,STG-ACCESS,Buyer accounts and groups,Standard / system,Supporting,Associates a currency or a supported ship-to country with a buyer group.,US dollars and United States assigned to Regional Hospitals.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergrouprelatedobject.htm,active\nJ039,External Managed Account,DelegatedAccount,STG-ACCESS,Buyer accounts and groups,Standard / system,Supporting,One delegated relationship that lets an external user manage another account.,A purchasing-group contact authorized to buy for North Valley Hospital.,Applies only if delegated account management is used; verify.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_delegatedaccount.htm,active\nJ025,Buyer Group Member,BuyerGroupMember,STG-ACCESS,Buyer accounts and groups,Standard / system,Main,Places one buyer in one buyer group.,North Valley Hospital added to Regional Hospitals.,\"Flagged for review, though group membership is usually how buyers get access; verify.\",SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergroupmember.htm,active\nJ031,Contact,Contact,STG-ACCESS,Customer accounts and contacts,Standard / system,Supporting,\"One person at an account, such as a buyer or a receiving contact.\",\"Alex Morgan, materials manager at North Valley Hospital.\",Flagged for review. Buyer users are normally tied to a person record; verify.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contact.htm,active\nJ032,Contact Point Address,ContactPointAddress,STG-ACCESS,Customer accounts and contacts,Standard / system,Supporting,One saved billing or shipping address for a buyer.,\"Ship-to: 102 Spring Valley Road, Receiving Dock B.\",The definition cites individual or person accounts; verify for business buyers.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactpointaddress.htm,active\nJ035,Entitlement Buyer Group,CommerceEntitlementBuyerGroup,STG-ACCESS,Store access and entitlements,Standard / system,Supporting,Applies one entitlement policy to one buyer group.,Hospital Products policy applied to Regional Hospitals.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_commerceentitlementbuyergroup.htm,active\nJ036,Entitlement Policy,CommerceEntitlementPolicy,STG-ACCESS,Store access and entitlements,Standard / system,Supporting,One policy controlling which products and prices a buyer group can see.,Hospital Products policy covering wound-care items.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_commerceentitlementpolicy.htm,active\nJ042,Store Buyer Group,WebStoreBuyerGroup,STG-ACCESS,Store access and entitlements,Standard / system,Main,Gives one buyer group access to one store.,Regional Hospitals assigned to ABC Hospital Supply Store.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/sforce-api-objects-list.html,active\nJ038,Entitlement Product,CommerceEntitlementProduct,STG-ACCESS,Store access and entitlements,Standard / system,Supporting,Adds one product to one entitlement policy.,Surgical Dressing Box included in the Hospital Products policy.,\"Flagged for review, though policies normally list products this way; verify.\",SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_commerceentitlementproduct.htm,active\nJ041,Sales Organization,Sales_Organization__c,STG-ACCESS,Customer sales relationships,Custom / packaged,Supporting,\"Custom, reusable sales organization referenced by customer sales areas.\",Sales organization ABC US West.,Custom; confirm relevance. API name is a captured candidate; verify in target org. Captured custom/packaged object from the DataModel snapshot; not a recommendation — use only if unavoidable and owner-approved.,SRC-074,,active\nJ034,Customer Sales Area,Customer_Sales_Area__c,STG-ACCESS,Customer sales relationships,Custom / packaged,Supporting,\"Custom sales-area context for a sold-to customer, with sales organization, distribution channel and division codes.\",\"Sales org 1000, channel 10, division 00 for North Valley Hospital.\",Custom ERP-style record; confirm use. API name is a captured candidate; verify in target org. Captured custom/packaged object from the DataModel snapshot; not a recommendation — use only if unavoidable and owner-approved.,SRC-074,,active\nJ033,Customer Partner Assignment,Customer_Partner_Assignment__c,STG-ACCESS,Customer sales relationships,Custom / packaged,Supporting,Custom assignment of one partner function to a customer's sales area.,Ship-to partner North Valley Hospital Main Campus for the hospital's sales area.,Custom; verify fields and whether order processing uses it. API name is a captured candidate; verify in target org. Captured custom/packaged object from the DataModel snapshot; not a recommendation — use only if unavoidable and owner-approved.,SRC-074,,active\nJ028,Buyer Group Share,BuyerGroupShare,STG-ACCESS,History and sharing,Standard / system,Supporting,Access entry granting visibility of one buyer group. Not a business transaction.,Merchandising team granted access to Regional Hospitals.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ040,External Managed Account Share,DelegatedAccountShare,STG-ACCESS,History and sharing,Standard / system,Supporting,Access entry granting visibility of one delegated-account record. Not a business transaction.,Partner admins granted access to the delegated relationship.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ023,Buyer Account Share,BuyerAccountShare,STG-ACCESS,History and sharing,Standard / system,Supporting,Access entry granting a user or group visibility of one buyer record. Not a business transaction.,Account team granted read access to the hospital's buyer record.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ026,Buyer Group Member Share,BuyerGroupMemberShare,STG-ACCESS,History and sharing,Standard / system,Supporting,Access entry granting visibility of one buyer-group membership. Not a business transaction.,Commerce admins granted access to the hospital's group membership.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ037,Entitlement Policy History,CommerceEntitlementPolicyHistory,STG-ACCESS,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on an entitlement policy. Not a business transaction.,Policy description updated to include dressings.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ019,Store,WebStore,STG-CATALOG,Stores and catalogs,Standard / system,Main,\"One B2B storefront where buyers browse, price and order.\",ABC Hospital Supply Store.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstore.htm,active\nJ011,Catalog,ProductCatalog,STG-CATALOG,Stores and catalogs,Standard / system,Main,One catalog holding the category hierarchy shown to buyers.,Hospital Supplies Catalog.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productcatalog.htm,active\nJ018,Sales Store Catalog,SalesStoreCatalog,STG-CATALOG,Stores and catalogs,Standard / system,Supporting,One association between a store and a catalog in the sales-store model.,Hospital Supplies Catalog associated with the ABC hospital store.,Overlaps with J020; verify which one this store uses.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_salesstorecatalog.htm,active\nJ020,Store Catalog,WebStoreCatalog,STG-CATALOG,Stores and catalogs,Standard / system,Supporting,Assigns one catalog to one store.,Hospital Supplies Catalog assigned to ABC Hospital Supply Store.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstorecatalog.htm,active\nJ012,Category,ProductCategory,STG-CATALOG,Categories and products,Standard / system,Supporting,One category in a catalog's hierarchy.,Wound Care > Dressings.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productcategory.htm,active\nJ015,Product Category Product,ProductCategoryProduct,STG-CATALOG,Categories and products,Standard / system,Supporting,Assigns one product to one category.,Surgical Dressing Box placed in Wound Care > Dressings.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productcategoryproduct.htm,active\nJ013,Product,Product2,STG-CATALOG,Categories and products,Standard / system,Main,One product the company sells.,Surgical Dressing Box (50 sterile dressings).,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm,active\nJ016,Product Quantity Rule,ProductQuantityRule,STG-CATALOG,Purchase quantity rules,Standard / system,Supporting,Links one purchase-quantity rule to one product.,Box quantity limits applied to Surgical Dressing Box.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productquantityrule.htm,active\nJ017,Quantity Rule,PurchaseQuantityRule,STG-CATALOG,Purchase quantity rules,Standard / system,Supporting,One rule restricting how many units of a product can be bought.,\"Minimum 1, maximum 20, in steps of 1 box.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_purchasequantityrule.htm,active\nJ030,Catalog Share,ProductCatalogShare,STG-CATALOG,History and sharing,Standard / system,Supporting,Access entry granting visibility of one catalog. Not a business transaction.,Catalog managers granted edit access to Hospital Supplies Catalog.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ014,Product Catalog History,ProductCatalogHistory,STG-CATALOG,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a catalog. Not a business transaction.,Catalog name changed from Hospital Supplies to Hospital Supplies 2026.,Requires field history tracking; verify.,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ127,Buyer Group Price Book,BuyerGroupPricebook,STG-PRICING,Price books and assignments,Standard / system,Supporting,Assigns one price book to one buyer group.,Hospital Contract Prices assigned to Regional Hospitals.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergrouppricebook.htm,active\nJ131,Store Price Book,WebStorePricebook,STG-PRICING,Price books and assignments,Standard / system,Supporting,Assigns one price book to one store.,Hospital Contract Prices assigned to ABC Hospital Supply Store.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstorepricebook.htm,active\nJ128,Price Book,Pricebook2,STG-PRICING,Price books and assignments,Standard / system,Main,One price book listing products and their prices.,Hospital Contract Prices 2026.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebook2.htm,active\nJ145,Price Adjustment Schedule,PriceAdjustmentSchedule,STG-PRICING,Price adjustments and tiers,Standard / system,Supporting,\"One schedule of tiered discounts based on quantity, configuration or product combinations.\",Dressing volume tiers.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_priceadjustmentschedule.htm,active\nJ147,Price Adjustment Tier,PriceAdjustmentTier,STG-PRICING,Price adjustments and tiers,Standard / system,Supporting,One discount tier in a tiered discount schedule.,10–49 boxes: 5% off.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_priceadjustmenttier.htm,active\nJ149,Price Book Entry Adjustment,PricebookEntryAdjustment,STG-PRICING,Price adjustments and tiers,Standard / system,Supporting,Read-only link between a product price and a tiered discount schedule.,Dressing volume tiers linked to the $45.00 dressing-box price.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebookentryadjustment.htm,active\nJ148,Price Adjustment Tier History,PriceAdjustmentTierHistory,STG-PRICING,Price adjustments and tiers,Standard / system,Supporting,Audit entry for one tracked field change on a discount tier. Not a business transaction.,Tier discount changed from 4% to 5%.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ129,Price Book Entry,PricebookEntry,STG-PRICING,Product prices,Standard / system,Main,One product's price in one price book.,Surgical Dressing Box at $45.00.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebookentry.htm,active\nJ146,Price Adjustment Schedule History,PriceAdjustmentScheduleHistory,STG-PRICING,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a tiered discount schedule. Not a business transaction.,Schedule renamed to Dressing Volume 2026.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ130,Price Book Entry History,PricebookEntryHistory,STG-PRICING,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a product price. Not a business transaction.,List price changed from $46.00 to $45.00.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ150,Promotion,Promotion,STG-PROMOTIONS,Promotion setup and eligibility,Standard / system,Main,One promotion offered in a store.,10% off wound-care dressings.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotion.htm,active\nJ159,Promotion Tier,PromotionTier,STG-PROMOTIONS,Promotion setup and eligibility,Standard / system,Supporting,One tier of a multi-tier promotion.,\"Spend $500+: 5% off; $1,000+: 8% off.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotiontier.htm,active\nJ153,Promotion Qualifier,PromotionQualifier,STG-PROMOTIONS,Promotion setup and eligibility,Standard / system,Supporting,\"The product, category or order a buyer must purchase to qualify for a promotion.\",Qualifies when buying any Wound Care item.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionqualifier.htm,active\nJ151,Promotion Line Item Rule,PromotionLineItemRule,STG-PROMOTIONS,Promotion setup and eligibility,Standard / system,Supporting,Compound conditions that decide when a promotion applies.,Applies when the cart has 2 or more wound-care items.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionlineitemrule.htm,active\nJ154,Promotion Segment,PromotionSegment,STG-PROMOTIONS,Promotion audience and targets,Standard / system,Supporting,One segment that makes promotions available to stores or buyer groups.,Regional Hospitals promotion segment.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionsegment.htm,active\nJ155,Promotion Segment Buyer Group,PromotionSegmentBuyerGroup,STG-PROMOTIONS,Promotion audience and targets,Standard / system,Supporting,Adds one buyer group to one promotion segment.,Regional Hospitals added to its promotion segment.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionsegmentbuyergroup.htm,active\nJ156,Promotion Segment Sales Store,PromotionSegmentSalesStore,STG-PROMOTIONS,Promotion audience and targets,Standard / system,Supporting,Adds one store to one promotion segment.,ABC Hospital Supply Store added to the segment.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionsegmentsalesstore.htm,active\nJ152,Promotion Market Segment,PromotionMarketSegment,STG-PROMOTIONS,Promotion audience and targets,Standard / system,Supporting,One B2B market segment that promotions can be assigned to.,Hospital market segment.,Relationship to J154 is unclear; verify.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionmarketsegment.htm,active\nJ158,Promotion Target,PromotionTarget,STG-PROMOTIONS,Promotion audience and targets,Standard / system,Supporting,\"The product, category or order that receives a promotion's discount.\",10% off Surgical Dressing Box.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotiontarget.htm,active\nJ135,Cart Item Price Adjustment,CartItemPriceAdjustment,STG-PROMOTIONS,Cart discounts,Standard / system,Supporting,\"One price adjustment, such as a promotion discount, on a cart line.\",−$9.00 on the two-box line.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartitempriceadjustment.htm,active\nJ133,Cart Adjustment Group,WebCartAdjustmentGroup,STG-PROMOTIONS,Cart discounts,Standard / system,Supporting,Groups related price adjustments applied to a cart.,Wound-care promotion adjustments on the hospital's cart.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcartadjustmentgroup.htm,active\nJ134,Cart Delivery Group Method Adjustment,CartDeliveryGroupMethodAdj,STG-PROMOTIONS,Cart discounts,Standard / system,Supporting,One shipping-promotion discount on a delivery method.,$12.00 ground shipping waived.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartdeliverygroupmethodadj.htm,active\nJ136,Coupon,Coupon,STG-PROMOTIONS,Coupons and redemption,Standard / system,Main,One coupon code used to unlock an eligible promotion.,WOUND10.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_coupon.htm,active\nJ137,Coupon Code Redemption,CouponCodeRedemption,STG-PROMOTIONS,Coupons and redemption,Standard / system,Main,One recorded use of a coupon code.,WOUND10 redeemed once by North Valley Hospital.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_couponcoderedemption.htm,active\nJ132,Cart Adjustment Basis,WebCartAdjustmentBasis,STG-PROMOTIONS,Coupons and redemption,Standard / system,Supporting,Records the coupon behind a cart price adjustment.,Coupon WOUND10 behind a 10% cart discount.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcartadjustmentbasis.htm,active\nJ139,Order Adjustment Group,OrderAdjustmentGroup,STG-PROMOTIONS,Order and fulfillment adjustments,Standard / system,Supporting,Groups the price adjustments applied to an order.,Wound-care promotion adjustments on the hospital's order.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderadjustmentgroup.htm,active\nJ141,Order Adjustment Group Summary,OrderAdjustmentGroupSummary,STG-PROMOTIONS,Order and fulfillment adjustments,Standard / system,Supporting,Current state of one group of order price adjustments after changes.,Order-level discount group after the return.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderadjustmentgroupsummary.htm,active\nJ142,Order Product Adjustment Line Item,OrderItemAdjustmentLineItem,STG-PROMOTIONS,Order and fulfillment adjustments,Standard / system,Supporting,One price adjustment applied to an order line.,−$9.00 on the two-box order line.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemadjustmentlineitem.htm,active\nJ144,Order Product Adjustment Line Item Summary,OrderItemAdjustmentLineSummary,STG-PROMOTIONS,Order and fulfillment adjustments,Standard / system,Supporting,Current state of the price adjustments on an ordered line after changes.,Discount on the one remaining box: −$4.50.,How discounts are prorated after a return depends on configuration.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemadjustmentlinesummary.htm,active\nJ138,Fulfillment Order Item Adjustment,FulfillmentOrderItemAdjustment,STG-PROMOTIONS,Order and fulfillment adjustments,Standard / system,Supporting,One price adjustment carried onto a fulfillment line.,−$9.00 discount on the two-box fulfillment line.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fulfillmentorderitemadjustment.htm,active\nJ157,Promotion Share,PromotionShare,STG-PROMOTIONS,History and sharing,Standard / system,Supporting,Access entry granting visibility of one promotion. Not a business transaction.,Marketing team granted edit access to the dressing promotion.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ140,Order Adjustment Group History,OrderAdjustmentGroupHistory,STG-PROMOTIONS,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on an order's adjustment group. Not a business transaction.,Adjustment group description edited.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ143,Order Product Adjustment Line Item History,OrderItemAdjustmentLineItemHistory,STG-PROMOTIONS,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on an order-line adjustment. Not a business transaction.,Adjustment description edited.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ161,Opportunity,Opportunity,STG-QUOTES,Sales opportunities,Standard / system,Main,One sales deal being pursued.,North Valley Hospital annual dressing supply deal.,Flagged for review; may not be part of store buying.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunity.htm,active\nJ162,Quote,Quote,STG-QUOTES,Quote and quote lines,Standard / system,Main,One proposal of prices for products and services.,Quote for 200 Surgical Dressing Boxes at $42.00 each.,Whether quotes turn into store orders here is unverified.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quote.htm,active\nJ164,Quote Line Item,QuoteLineItem,STG-QUOTES,Quote and quote lines,Standard / system,Main,\"One product, quantity and price proposed on a quote.\",Surgical Dressing Box × 200 at $42.00.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotelineitem.htm,active\nJ166,Quote PDF,QuoteDocument,STG-QUOTES,Generated quote documents,Standard / system,Supporting,One generated document version of a quote.,PDF of the dressing quote sent to the hospital.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotedocument.htm,active\nJ163,Quote History,QuoteHistory,STG-QUOTES,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a quote. Not a business transaction.,Quote expiration date extended by 30 days.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ165,Quote Line Item History,QuoteLineItemHistory,STG-QUOTES,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a quote line. Not a business transaction.,Quoted unit price changed from $43.00 to $42.00.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ167,Quote Share,QuoteShare,STG-QUOTES,History and sharing,Standard / system,Supporting,Access entry granting visibility of one quote. Not a business transaction.,Sales manager granted access to the hospital's quote.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ002,Cart,WebCart,STG-CART,Cart and products,Standard / system,Main,\"One buyer's shopping cart in the store, with product, shipping and tax totals.\",\"North Valley Hospital's cart: 2 Surgical Dressing Boxes, $90.00 subtotal plus shipping.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcart.htm,active\nJ006,Cart Item,CartItem,STG-CART,Cart and products,Standard / system,Main,\"One product or charge line in a cart, with its quantity and price.\",Surgical Dressing Box × 2 at $45.00 each.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartitem.htm,active\nJ003,Cart Checkout Session,CartCheckoutSession,STG-CART,Checkout sessions and validation,Standard / system,Main,One checkout attempt that carries a cart through checkout toward an order.,Session started when the hospital's buyer clicks Checkout on the two-box cart.,Checkout steps depend on store configuration; verify.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartcheckoutsession.htm,active\nJ007,Cart Message,CartValidationOutput,STG-CART,Checkout sessions and validation,Standard / system,Supporting,\"One error or warning message attached to part of a cart, such as a line or delivery group.\",Warning on the dressing-box line: requested quantity exceeds available stock.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartvalidationoutput.htm,active\nJ005,Cart Delivery Group Method,CartDeliveryGroupMethod,STG-CART,Delivery and inventory,Standard / system,Supporting,The delivery option selected for one cart delivery group.,\"Ground delivery, 3–5 business days, $12.00.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartdeliverygroupmethod.htm,active\nJ004,Cart Delivery Group,CartDeliveryGroup,STG-CART,Delivery and inventory,Standard / system,Main,Groups the cart lines going to one delivery address.,\"Both boxes going to North Valley Hospital, Receiving Dock B.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartdeliverygroup.htm,active\nJ009,Inventory Reservation,InventoryReservation,STG-CART,Delivery and inventory,Standard / system,Supporting,Tracks inventory held for one cart while checkout completes.,2 dressing boxes held while the hospital completes checkout.,Applies only if inventory reservation is configured.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_inventoryreservation.htm,active\nJ029,Cart Share,WebCartShare,STG-CART,History and sharing,Standard / system,Supporting,Access entry granting a user or group visibility of one cart. Not a business transaction.,Second hospital buyer granted access to the shared dressing cart.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ109,Sales Channel,SalesChannel,STG-ORDERCAPTURE,Order source and buyer,Standard / system,Supporting,Identifies where an order came from.,B2B Store channel.,Flagged for review; module fit uncertain.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_saleschannel.htm,active\nJ090,Order,Order,STG-ORDERCAPTURE,Original orders and order products,Standard / system,Main,One order: either the original purchase or a later change order.,Original order for 2 boxes; a later change order records −1 for the return.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_order.htm,active\nJ095,Order Product,OrderItem,STG-ORDERCAPTURE,Original orders and order products,Standard / system,Main,\"One product, service or charge line on an order or change order.\",\"Surgical Dressing Box × 2 at $45.00; on the change order, quantity −1.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitem.htm,active\nJ102,Order Product Type,OrderItemType,STG-ORDERCAPTURE,Original orders and order products,Standard / system,Supporting,Shows whether an order line is a product line or a charge line.,Product line for the boxes; charge line for shipping.,Exact role is unclear; verify.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemtype.htm,active\nJ091,Order Delivery Group,OrderDeliveryGroup,STG-ORDERCAPTURE,Delivery groups,Standard / system,Supporting,Groups the order lines that share one delivery method and address.,Both boxes by ground to Receiving Dock B.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderdeliverygroup.htm,active\nJ092,Order Delivery Group Summary,OrderDeliveryGroupSummary,STG-ORDERCAPTURE,Delivery groups,Standard / system,Supporting,Current state of the products that share one recipient and delivery method.,Ground delivery group showing 1 box kept after the return.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderdeliverygroupsummary.htm,active\nJ098,Order Product Summary Relationship,OrderItemSummaryRelationship,STG-ORDERCAPTURE,\"Order summaries, summary lines and changes\",Standard / system,Supporting,\"Connects a main ordered line to an associated line, such as a bundle component.\",Wound-care kit line linked to the dressing box it includes.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemsummaryrelationship.htm,active\nJ103,Order Summary,OrderSummary,STG-ORDERCAPTURE,\"Order summaries, summary lines and changes\",Standard / system,Main,Current view of one order: the original order plus later changes.,The hospital's order now showing 1 box kept and 1 returned.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ordersummary.htm,active\nJ104,Order Summary Additional Info,OrderSummaryAdditionalInfo,STG-ORDERCAPTURE,\"Order summaries, summary lines and changes\",Standard / system,Supporting,\"Extra context stored for an order, such as inventory reservation details.\",Reservation details kept for the hospital's order.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ordersummaryadditionalinfo.htm,active\nJ097,Order Product Summary,OrderItemSummary,STG-ORDERCAPTURE,\"Order summaries, summary lines and changes\",Standard / system,Main,Current quantities and state of one ordered line after later changes.,\"Ordered 2, returned 1, current quantity 1.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemsummary.htm,active\nJ089,ABC PO Confirmation (anonymized API),ABC_PO_Confirmation__c,STG-ORDERCAPTURE,Confirmations and related data,Custom / packaged,Supporting,Custom tracker for one confirmation-email attempt on an approved test order.,Confirmation email attempt for the hospital's test order.,Proof-of-concept; confirm production relevance. API name is a captured candidate; verify in target org. Captured custom/packaged object from the DataModel snapshot; not a recommendation — use only if unavoidable and owner-approved.,SRC-074,,active\nJ096,Order Product History,OrderItemHistory,STG-ORDERCAPTURE,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on an order line. Not a business transaction.,Line description edited before activation.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ105,Order Summary Additional Info Share,OrderSummaryAdditionalInfoShare,STG-ORDERCAPTURE,History and sharing,Standard / system,Supporting,Access entry granting visibility of an order's extra-context record. Not a business transaction.,Fulfillment team granted access to the reservation details.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ108,Order Summary Share,OrderSummaryShare,STG-ORDERCAPTURE,History and sharing,Standard / system,Supporting,Access entry granting visibility of one order's current view. Not a business transaction.,Service team granted read access to the hospital's order.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ064,Shipping Configuration Set,ShippingConfigurationSet,STG-FULFILLMENT,Routing and delivery setup,Standard / system,Supporting,One shipping configuration for a set of products in a store.,Standard shipping rules for wound-care products.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shippingconfigurationset.htm,active\nJ043,Delivery Estimation Setup,DeliveryEstimationSetup,STG-FULFILLMENT,Routing and delivery setup,Standard / system,Supporting,One configuration for the delivery estimates a store shows.,Estimated delivery shown as 3–5 business days at checkout.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_deliveryestimationsetup.htm,active\nJ107,Order Summary Routing Schedule,OrderSummaryRoutingSchedule,STG-FULFILLMENT,Routing and delivery setup,Standard / system,Supporting,One attempt to route an order to inventory locations for fulfillment.,Routing attempt assigning both boxes to the Reno warehouse.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ordersummaryroutingschedule.htm,active\nJ062,Shipping Carrier,ShippingCarrier,STG-FULFILLMENT,Shipping carriers and methods,Standard / system,Supporting,One shipping company in the carrier setup.,Valley Freight Lines.,\"Salesforce setup only, separate from the carrier's own systems.\",SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shippingcarrier.htm,active\nJ053,Location Shipping Carrier Method,LocationShippingCarrierMethod,STG-FULFILLMENT,Shipping carriers and methods,Standard / system,Supporting,One carrier service available at a location or location group.,Ground service available from the Reno warehouse.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_locationshippingcarriermethod.htm,active\nJ054,Order Delivery Method,OrderDeliveryMethod,STG-FULFILLMENT,Shipping carriers and methods,Standard / system,Supporting,\"One delivery method, with the options a buyer chose for it.\",Standard Ground.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderdeliverymethod.htm,active\nJ063,Shipping Carrier Method,ShippingCarrierMethod,STG-FULFILLMENT,Shipping carriers and methods,Standard / system,Supporting,One service offered by a shipping carrier.,\"Valley Freight Ground, 3–5 days.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shippingcarriermethod.htm,active\nJ051,Location Group,LocationGroup,STG-FULFILLMENT,Locations and inventory,Standard / system,Supporting,One group of locations treated together for inventory availability.,West Region Warehouses.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_locationgroup.htm,active\nJ065,Web Store Inventory Source,WebStoreInventorySource,STG-FULFILLMENT,Locations and inventory,Standard / system,Supporting,Sets where a store reads inventory availability from.,Store availability drawn from West Region Warehouses.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstoreinventorysource.htm,active\nJ052,Location Group Assignment,LocationGroupAssignment,STG-FULFILLMENT,Locations and inventory,Standard / system,Supporting,Places one location in one location group.,Reno warehouse added to West Region Warehouses.,Flagged for review.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_locationgroupassignment.htm,active\nJ050,Location,Location,STG-FULFILLMENT,Locations and inventory,Standard / system,Supporting,\"One physical place, such as a warehouse, used for inventory or fulfillment.\",Reno Distribution Warehouse.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_location.htm,active\nJ049,Inventory Item Reservation,InventoryItemReservation,STG-FULFILLMENT,Locations and inventory,Standard / system,Supporting,Inventory reserved for one product at one location.,2 dressing boxes reserved at the Reno warehouse.,Depends on the inventory service in use; verify.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_inventoryitemreservation.htm,active\nJ160,Address,Address,STG-FULFILLMENT,Locations and inventory,Standard / system,Supporting,\"One mailing, billing or home address belonging to a location.\",Reno warehouse: 50 Industrial Way.,Defined as a location address; buyer addresses are J032. Verify.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_address.htm,active\nJ044,Fulfillment Order,FulfillmentOrder,STG-FULFILLMENT,Fulfillment orders and fulfillment order products,Standard / system,Main,\"One unit of fulfillment work for lines that share a location, delivery method and recipient.\",Ship 2 dressing boxes from the Reno warehouse by ground to the hospital.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fulfillmentorder.htm,active\nJ047,Fulfillment Order Product,FulfillmentOrderLineItem,STG-FULFILLMENT,Fulfillment orders and fulfillment order products,Standard / system,Main,One product or delivery-charge quantity assigned to fulfillment work.,\"Surgical Dressing Box, quantity 2.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fulfillmentorderlineitem.htm,active\nJ056,Pick Ticket Assignment,PickTicketAssignment,STG-FULFILLMENT,Picking and packing,Standard / system,Supporting,Links one piece of fulfillment work to one pick list.,The hospital's shipment work added to the morning pick list.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pickticketassignment.htm,active\nJ055,Pick Ticket,PickTicket,STG-FULFILLMENT,Picking and packing,Standard / system,Main,One list of product quantities for staff to pick at a location.,Morning pick list at the Reno warehouse.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pickticket.htm,active\nJ057,Pick Ticket Product,PickTicketProduct,STG-FULFILLMENT,Picking and packing,Standard / system,Main,One product quantity to pick on a pick list.,Surgical Dressing Box × 2 from aisle 4.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pickticketproduct.htm,active\nJ060,Shipment Item,ShipmentItem,STG-FULFILLMENT,Shipments and shipment items,Standard / system,Main,One product quantity included in a shipment.,2 Surgical Dressing Boxes in the carton.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shipmentitem.htm,active\nJ058,Shipment,Shipment,STG-FULFILLMENT,Shipments and shipment items,Standard / system,Main,\"One shipment of order products, with carrier and tracking details.\",\"One carton by ground, tracking number TRACK-DEMO-001.\",Field Service also uses this record type; this page covers its order shipment use.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shipment.htm,active\nJ045,Fulfillment Order History,FulfillmentOrderHistory,STG-FULFILLMENT,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on fulfillment work. Not a business transaction.,Fulfillment location changed from Reno to Sacramento.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ048,Fulfillment Order Product History,FulfillmentOrderLineItemHistory,STG-FULFILLMENT,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a fulfillment line. Not a business transaction.,Fulfillment quantity edited from 2 to 1.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ059,Shipment History,ShipmentHistory,STG-FULFILLMENT,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a shipment. Not a business transaction.,Tracking number added to the carton.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ061,Shipment Item History,ShipmentItemHistory,STG-FULFILLMENT,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a shipment item. Not a business transaction.,Shipped quantity corrected from 1 to 2.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ182,Tax Engine,TaxEngine,STG-TAX,Tax setup and rates,Standard / system,Supporting,One configured tax-engine provider instance and its merchant credentials.,Connection to an external tax provider's sandbox.,Salesforce setup only; transactions at the provider are external.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxengine.htm,active\nJ183,Tax Policy,TaxPolicy,STG-TAX,Tax setup and rates,Standard / system,Supporting,A group of tax treatments that decide how products are taxed.,US Medical Supplies tax policy.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxpolicy.htm,active\nJ184,Tax Rate,TaxRate,STG-TAX,Tax setup and rates,Standard / system,Supporting,One tax rate for a tax code and country.,Illustrative 8% rate for a general-goods code.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxrate.htm,active\nJ185,Tax Treatment,TaxTreatment,STG-TAX,Tax setup and rates,Standard / system,Supporting,\"Details of how tax is calculated, including which tax engine to use.\",Surgical supplies taxed through the external engine.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxtreatment.htm,active\nJ008,Cart Tax,CartTax,STG-TAX,Cart tax,Standard / system,Main,One tax amount calculated for a cart line before the order is placed.,Estimated tax of $7.20 on the two-box line.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_carttax.htm,active\nJ046,Fulfillment Order Item Tax,FulfillmentOrderItemTax,STG-TAX,Order and fulfillment tax,Standard / system,Main,Tax on one fulfillment line or its adjustment.,$7.20 tax on the two-box fulfillment line.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fulfillmentorderitemtax.htm,active\nJ099,Order Product Tax Line Item,OrderItemTaxLineItem,STG-TAX,Order and fulfillment tax,Standard / system,Main,One tax amount applied to an order line.,$7.20 tax on the two-box line.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemtaxlineitem.htm,active\nJ101,Order Product Tax Line Item Summary,OrderItemTaxLineItemSummary,STG-TAX,Order and fulfillment tax,Standard / system,Main,\"Current tax on an ordered line or its adjustment, after later changes.\",Line tax now $3.60 after one box is returned.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemtaxlineitemsummary.htm,active\nEXT01,Stripe tax transaction,,STG-TAX,Return and provider tax,External record,Main,\"A tax transaction recorded by Stripe outside Salesforce, with a reversal recorded separately when applicable.\",A provider tax transaction; a reversal was not verified.,\"External provider record, not a Salesforce object.\",SRC-074,,active\nJ171,Return Order Item Tax,ReturnOrderItemTax,STG-TAX,Return and provider tax,Standard / system,Main,Tax on one return line or return adjustment.,$3.60 tax on the returned box.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorderitemtax.htm,active\nJ100,Order Product Tax Line Item History,OrderItemTaxLineItemHistory,STG-TAX,History and audit,Standard / system,Supporting,Audit entry for one tracked field change on an order-line tax amount. Not a business transaction.,Tax rate field corrected.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ001,Order Product Summary Change,OrderItemSummaryChange,STG-RETURNS,Cancellation and order changes,Standard / system,Supporting,\"Records one change to an ordered line's current state, such as a quantity reduced by a cancellation or return.\",Return of 1 of 2 Surgical Dressing Boxes reduces the line's current quantity from 2 to 1.,\"System-generated. It records the effect on the order, not the return itself.\",SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemsummarychange.htm,active\nJ168,Return Order,ReturnOrder,STG-RETURNS,Return orders and products,Standard / system,Main,One authorized return of ordered products; it can also cover a repair return.,Return authorization for 1 Surgical Dressing Box.,No direct link to the resulting change order is asserted.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorder.htm,active\nJ172,Return Order Line Item,ReturnOrderLineItem,STG-RETURNS,Return orders and products,Standard / system,Main,\"One product and the quantities expected, received, rejected and returned on a return.\",\"Surgical Dressing Box: expected 1, received 1, rejected 0.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorderlineitem.htm,active\nJ106,Order Summary Relationship,OrderSummaryRelationship,STG-RETURNS,Return adjustments and exchanges,Standard / system,Supporting,Connects an original order to a related exchange order.,Original order linked to an exchange order shipping a replacement box.,\"The scenario is a return, not an exchange.\",SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ordersummaryrelationship.htm,active\nJ170,Return Order Item Adjustment,ReturnOrderItemAdjustment,STG-RETURNS,Return adjustments and exchanges,Standard / system,Supporting,\"One price adjustment on a return line, such as a fee or a reversed discount.\",$5.00 restocking fee on the returned box.,Fees were not demonstrated.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorderitemadjustment.htm,active\nJ169,Return Order History,ReturnOrderHistory,STG-RETURNS,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a return. Not a business transaction.,Return reason edited to Damaged in transit.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ173,Return Order Line Item History,ReturnOrderLineItemHistory,STG-RETURNS,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a return line. Not a business transaction.,Received quantity updated from 0 to 1.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ174,Return Order Share,ReturnOrderShare,STG-RETURNS,History and sharing,Standard / system,Supporting,Access entry granting visibility of one return. Not a business transaction.,Warehouse receiving team granted access to the return.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ074,Invoice Line,InvoiceLine,STG-INVOICES,Invoices and lines,Standard / system,Main,\"One amount owed for a product, service or fee on an invoice.\",\"Surgical Dressing Box × 2, $90.00.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_invoiceline.htm,active\nJ072,Invoice,Invoice,STG-INVOICES,Invoices and lines,Standard / system,Main,One bill stating the total the buyer must pay.,$90.00 for 2 boxes + $7.20 tax + $12.00 shipping = $109.20.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_invoice.htm,active\nJ069,Credit Memo Line,CreditMemoLine,STG-INVOICES,Credit memos and lines,Standard / system,Main,\"One product, adjustment or tax line on a credit memo.\",\"Surgical Dressing Box × 1, $45.00 credit.\",,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_creditmemoline.htm,active\nJ066,Credit Memo,CreditMemo,STG-INVOICES,Credit memos and lines,Standard / system,Main,One document reducing what the buyer owes under an earlier invoice.,Credit of $45.00 plus $3.60 tax for the returned box.,A credit is not a refund of money.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_creditmemo.htm,active\nJ068,Credit Memo Invoice Application,CreditMemoInvApplication,STG-INVOICES,Credit applications,Standard / system,Main,Applies an amount from one credit memo to one invoice.,$48.60 credit applied to the hospital's invoice.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_creditmemoinvapplication.htm,active\nJ077,Payment Line Invoice,PaymentLineInvoice,STG-INVOICES,Payment applications,Standard / system,Main,\"One application, or reversal of an application, of a payment amount to an invoice.\",$109.20 card payment applied to the hospital's invoice.,This applies a payment to an invoice. It is not a refund link.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentlineinvoice.htm,active\nJ067,Credit Memo History,CreditMemoHistory,STG-INVOICES,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a credit memo. Not a business transaction.,Credit description edited.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ070,Credit Memo Line History,CreditMemoLineHistory,STG-INVOICES,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a credit memo line. Not a business transaction.,Line amount corrected from $46.00 to $45.00.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ071,Credit Memo Share,CreditMemoShare,STG-INVOICES,History and sharing,Standard / system,Supporting,Access entry granting visibility of one credit memo. Not a business transaction.,Accounts receivable team granted access to the credit.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ073,Invoice History,InvoiceHistory,STG-INVOICES,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on an invoice. Not a business transaction.,Invoice due date moved by 15 days.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ075,Invoice Line History,InvoiceLineHistory,STG-INVOICES,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on an invoice line. Not a business transaction.,Line description edited.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ076,Invoice Share,InvoiceShare,STG-INVOICES,History and sharing,Standard / system,Supporting,Access entry granting visibility of one invoice. Not a business transaction.,Hospital finance contact granted read access to the invoice.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ078,Payment Line Invoice History,PaymentLineInvoiceHistory,STG-INVOICES,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a payment-to-invoice application. Not a business transaction.,Applied amount edited.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ111,Gateway Provider Payment Method Type,GtwyProvPaymentMethodType,STG-PAYMENTS,Payment setup and methods,Standard / system,Supporting,Describes one payment method a gateway provider can process.,Card processing mapped for the test gateway provider.,Salesforce setup for an external provider.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_gtwyprovpaymentmethodtype.htm,active\nJ112,Merchant Account Payment Method Type,MerchAccPaymentMethodType,STG-PAYMENTS,Payment setup and methods,Standard / system,Supporting,One payment method within a store's set of payment methods.,Card listed first in the store's payment options.,Flagged for review.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_merchaccpaymentmethodtype.htm,active\nJ010,Merchant Account Payment Method Set,MerchAccPaymentMethodSet,STG-PAYMENTS,Payment setup and methods,Standard / system,Supporting,One ordered list of the payment methods a store offers at checkout.,\"Store payment options, in order: card, then bank transfer.\",Verify which methods are actually configured.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_merchaccpaymentmethodset.htm,active\nJ123,Payment Method,PaymentMethod,STG-PAYMENTS,Payment setup and methods,Standard / system,Supporting,The payment instrument a buyer uses to pay.,Hospital purchasing card on file.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentmethod.htm,active\nJ110,Card Payment Method,CardPaymentMethod,STG-PAYMENTS,Payment setup and methods,Standard / system,Supporting,One saved credit or debit card used as a payment method.,Hospital purchasing card ending 1234.,Applies only if card payment is used.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cardpaymentmethod.htm,active\nJ122,Payment Link,PaymentLink,STG-PAYMENTS,Payment setup and methods,Standard / system,Supporting,One shareable link a customer can use to pay.,Link emailed to the hospital to pay an outstanding balance.,Flagged for review.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentlink.htm,active\nJ113,Order Payment Summary,OrderPaymentSummary,STG-PAYMENTS,Checkout and payment summaries,Standard / system,Main,Current payment amounts for one payment method on one order.,\"Card: $109.20 captured, $48.60 refunded.\",Gateway results may be simulated.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderpaymentsummary.htm,active\nJ115,Payment Authorization,PaymentAuthorization,STG-PAYMENTS,Authorizations and payments,Standard / system,Main,One authorization reserving funds that can later be captured or reversed.,$109.20 authorized on the hospital's card at checkout.,An authorization is not a capture. Invoiced or offline terms may skip it.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentauthorization.htm,active\nJ121,Payment Group,PaymentGroup,STG-PAYMENTS,Authorizations and payments,Standard / system,Main,Groups the payment transactions processed for one order or invoice.,All payment activity for the hospital's order.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgroup.htm,active\nJ114,Payment,Payment,STG-PAYMENTS,Authorizations and payments,Standard / system,Main,\"One recorded payment event, such as a capture.\",$109.20 captured from the hospital's card.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_payment.htm,active\nJ116,Payment Authorization Adjustment,PaymentAuthAdjustment,STG-PAYMENTS,Authorizations and payments,Standard / system,Supporting,One adjustment to an earlier authorization.,Authorization reduced by $48.60 after a pre-shipment change.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentauthadjustment.htm,active\nJ124,Refund,Refund,STG-PAYMENTS,Credits and refunds,Standard / system,Main,\"One return of funds against an earlier payment, with its processing state.\",$48.60 refunded to the hospital's card for the returned box.,A pending refund is not processed. A simulated gateway does not move real money.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_refund.htm,active\nJ118,Payment Credit Transaction,PaymentCreditTransaction,STG-PAYMENTS,Credits and refunds,Standard / system,Supporting,One transaction against a payment credit.,Transaction recording $48.60 against the hospital's payment credit.,Definition is thin; verify.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentcredittransaction.htm,active\nJ117,Payment Credit,PaymentCredit,STG-PAYMENTS,Credits and refunds,Standard / system,Main,Tracks an amount of money returned to the customer.,$48.60 returned to the hospital for one box.,Overlaps with refunds (J124); verify which records this org creates.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentcredit.htm,active\nJ125,Refund Line Payment,RefundLinePayment,STG-PAYMENTS,Credits and refunds,Standard / system,Main,Allocates part of a refund to one earlier payment.,$48.60 of the refund allocated to the original $109.20 capture.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_refundlinepayment.htm,active\nJ119,Payment Gateway,PaymentGateway,STG-PAYMENTS,Gateway and provider evidence,Standard / system,Supporting,The configured connection to one external payment gateway.,Test gateway connection for the hospital store.,The provider is external. A simulated gateway does not move real money.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgateway.htm,active\nJ120,Payment Gateway Log,PaymentGatewayLog,STG-PAYMENTS,Gateway and provider evidence,Standard / system,Supporting,One log of a request and response exchanged with a payment gateway.,Log of the $48.60 refund request and the gateway's reply.,Logs a request; it does not prove bank settlement.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgatewaylog.htm,active\nJ093,Order Payment Summary Reference,OrderPaymentSummaryReference,STG-PAYMENTS,History and sharing,Standard / system,Supporting,Lets one order's payment state be shared with another order.,Original order's card payment also referenced by an exchange order.,Flagged for review; relevant mainly to exchanges.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderpaymentsummaryreference.htm,active\nJ094,Order Payment Summary Share,OrderPaymentSummaryShare,STG-PAYMENTS,History and sharing,Standard / system,Supporting,Access entry granting visibility of one order's payment state. Not a business transaction.,Finance team granted access to the order's payment record.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ126,Refund Line Payment History,RefundLinePaymentHistory,STG-PAYMENTS,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a refund allocation. Not a business transaction.,Allocated amount edited.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ175,Asset,Asset,STG-SERVICE,Customer assets,Standard / system,Main,\"One purchased item the customer owns, tracked for service.\",Surgical Dressing Box lot recorded as purchased by the hospital.,Consumables are rarely tracked this way; verify.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm,active\nJ180,Product Warranty Term,ProductWarrantyTerm,STG-SERVICE,Warranty terms and coverage,Standard / system,Supporting,Links a product or product family to a warranty term.,Surgical Dressing Box covered by the 90-day defect term.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productwarrantyterm.htm,active\nJ181,Warranty Term,WarrantyTerm,STG-SERVICE,Warranty terms and coverage,Standard / system,Supporting,\"One set of warranty coverage terms, including any exchange options.\",Defect coverage: replacement within 90 days.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_warrantyterm.htm,active\nJ176,Asset Warranty,AssetWarranty,STG-SERVICE,Warranty terms and coverage,Standard / system,Main,\"Warranty terms that apply to one owned item, including exclusions and extensions.\",90-day defect coverage on the hospital's box lot.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetwarranty.htm,active\nJ178,Entitlement,Entitlement,STG-SERVICE,Service cases and support,Standard / system,Supporting,The customer support an account or contact is eligible to receive.,Standard support: response within 1 business day.,\"A support entitlement, not commerce visibility (J036).\",SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitlement.htm,active\nJ177,Case,Case,STG-SERVICE,Service cases and support,Standard / system,Main,One customer issue or request.,Hospital reports that one box arrived damaged and asks to return it.,No direct link from cases to returns is assumed.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm,active\nJ179,Entitlement History,EntitlementHistory,STG-SERVICE,History and sharing,Standard / system,Supporting,Audit entry for one tracked field change on a support entitlement. Not a business transaction.,Support end date extended by one year.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ088,Registered External Service,RegisteredExternalService,STG-OPERATIONS,Processing and integrations,Standard / system,Supporting,\"Registers one external service, such as tax or shipping, that a store calls during checkout.\",External tax calculation service registered for the store.,This is a registration in Salesforce. The service runs at an external provider.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_registeredexternalservice.htm,active\nJ080,Async Operation Tracker,AsyncOperationTracker,STG-OPERATIONS,Processing and integrations,Standard / system,Supporting,\"Tracks the status of one background request started from a quote, order or credit memo.\",Background request to turn the hospital's quote into an order.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asyncoperationtracker.htm,active\nJ079,Async Operation Log,AsyncOperationLog,STG-OPERATIONS,Processing and integrations,Standard / system,Main,One progress and status log for a sync with the inventory service.,Nightly availability sync for West Region Warehouses.,,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asyncoperationlog.htm,active\nJ085,Process Exception,ProcessException,STG-OPERATIONS,Exceptions and recovery,Standard / system,Supporting,\"One recorded business-process failure, such as on an order, that needs attention.\",Exception: payment capture failed for the hospital's order.,Created only where processing is set up to raise one.,SRC-074,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processexception.htm,active\nJ087,Process Exception Share,ProcessExceptionShare,STG-OPERATIONS,History and sharing,Standard / system,Supporting,Access entry granting visibility of one process exception. Not a business transaction.,Order operations queue granted access to the exception.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ081,Order Payment Summary Change Event,OrderPaymentSummaryChangeEvent,STG-OPERATIONS,Change events and audit,Change event (not record),Supporting,\"Change-event message reporting a change to an order's payment state. A notification, not a stored record.\",Event sent when the captured amount for the hospital's order changes.,Requires change data capture subscribers; verify.,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ082,Order Product Summary Change Event,OrderItemSummaryChangeEvent,STG-OPERATIONS,Change events and audit,Change event (not record),Supporting,\"Change-event message reporting a change to an ordered line's current state. A notification, not a stored record.\",Event sent when the dressing line's quantity drops after the return.,\"Different from J001, which is a stored change record.\",SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ083,Order Product Tax Line Item Summary Change Event,OrderItemTaxLineItemSummaryChangeEvent,STG-OPERATIONS,Change events and audit,Change event (not record),Supporting,\"Change-event message reporting a change to a line's current tax. A notification, not a stored record.\",Event sent when line tax drops from $7.20 to $3.60.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ084,Order Summary Change Event,OrderSummaryChangeEvent,STG-OPERATIONS,Change events and audit,Change event (not record),Supporting,\"Change-event message reporting a change to an order's current view. A notification, not a stored record.\",Event sent when the order's total drops after the return.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\nJ086,Process Exception Change Event,ProcessExceptionChangeEvent,STG-OPERATIONS,Change events and audit,Change event (not record),Supporting,\"Change-event message reporting that a process exception was created or changed. A notification, not a stored record.\",Event sent when the capture exception is resolved.,,SRC-074,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,active\n",
    "decisions.csv": "id,statement,owner,date,status,authority\nDEC-001,Use Cart & checkout as the first thin-slice stage for the fictional ABC Med worked example.,Rajeev (BA + SA),2026-12-27,Accepted,Owner decision\nDEC-002,\"The DeliveryGuide is a reusable industry reference asset. ABC Med rows are fictional illustrative examples with synthetic data, not approved customer requirements.\",Rajeev (BA + SA),2026-12-27,Accepted,Owner decision\nDEC-003,Use Buyer access as the next DeliveryGuide capability slice for the reusable reference asset.,Rajeev (BA + SA),2026-12-27,Accepted,Owner decision\nDEC-004,Complete the reusable DeliveryGuide capability catalogue across all buying-journey stages using official Salesforce documentation.,Rajeev (BA + SA),2026-12-27,Accepted,Owner decision\nDEC-005,Use Buyer access as the second story slice for the fictional ABC Med worked example; stories are illustrative and unverified.,Rajeev (BA + SA),2026-12-27,Accepted,Owner decision\nDEC-006,Draft fictional ABC Med example stories for all remaining buying-journey stages; stories are illustrative and unverified.,Rajeev (BA + SA),2026-12-27,Accepted,Owner decision\nDEC-007,\"Bound the buying-journey coverage: B2C Concierge bots and external finance reconciliation are out of scope; standard guest checkout is in scope; guest Order Lookup is out of scope (owner, 2026-12-28); the Order Management journey scenarios are a coverage checklist mapped to stories, gaps or out-of-scope rather than one story each.\",Rajeev (BA + SA),2026-12-27,Accepted,Owner decision\n",
    "external-screens.csv": "id,title,route,primaryStageId,personaIds,purpose,keyStates,relatedCapabilityIds,dataEntityIds,sourceIds,status\nSCR-001,Cart page,/cart,STG-CART,PER-BUYER,Review cart lines and product subtotal; change a valid quantity or remove a line; show empty-cart state.,loading;empty;populated;invalid-quantity;denied,CAP-005;CAP-023;CAP-024,J002;J006;J007;J013;J017,SRC-001;SRC-002;SRC-004,active\nSCR-002,Checkout page,/checkout,STG-CART,PER-BUYER,\"Capture a purchase-order reference and review delivery, tax, shipping and final totals before submission.\",loading;ready;recalculating;validation-error;submitted,CAP-006;CAP-033;CAP-034;CAP-040;CAP-041;CAP-023,J002;J003;J004;J005;J006;J007,SRC-002;SRC-003,active\nSCR-003,Order confirmation page,/checkout/confirmation,STG-CART,PER-BUYER,Show the order confirmation reference after a successful purchase-order checkout.,confirmed;pending;error,CAP-006;CAP-027,J090;J103,SRC-002;SRC-003,active\nSCR-004,Login page,Experience Builder login page,STG-ACCESS,PER-BUYER;PER-ADMIN,Authenticate a buyer or administrator to access the storefront and account pages.,signed-out;authenticating;validation-error;redirected,CAP-012,J021;J031,SRC-083,draft\nSCR-005,Register / Self-Registration page,Experience Builder login page,STG-ACCESS,PER-BUYER,Create a buyer account through self-registration when enabled for the store.,form;validating;submitting;verification-pending;error;success,CAP-009,J021;J022;J031,SRC-030;SRC-083,draft\nSCR-006,Forgot Password page,Experience Builder login page,STG-ACCESS,PER-BUYER,Request a password reset for a buyer account.,form;validation-error;submitted;error,CAP-012,J031,SRC-083,draft\nSCR-007,Change Password page,Experience Builder login page,STG-ACCESS,PER-BUYER,Change or set the account password from the profile area.,form;validation-error;submitting;success,CAP-011;CAP-012,J031,SRC-004;SRC-083,draft\nSCR-008,My Account page,Experience Builder My Account page,STG-ACCESS,PER-BUYER;PER-ADMIN,\"Account dashboard with persistent navigation to profile, addresses, orders, lists and other account areas.\",loading;ready;empty;denied;error,CAP-011;CAP-028;CAP-030,J021;J022;J031,SRC-004;SRC-076;SRC-083,draft\nSCR-009,Profile page,Experience Builder My Account page,STG-ACCESS,PER-BUYER;PER-ADMIN,View and edit the buyer profile details and password option.,loading;view;edit;validation-error;saved,CAP-011,J021;J031,SRC-004;SRC-076;SRC-083,draft\nSCR-010,Address List page,Experience Builder My Account page,STG-ACCESS,PER-BUYER;PER-ADMIN,View saved shipping and billing addresses and edit or remove them.,loading;empty;populated;delete-confirm;error,CAP-011,J021;J032,SRC-004;SRC-076,draft\nSCR-011,Address Form page,Experience Builder My Account page,STG-ACCESS,PER-BUYER;PER-ADMIN,Add or edit a shipping or billing address.,form;validating;save-error;saved,CAP-011,J021;J032,SRC-004;SRC-076,draft\nSCR-012,Commerce Storefront (Home) page,Experience Builder standard page,STG-CATALOG,PER-BUYER;PER-ADMIN,\"Storefront landing page with navigation, featured categories and product collections.\",loading;ready;empty;error,CAP-014;CAP-015;CAP-010,J019;J011;J020;J012;J013,SRC-004;SRC-006;SRC-075,draft\nSCR-013,Category / Product List Page (PLP),Experience Builder object page,STG-CATALOG,PER-BUYER;PER-ADMIN,\"Browse products in a category with filters, sorting and product cards.\",loading;populated;empty;no-results;error,CAP-014;CAP-015;CAP-010,J012;J015;J013;J019,SRC-004;SRC-075;SRC-076,draft\nSCR-014,Search Results page,Experience Builder standard page,STG-CATALOG,PER-BUYER;PER-ADMIN,Search the catalog and refine results with filters and sorting.,loading;results;no-results;error,CAP-015,J013;J012;J019,SRC-004;SRC-076,draft\nSCR-015,Product Detail Page (PDP),Experience Builder object page,STG-CATALOG,PER-BUYER;PER-ADMIN,\"View product details, media, pricing, variations, attachments and purchase actions.\",loading;available;out-of-stock;invalid-quantity;error,CAP-016;CAP-017;CAP-019;CAP-024;CAP-005,J013;J016;J017;J129,SRC-004;SRC-076,draft\nSCR-016,My Lists / Wishlist page,Experience Builder standard page,STG-CATALOG,PER-BUYER;PER-ADMIN,View and manage saved wishlists or product lists.,loading;empty;populated;error,CAP-018,J013,SRC-004;SRC-075,draft\nSCR-017,Cart List page,Experience Builder page,STG-CART,PER-BUYER,\"List saved carts and open, create, sort or manage them when advanced cart management is enabled.\",loading;empty;populated;error,CAP-047,J002;J006;J029,SRC-004;SRC-077,draft\nSCR-018,Cart Detail page,Experience Builder object page,STG-CART,PER-BUYER,\"View and edit one saved cart, including lines, sharing, import/export and checkout actions.\",loading;ready;empty;locked;error,CAP-005;CAP-047,J002;J006;J007;J029,SRC-004;SRC-075;SRC-077,draft\nSCR-019,Quick Order page,Experience Builder standard page,STG-CART,PER-BUYER,Enter SKUs or product lines to add multiple items to the cart quickly.,form;validating;partial-success;error,CAP-048,J013;J002;J006,SRC-004;SRC-075,draft\nSCR-020,Split Shipment page,Experience Builder page,STG-CART,PER-BUYER,Split cart items across multiple delivery addresses and shipping groups during checkout.,loading;editing;validating;error;ready,CAP-033,J002;J004;J005;J006,SRC-004;SRC-082,draft\nSCR-021,Order Templates list page,Experience Builder page,STG-CART,PER-BUYER,\"List saved order templates, rename or describe them and add templates to the cart.\",loading;empty;populated;error,CAP-049,J013;J002;J006,SRC-004;SRC-081,draft\nSCR-022,Order Template Detail page,Experience Builder page,STG-CART,PER-BUYER,View and edit products and configurations saved in one order template.,loading;ready;empty;error,CAP-049,J013;J002;J006,SRC-004;SRC-081,draft\nSCR-023,Quote List page,Experience Builder page,STG-QUOTES,PER-BUYER;PER-ADMIN,List buyer quote requests and open their details and status.,loading;empty;populated;error,CAP-025,J162;J164;J163,SRC-004;SRC-080,draft\nSCR-024,Quote Details page,Experience Builder page,STG-QUOTES,PER-BUYER;PER-ADMIN,\"View a quote request with line items, notes and current quote status.\",loading;open;pending;renegotiated;error,CAP-025,J162;J164;J166,SRC-004;SRC-080,draft\nSCR-025,Quote Summary Details page,Experience Builder page,STG-QUOTES,PER-BUYER;PER-ADMIN,\"Review a quote summary and accept and buy, copy to cart, renegotiate or decline it.\",loading;ready;accepting;renegotiating;error,CAP-025;CAP-026,J162;J164;J166,SRC-004;SRC-080,draft\nSCR-026,Quote Confirmation page,Experience Builder page,STG-QUOTES,PER-BUYER;PER-ADMIN,Confirm a submitted quote request to the buyer.,submitted;pending;error,CAP-024,J162;J164,SRC-004;SRC-080,draft\nSCR-027,Orders / Order History page,Experience Builder page,STG-ORDERCAPTURE,PER-BUYER;PER-SERVICE,\"List previous orders with filtering, sorting and reorder actions.\",loading;empty;populated;error,CAP-028,J090;J095;J103;J097,SRC-004;SRC-076,draft\nSCR-028,Order Details page,Experience Builder page,STG-ORDERCAPTURE,PER-BUYER;PER-SERVICE,\"Show details for one previous order including delivery groups, amounts, status and products.\",loading;ready;denied;error,CAP-028,J090;J091;J095;J103;J097,SRC-004;SRC-076,draft\nSCR-030,Subscriptions page,Experience Builder page,STG-ORDERCAPTURE,PER-BUYER;PER-FINANCE,View and manage subscription products and terms from the store account area.,loading;empty;active;change-pending;error,CAP-030,J013;J090;J095,SRC-004;SRC-080,draft\nSCR-031,Profile menu (Account Switcher),site header profile menu,STG-ACCESS,PER-BUYER,Switch the effective account to an external managed account from the profile menu.,closed;open;switching;switched;error,CAP-013,J021,SRC-004;SRC-090,draft\n",
    "personas.csv": "id,name,role\nPER-BUYER,Buyer,\"Authorized purchaser at a hospital, clinic or distributor account; browses the storefront, builds a cart, checks out and manages orders, returns and payment within their authority.\"\nPER-ADMIN,Admin,\"Umbrella administrative persona with role variants: buyer-side administrator/approver (users, roles, addresses, approvals, purchase limits) and manufacturer-side commerce/merchandising/integration operations owner (catalog, pricing, promotions, store settings, operations).\"\nPER-FINANCE,Finance,\"Finance, accounts payable, tax and billing operations persona: invoices, credits, refunds, settlement, reconciliation and tax policy/configuration.\"\nPER-INVENTORY,Inventory,\"Receiving, inventory, consignment and warehouse/fulfillment operations persona: stock availability, fulfillment, shipments, receiving, returns inspection and discrepancy handling.\"\nPER-SERVICE,Service,\"Customer service, order support, returns/RMA and warranty/service coordination persona: handles post-order issues, cases, returns support and service entitlements.\"\n",
    "sources.csv": "id,title,url,versionOrState,lastChecked,supports,limits,category,useFor,topics,authorityTier,status\nSRC-001,Purchase Quantity Rules for a B2B Store,https://help.salesforce.com/s/articleView?id=commerce.comm_products_qr_intro.htm&language=en_US&type=5,Current,2026-12-26,\"Quantity rule minimum, maximum and increment; assignment to simple products or variations.\",Documentation only; target org setup and tests are not verified.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,catalog;quantity-rules;cart;validation,primary-official,active\nSRC-002,B2B Commerce Developer Guide,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-dev-guide.html,Current,2026-12-26,B2B Commerce development context and storefront extension boundaries.,Documentation only; not proof of org implementation.,Salesforce B2B Commerce,capability-catalog;solution-design;verification,storefront;development;extensibility,primary-official,active\nSRC-003,Standard B2B Checkout,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-how-standard-works.html,Current,2026-12-26,\"Standard cart and checkout flow, calculators, delivery, payment authorization and order placement.\",Documented API sequence; configured org behavior and payment methods remain unverified.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,checkout;cart;calculators;delivery;payment,primary-official,active\nSRC-004,LWR Store Components,https://help.salesforce.com/s/articleView?id=sf.comm_components.htm&language=en_US&type=5,Current,2026-12-26,\"Standard LWR storefront components including product, cart and quantity-related components.\",Documentation only; exact org component setup unverified.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,lwr-storefront;components;product;cart;quantity,primary-official,active\nSRC-005,Checkout Flow Setup,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-setup-checkout-flow.html,Current,2026-12-26,Checkout flow orchestration and calculator extension points.,Candidate setup guidance; store configuration and order remain unverified.,Salesforce B2B Commerce,capability-catalog;solution-design,checkout;flow-orchestration;calculators,primary-official,active\nSRC-006,Salesforce B2B Commerce Overview,https://help.salesforce.com/s/articleView?id=commerce.comm_intro.htm&language=en_US&type=5,Current,2026-10-23,\"B2B Commerce platform overview, store templates, Experience Builder, checkout/payment setup and store settings.\",\"Documentation only; edition, licensing and org configuration must be verified.\",Salesforce B2B Commerce,capability-catalog;industry-context,b2b-commerce;storefront;overview,primary-official,active\nSRC-007,Get Started with Salesforce Commerce,https://help.salesforce.com/s/articleView?id=commerce.comm_get_started.htm&language=en_US&type=5,Current,2026-10-23,\"Starting points for store setup, buyer experiences and commerce capabilities.\",Documentation only; not org-specific implementation evidence.,Salesforce B2B Commerce,capability-catalog;industry-context,b2b-commerce;store-setup,primary-official,active\nSRC-008,Commerce Resources,https://help.salesforce.com/s/articleView?id=commerce.comm_resources.htm&language=en_US&type=5,Current,2026-10-23,\"Index of Salesforce Commerce learning, setup and extension resources.\",Index/entry point; review linked pages for authoritative detail.,Salesforce B2B Commerce,capability-catalog,documentation-index,primary-official,active\nSRC-009,B2B Commerce Developer Guide Overview,https://developer.salesforce.com/docs/commerce/salesforce-commerce/overview,Current,2026-10-23,\"Developer overview of Commerce storefront templates, APIs and extension points.\",Documentation only; check current release and org setup.,Salesforce B2B Commerce,capability-catalog;solution-design,storefront;apis;extensibility,primary-official,active\nSRC-010,Salesforce B2B Commerce Data Model,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-dev-data-model.html,Current,2026-10-23,\"BuyerAccount, BuyerGroup, ProductCatalog, entitlements, price books and commerce relationships.\",Documentation only; object and license applicability requires target-org verification.,Salesforce B2B Commerce,capability-catalog;data-model;solution-design,buyer;entitlements;price-books;catalog,primary-official,active\nSRC-011,Salesforce Pricing Data Model,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-pricing.html,Current,2026-10-23,Contract and buyer-group price representation and price-book relationships.,Actual pricing ownership and effective contract rules remain unverified.,Salesforce B2B Commerce,capability-catalog;data-model;solution-design,pricing;price-books;buyer-groups,primary-official,active\nSRC-012,Salesforce Product and Category APIs,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-product-category-apis.html,Current,2026-10-23,\"Buyer-entitled product retrieval, catalog management, categories and search.\",\"Version, entitlement and storefront implementation must be verified.\",Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,catalog;products;categories;search,primary-official,active\nSRC-013,Salesforce Cart and Checkout APIs,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-cart-checkout.html,Current,2026-10-23,\"Cart, checkout initiation, payment and place-order workflow; asynchronous and concurrency states.\",Feature availability and custom orchestration depend on org and release.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,cart;checkout;payment;order-placement;async,primary-official,active\nSRC-014,B2B and D2C Commerce Cart Data Model,https://developer.salesforce.com/docs/platform/data-models/guide/b2b-commerce-d2c-commerce-cart.html,Current,2026-10-23,\"Cart, cart items, delivery groups and checkout session data model.\",Documentation only; configured store behavior and object use must be verified.,Salesforce B2B Commerce,data-model;solution-design,cart;cart-items;checkout-session;delivery-groups,primary-official,active\nSRC-015,B2B and D2C Commerce Inventory Data Model,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-inventory.html,Current,2026-11-01,Inventory availability and product stock modeling context.,\"Does not prove live stock, allocation or fulfillment behavior.\",Salesforce B2B Commerce,capability-catalog;data-model,inventory;availability;catalog,primary-official,active\nSRC-016,Salesforce B2B Commerce Headless API Resources,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-storefront-apis-parent.html,Current,2026-10-23,\"Buyer-specific catalog, cart, checkout and headless API integration options.\",Documentation only; API version and supported operations must be verified in the org.,Salesforce B2B Commerce,capability-catalog;solution-design,headless;apis;catalog;cart;checkout,primary-official,active\nSRC-017,Commerce Search Settings API,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-search-settings-apis.html,Current,2026-11-01,\"Search configuration, facets, sorting and search settings APIs.\",\"Indexing, storefront component behavior and org licensing require verification.\",Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,search;facets;sorting,primary-official,active\nSRC-018,Commerce Wishlist APIs,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-wishlists-apis.html,Current,2026-11-01,Wishlist creation and management APIs for buyers.,Guest versus authenticated wishlist behavior and org enablement are unverified.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,wishlist;buyer,primary-official,active\nSRC-019,Commerce Payment Component Options,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-payment-component-options.html,Current,2026-11-01,Standard and custom payment component options for checkout.,Configured payment methods and gateway scope require verification.,Salesforce B2B Commerce,capability-catalog;solution-design,checkout;payments;components,primary-official,active\nSRC-020,Checkout Implementation Overview,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-implement-overview.html,Current,2026-11-01,Checkout implementation concepts and extension points.,Documentation only; not proof of configured checkout flow.,Salesforce B2B Commerce,capability-catalog;solution-design,checkout;implementation,primary-official,active\nSRC-021,Checkout Calculators,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-calculators.html,Current,2026-10-23,\"Checkout calculator behavior and extension points for price, tax, shipping and totals.\",Calculator sequence and store customization must be verified.,Salesforce B2B Commerce,capability-catalog;solution-design;verification,checkout;calculators;pricing;tax;shipping,primary-official,active\nSRC-022,Checkout Processing Status,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-poll-status.html,Current,2026-10-23,Polling and asynchronous checkout calculator or submission status.,Documented behavior does not prove configured async handling.,Salesforce B2B Commerce,capability-catalog;solution-design;acceptance-criteria,checkout;async-status;polling,primary-official,active\nSRC-023,Payment Processing,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-process-payment.html,Current,2026-10-23,Checkout payment processing and pending payment outcomes.,Payment provider behavior and org configuration remain unverified.,Salesforce B2B Commerce,capability-catalog;solution-design,checkout;payments;authorization,primary-official,active\nSRC-024,Place Order API,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-place-order.html,Current,2026-10-23,Place-order API behavior and checkout completion context.,Documented API behavior only; live order creation not verified.,Salesforce B2B Commerce,capability-catalog;solution-design;verification,checkout;order-placement;api,primary-official,active\nSRC-025,Guest Checkout for Headless Stores,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-set-up-guest-checkout-headless.html,Current,2026-10-23,Documented guest checkout path for headless storefronts.,Guest checkout is a business and configuration decision; verify enablement.,Salesforce B2B Commerce,capability-catalog;story-authoring,checkout;guest;headless,primary-official,active\nSRC-026,B2B Commerce Entitlement Policies,https://help.salesforce.com/s/articleView?id=commerce.comm_entitlement_policies_intro.htm&language=en_US&type=5,Current,2026-10-23,Buyer-group-to-product and price entitlement policies and qualified product visibility.,Actual entitlement policy and effective account context must be verified.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,entitlements;buyer-groups;catalog;pricing,primary-official,active\nSRC-027,\"Buyer Groups, Entitlement Policies and Price Books\",https://help.salesforce.com/s/articleView?id=commerce.comm_buyergroup_entitlements_pricebooks.htm&language=en_US&type=5,Current,2026-10-23,\"Buyer groups, entitlement policies and price books that tailor product visibility and pricing.\",Do not assume buyer-group rules alone determine the effective price or catalog.,Salesforce B2B Commerce,capability-catalog;data-model;solution-design,buyer-groups;entitlements;price-books;pricing,primary-official,active\nSRC-028,Market Setup Considerations,https://help.salesforce.com/s/articleView?id=commerce.comm_market_considerations.htm&language=en_US&type=5,Current,2026-10-23,\"How market setup can change applicable catalogs, pricing and buyer experience.\",Market configuration is org-specific and must be verified.,Salesforce B2B Commerce,capability-catalog;solution-design,markets;catalog;pricing;localization,primary-official,active\nSRC-029,Guided Promotion Creation,https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_template.htm&language=en_US&type=5,Current,2026-10-23,\"Promotion creation workflow, eligibility and target setup.\",Promotion use and impact require store configuration and testing.,Salesforce B2B Commerce,capability-catalog;story-authoring;solution-design,promotions;discounts;eligibility,primary-official,active\nSRC-030,B2B Commerce Self-Registration,https://help.salesforce.com/s/articleView?id=sf.comm_self_registration.htm&language=en_US&type=5,Current,2026-11-01,Self-registration capability and configuration concepts for buyer users.,Registration route and identity policies must be verified for the target store.,Salesforce B2B Commerce,capability-catalog;story-authoring;solution-design,registration;buyer-access;identity,primary-official,active\nSRC-031,Guest Browsing Configuration,https://help.salesforce.com/s/articleView?id=comm_config_guest_browsing.htm&language=en_US&type=5,Current,2026-11-01,Guest browsing configuration and public storefront access.,Excluded duplicate of SRC-084; guest visibility is a business and configuration choice and is not automatically enabled.,Salesforce B2B Commerce,capability-catalog;story-authoring,guest-access;storefront;configuration,primary-official,excluded\nSRC-032,\"Permission Sets for Buyers, Buyer Managers, and Account Switchers for B2B Stores\",https://help.salesforce.com/s/articleView?id=sf.commerce_buyer_and_buyer_mgr_perm_sets.htm&language=en_US&type=5,Current,2026-12-28,\"Standard buyer, buyer manager and account switcher permission sets; Buyer Manager includes management of carts and orders of all buyers linked as effective accounts to the buyer manager's account; Account Switcher supports switching between accounts.\",Effective permissions and license compatibility require org audit.,Salesforce B2B Commerce,capability-catalog;solution-design;verification,permissions;buyer;buyer-manager;account-switcher;security,primary-official,active\nSRC-033,Product Workspace in B2B Commerce,https://help.salesforce.com/s/articleView?id=b2b_comm_lex_product_workspace.htm&language=en_US&type=5,Current,2026-11-01,Product workspace setup and product-management context.,Actual merchandising configuration and release behavior require verification.,Salesforce B2B Commerce,capability-catalog;story-authoring,product-management;merchandising,primary-official,active\nSRC-034,Salesforce Order Management Developer Guide,https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-developer-guide-intro.html,Current,2026-10-23,\"Order summary, fulfillment, changes, payment, return and service integration concepts.\",Order Management installation and licensing are not verified; external systems may be authoritative.,Salesforce Order Management,capability-catalog;data-model;solution-design,order-management;fulfillment;returns;payments,primary-official,active\nSRC-035,Salesforce Order Management Flows Catalog,https://help.salesforce.com/s/articleView?id=sf.om_flows.htm&language=en_US&type=5,Current,2026-10-23,\"Order Management flow templates, license groupings and documented roles.\",\"Template availability does not prove installation, activation or buyer access.\",Salesforce Order Management,capability-catalog;solution-design,order-management;flows;returns;cancellations;exchanges,primary-official,active\nSRC-036,Salesforce Order Management Objects,https://help.salesforce.com/s/articleView?id=sf.om_objects_used_by_order_management.htm&language=en_US&type=5,Current,2026-10-23,Objects used by Order Management and lifecycle context.,Documentation only; not a verified relationship schema for the target org.,Salesforce Order Management,capability-catalog;data-model,order-management;objects;order-summary;fulfillment,primary-official,active\nSRC-037,Cancel Item Flow,https://help.salesforce.com/s/articleView?id=sf.om_cancel_order_items.htm&language=en_US&type=5,Current,2026-10-23,Cancel order item flow and eligibility context.,\"Confirm policy, fees, refunds and permissions in the target org.\",Salesforce Order Management,capability-catalog;solution-design;story-authoring,order-management;cancellation;refunds,primary-official,active\nSRC-038,Salesforce Order Management Invoices and Credit Memos,https://trailhead.salesforce.com/content/learn/modules/om-salesforce-order-management/om-streamline-order-fulfillment-payment,Current,2026-10-23,\"Order payment summaries, invoices, credit memos and finance reconciliation context.\",Training overview only; financial truth and reconciliation require org evidence.,Salesforce Order Management,capability-catalog;story-authoring;industry-context,order-management;invoices;credit-memos;finance,primary-official,active\nSRC-039,Salesforce Partner Onboarding,https://trailhead.salesforce.com/content/learn/modules/partner-relationship-management/automate-onboarding,Current,2026-10-23,\"Partner intake, questionnaires, internal reviews, training and provisioning patterns.\",Sales PRM capabilities are conditional and not proof of installed workflows.,Salesforce B2B Commerce,capability-catalog;story-authoring;industry-context,partner-onboarding;registration;approval,primary-official,active\nSRC-040,B2B Commerce Storefront Experience: Product Details,https://trailhead.salesforce.com/content/learn/modules/salesforce-b2b-commerce-storefront-experience/add-product-details,Unavailable; returned HTTP 404 on 2026-12-27,2026-10-23,Storefront product detail configuration concepts and buyer presentation.,Dead Trailhead URL confirmed by HTTP 404 and real-browser check; excluded from active source register.,Salesforce B2B Commerce,capability-catalog;story-authoring,storefront;product-details;pdp,primary-official,excluded\nSRC-041,Salesforce B2B Buying Experience and Commerce Features,https://trailhead.salesforce.com/content/learn/modules/b2b2c-commerce-basics/b2b2c-store,Current,2026-10-23,\"Buyer, catalog, cart, quote, saved cart, order template and shipment UX patterns.\",Features are release-dependent; verify current org capability.,Salesforce B2B Commerce,capability-catalog;industry-context;story-authoring,buyer-journey;catalog;cart;quotes;saved-carts,primary-official,active\nSRC-042,Salesforce Agentforce Custom Action Developer Guide,https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-actions.html,Current,2026-10-23,\"Agentforce custom action extensibility through Apex REST, invocable and named-query actions.\",Action availability and security boundaries require org verification.,Salesforce Agentforce,capability-catalog;solution-design,agentforce;custom-actions;integration,primary-official,active\nSRC-043,Agentforce Standard Action Reference,https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&language=en_US&type=5,Current,2026-10-23,Standard Agentforce action catalog and documented behavior.,Presence in documentation does not prove enablement in the target org.,Salesforce Agentforce,capability-catalog;solution-design,agentforce;actions;assist,primary-official,active\nSRC-044,Agent Guided Shopping Implementation,https://help.salesforce.com/s/articleView?id=commerce.comm_agent_guided_shopping_implement.htm&language=en_US&type=5,Current,2026-10-23,Guided shopping implementation concepts for commerce storefronts.,Agent capabilities and licensing require target-org verification.,Salesforce Agentforce,capability-catalog;solution-design,agentforce;guided-shopping;storefront,primary-official,active\nSRC-045,Salesforce Data 360 Development Overview,https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-dev-overview.html,Current,2026-10-23,\"Data ingestion, source-to-object mapping, calculated insights and governed analytics.\",Data Cloud/Data 360 availability and KPI evidence remain unverified.,Salesforce Data 360,solution-design;industry-context,data360;analytics;kpi;data-ingestion,primary-official,active\nSRC-046,Headless 360 MCP Server,https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html,Current,2026-11-01,Salesforce Headless 360 MCP server documentation and capabilities.,Documentation only; org authorization and tool discovery must be verified.,Salesforce Agentforce,capability-catalog;solution-design;verification,mcp;headless-360;org-access,primary-official,active\nSRC-047,Salesforce B2B Commerce Partner Pocket Guide,https://cloud.mail.salesforce.com/b2bcommercepocketguide,Current,2026-10-23,\"Partner enablement directory for B2B cart, contract pricing, assisted selling and guided shopping.\",Partner-linked assets may require authentication; not proof of org enablement.,Salesforce B2B Commerce,capability-catalog;industry-context,b2b-commerce;partner-enablement;reference,primary-official,active\nSRC-048,PurchaseQuantityRule Standard Object Reference,https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-purchasequantityrule.html,Current,2026-10-23,PurchaseQuantityRule object fields and B2B Commerce license context.,Object reference only; not proof the object is configured or used.,Salesforce B2B Commerce,capability-catalog;data-model,quantity-rules;objects;catalog,primary-official,active\nSRC-049,Trailhead Apps — Commerce B2B Headless,https://github.com/trailheadapps/commerce-b2b-headless,Current,2026-10-23,Reference sample for a headless B2B Commerce storefront implementation.,Sample code only; not a target-org implementation or approved architecture.,Salesforce GitHub,solution-design;story-authoring,headless;storefront;sample,official-github,active\nSRC-050,Salesforce SF Skills — Commerce React Storefront,https://github.com/forcedotcom/sf-skills/tree/main/skills/commerce-react-storefront-create,Current,2026-10-23,Reference implementation skill for authenticated React Commerce storefront and buyer groups.,Requires a licensed configured org; not evidence of client process or acceptance.,Salesforce GitHub,solution-design;story-authoring,storefront;agent-skills;reference,official-github,active\nSRC-051,Salesforce Agents Repository,https://github.com/forcedotcom/agents,Current,2026-10-23,Official Salesforce agents examples and reference assets.,Samples are not deployed solutions or product commitments.,Salesforce GitHub,solution-design;capability-catalog,agentforce;agents;reference,official-github,active\nSRC-052,Cucumber Gherkin Repository,https://github.com/cucumber/gherkin,Current,2026-10-23,\"Gherkin grammar, parser references and testable scenario language.\",Tooling reference only; not proof of test automation.,Industry standard,acceptance-criteria;verification,gherkin;testing;scenarios,standards,active\nSRC-053,bpmn-js Repository,https://github.com/bpmn-io/bpmn-js,Current,2026-10-23,BPMN 2.0 rendering and modeling toolkit.,Tooling reference only; process content still requires domain approval.,Industry standard,process-modeling;solution-design,bpmn;process-modeling;diagrams,standards,active\nSRC-054,OWASP Application Security Verification Standard,https://github.com/OWASP/ASVS,Current,2026-10-23,Application security verification requirements and control categories.,Security reference only; not implementation certification.,Industry standard,industry-context;verification,security;access-control;verification,standards,active\nSRC-055,Cucumber Gherkin Reference,https://cucumber.io/docs/gherkin/reference/,Current,2026-10-23,Given/When/Then examples and observable outcomes for testable user stories.,Specification technique; no deployed automation or verification claimed.,Industry standard,acceptance-criteria;story-authoring;verification,gherkin;given-when-then;testing,standards,active\nSRC-056,OWASP Authorization Cheat Sheet,https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html,Current,2026-10-23,\"Least privilege, denial by default, verify access every request and security test cases.\",General guidance; access checks require runtime testing.,Industry standard,industry-context;verification,security;authorization;least-privilege,standards,active\nSRC-057,OWASP Access Control Guidance,https://devguide.owasp.org/en/04-design/02-web-app-checklist/07-access-controls/,Current,2026-10-23,\"Deny-by-default, least privilege, server-side authorization and logging.\",Control implementation and business approval remain unverified.,Industry standard,industry-context;verification,security;access-control;logging,standards,active\nSRC-058,FDA Unique Device Identification (UDI) Basics,https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/udi-basics,Current,2026-10-23,\"UDI concepts for applicable product, fulfillment and traceability checks.\",\"Not every product, transaction or geography has identical requirements.\",Regulatory,industry-context;requirements,regulatory;udi;traceability,regulatory,active\nSRC-059,FDA Medical Device Reporting and Complaint Handling,https://www.fda.gov/medical-devices/postmarket-requirements-devices/mandatory-reporting-requirements-manufacturers-importers-and-device-user-facilities,Current,2026-10-23,\"Complaint identification, evaluation and product-safety escalation boundaries.\",Applicability requires specialist assessment; not all distributors have identical duties.,Regulatory,industry-context;requirements,regulatory;complaints;postmarket,regulatory,active\nSRC-060,IIBA Business Analysis Core Concept Model,https://www.iiba.org/knowledgehub/business-analysis-core-concept-model/,Current,2026-10-23,\"Structure business analysis around stakeholder needs, context, change, solution and measurable value.\",Generic practice guidance; not approved scope.,BA/process practice,requirements;industry-context,business-analysis;stakeholders;value,standards,active\nSRC-061,Scrum.org Product Owner Accountabilities,https://www.scrum.org/resources/what-product-owner,Current,2026-10-23,\"Value-based prioritization, transparent Product Backlog and communicated Product Goal.\",Not proof that a Scrum PO role exists in a target organization.,BA/process practice,requirements;industry-context,product-owner;backlog;prioritization,standards,active\nSRC-062,APQC Order-to-Cash Process,https://www.apqc.org/What-Is-Order-to-Cash,Current,2026-10-23,\"Connects orders, credit, fulfillment, invoices, disputes, payments and value metrics.\",Generic process model; not evidence of a target organization systems or policies.,BA/process practice,industry-context;requirements,order-to-cash;process-benchmark,standards,active\nSRC-063,ASCM SCOR Digital Standard,https://www.ascm.org/corporate-solutions/standards-tools/scor-ds/,Current,2026-10-23,\"Plan, Order, Source, Fulfill and Return process boundaries and improvement language.\",Generic supply-chain reference; not product-specific logistics evidence.,BA/process practice,industry-context;requirements,supply-chain;process-modeling,standards,active\nSRC-064,OMG BPMN 2.0.2 Specification,https://www.omg.org/spec/BPMN/2.0.2/,Current,2026-10-23,\"Process modeling concepts: activities, decisions, handoffs and exceptions.\",Does not prescribe any organization processes.,BA/process practice,process-modeling;solution-design,bpmn;process-modeling,standards,active\nSRC-065,Baymard B2B Ecommerce UX Research,https://baymard.com/industries/b2b-ecommerce-ux,Current,2026-10-23,\"B2B product discovery, evaluation, ordering and account UX topics.\",Independent best practices; not customer interviews or approved requirements.,Independent research,industry-context;story-authoring;requirements,b2b-ux;product-discovery;ordering,independent-research,active\nSRC-066,B2B Commerce on Lightning Quickstart (Salesforce official GitHub),https://github.com/forcedotcom/b2b-commerce-on-lightning-quickstart,Archived sample; last push 2026-09-18,2026-12-27,\"Official reference implementations for B2B checkout flows, pricing/tax/delivery/inventory samples, cart-to-order draft, order-summary notifications, buyer/guest user profiles, sharing setup and checkout diagnostics.\",\"Archived sample repository; not production-ready, current-release verified or target-org implementation evidence. Sharing and user-permission setup changes require review.\",Salesforce GitHub,solution-design;story-authoring;acceptance-criteria,checkout;flows;integrations;notifications;buyer-access,official-github,active\nSRC-067,Salesforce Skills and Plugins Library (sf-skills),https://github.com/forcedotcom/sf-skills,Current,2026-12-27,\"Official and community agent skills, plugins and sample apps for Salesforce development (Agentforce, Flow, Apex, SOQL, LWC, UI bundles).\",Community-contributed skills are mixed with official ones; verify individual skill provenance and applicability before use.,Salesforce GitHub,solution-design;capability-catalog,agent-skills;salesforce-development;agentforce,official-github,active\nSRC-068,Commerce on Lightning Components,https://github.com/forcedotcom/commerce-on-lightning-components,Current,2026-12-27,Reference source code for Commerce on Lightning out-of-the-box storefront LWC components in an SFDX project.,\"Reference/educational sample; org licenses, release compatibility and deployment changes require review.\",Salesforce GitHub,solution-design;story-authoring,lwr-components;storefront;customization,official-github,active\nSRC-069,Commerce on Lightning CLI Setup Plugin,https://github.com/forcedotcom/commerce-on-lightning,Current,2026-12-27,Salesforce CLI plugin that automates B2B or B2C store and sample-data setup for test environments.,Automation/setup aid only; requires Salesforce CLI and org authorization; not proof of client configuration.,Salesforce GitHub,solution-design;verification,store-setup;cli;test-environment,official-github,active\nSRC-070,B2B Commerce Open Source Components,https://github.com/forcedotcom/b2b-commerce-open-source-components,Current,2026-12-27,\"Source code for selected B2B Commerce storefront components (cart, coupon, quick order, labels and related elements) for extension/customization.\",Selected components only; verify current component support and org prerequisites before deployment.,Salesforce GitHub,solution-design;story-authoring,cart;quick-order;coupons;storefront-components,official-github,active\nSRC-071,Commerce Extensibility Framework Samples,https://github.com/forcedotcom/commerce-extensibility,Current,2026-12-27,\"Reference Apex samples for pricing, promotion, shipping, tax, checkout order creation, split shipment and buyer group extensibility services.\",Demonstration code using mock/Heroku services; not production-ready and not proof of configured integrations.,Salesforce GitHub,solution-design;capability-catalog,pricing;promotions;tax;shipping;order-create,official-github,active\nSRC-072,Payments on Lightning Components,https://github.com/forcedotcom/payments-on-lightning-components,Current,2026-12-27,Reference LWC recipes for building custom payments components in Lightning and Commerce contexts.,\"Reference components only; release prerequisites, payment-provider support and security must be verified.\",Salesforce GitHub,solution-design,payments;lwc;components,official-github,active\nSRC-073,Salesforce Hosted MCP Servers Repository,https://github.com/forcedotcom/mcp-hosted,Current,2026-12-27,\"Salesforce hosted MCP servers documentation hub, configuration links and advanced architecture patterns for AI connections.\",\"Reference/documentation hub; hosted server availability, authentication and org enablement must be verified.\",Salesforce GitHub,solution-design;verification,mcp;hosted-mcp;agent-integration,official-github,active\nSRC-074,Commerce Object Model Guide (DataModel),https://aispanda.github.io/B2B-Commerce/DataModel/,Captured guide; snapshot 2026-11-13,2026-12-27,\"Interactive journey-to-object guide for 186 captured Salesforce Commerce objects, meanings, examples, stage placements and relationships.\",Project reference derived from a captured journey-inventory snapshot; experimental and not proof of current org state or complete Salesforce schema.,Project reference,data-model;solution-design,object-model;journey-objects;data-model;relationships;objects,project-reference,active\nSRC-075,Add a B2B Store to an Existing Experience Cloud Site,https://help.salesforce.com/s/articleView?id=commerce.comm_create_store_on_site.htm&language=en_US&type=5,Current,2026-12-27,Lists standard Commerce pages and object pages used to add a B2B store to an existing Experience Cloud site.,\"Setup guidance only; page availability depends on template, licenses and Experience Builder configuration.\",Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,storefront;pages;screens;store-setup,primary-official,active\nSRC-076,Use Experience Builder to Design a Commerce Store,https://help.salesforce.com/s/articleView?id=commerce.comm_experience_builder.htm&language=en_US&type=5,Current,2026-12-27,\"Maps Experience Builder page design topics for B2B stores including My Account, Cart, Search, Product list, Checkout, Address and Order pages.\",Design guidance only; actual page layout and routes depend on the store template and configuration.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,experience-builder;pages;screens;storefront,primary-official,active\nSRC-077,Advanced Cart Management,https://help.salesforce.com/s/articleView?id=commerce.comm_customize_multicart.htm&language=en_US&type=5,Current,2026-12-27,\"Documents advanced cart management with multiple saved carts, cart list and detail components, sharing and import/export.\",Feature requires enablement; some cart configurations and locales are unsupported.,Salesforce B2B Commerce,solution-design;capability-catalog;story-authoring,cart;saved-carts;cart-list;cart-detail;sharing,primary-official,active\nSRC-078,Design the Cart Page in a B2B Commerce Store,https://help.salesforce.com/s/articleView?id=commerce.comm_cart_customize.htm&language=en_US&type=5,Current,2026-12-27,\"Describes the B2B Cart page and Experience Builder customization of lines, totals, coupons and checkout actions.\",Design guidance only; component behavior depends on store configuration.,Salesforce B2B Commerce,story-authoring;solution-design;capability-catalog,cart;storefront;components,primary-official,active\nSRC-079,Website Design for the Checkout Page in a B2B Commerce Store,https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_customize.htm&language=en_US&type=5,Current,2026-12-27,\"Describes the B2B Checkout page and Experience Builder customization for shipping, payment and order review.\",\"Design guidance only; payment, shipping and tax services require store configuration.\",Salesforce B2B Commerce,story-authoring;solution-design;capability-catalog,checkout;storefront;components,primary-official,active\nSRC-080,Set Up Quotes in B2B Stores,https://help.salesforce.com/s/articleView?id=commerce.comm_setup_request_for_quote.htm&language=en_US&type=5,Current,2026-12-27,\"Documents Request for Quote setup and the Cart, Quote List, Quote Confirmation, Quote Details, Quote Summary Details, Product and Subscriptions pages.\",Setup guidance only; quote availability depends on Salesforce Quotes and Revenue Cloud configuration.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,quotes;storefront;pages;subscriptions,primary-official,active\nSRC-081,Order Templates in a B2B Store,https://help.salesforce.com/s/articleView?id=commerce.comm_b2b_ordertemplates.htm&language=en_US&type=5,Current,2026-12-27,Documents order templates saved from products or carts and the Order Template list and Order Template Detail pages.,Feature behavior depends on Winter 27 or later store setup and page configuration.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,order-templates;storefront;pages;repeat-orders,primary-official,active\nSRC-082,Customize the Split Shipping Page in a B2B Commerce Store,https://help.salesforce.com/s/articleView?id=commerce.customize_split_shipping_for_commerce_stores.htm&language=en_US&type=5,Current,2026-12-27,Documents the Split Shipment page and its Split Shipment Layout components for multi-address checkout.,Requires split shipping enablement and is not supported for digital or subscription products.,Salesforce B2B Commerce,solution-design;story-authoring;capability-catalog,split-shipping;checkout;storefront,primary-official,active\nSRC-083,Page Properties and Types in Experience Builder,https://help.salesforce.com/s/articleView?language=en_US&id=experience.community_builder_page_prop.htm&type=5,Current,2026-12-27,\"Describes Experience Builder standard, object, content and login page types and page properties.\",Generic Experience Builder reference; B2B Commerce pages also depend on the store template.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,experience-builder;pages;login;storefront,primary-official,active\nSRC-084,Manage Guest Access to a B2B Store,https://help.salesforce.com/s/articleView?id=commerce.comm_config_guest_browsing.htm&language=en_US&type=5,Current,2026-12-27,\"Documents guest browsing, cart and checkout access, and guest order lookup context for B2B stores.\",Guest access is configuration-dependent; entitlements and field security must be verified.,Salesforce B2B Commerce,capability-catalog;story-authoring;solution-design,guest-access;storefront;order-lookup,primary-official,active\nSRC-085,Manage Access to a B2B Store,https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_access.htm&language=en_US&type=5,Current,2026-12-27,\"Overview of buyer account creation, buyer group assignment, store access and external account access for B2B stores.\",\"Overview page only; detailed setup, licenses and permissions vary by store and org.\",Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,buyer-access;buyer-accounts;buyer-groups,primary-official,active\nSRC-086,Configure a Business Account as a Buyer for a B2B Store,https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_accounts.htm&language=en_US&type=5,Current,2026-12-27,Create a buyer account by enabling a business account and enabling contacts as customer users.,\"Setup guidance only; user licenses, profiles and permission sets must be verified in the target org.\",Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,buyer-accounts;buyer-access;user-provisioning,primary-official,active\nSRC-087,Add Accounts to a Buyer Group for a B2B Store,https://help.salesforce.com/s/articleView?id=commerce.comm_add_buyer_accounts_to_buyer_group.htm&language=en_US&type=5,Current,2026-12-27,Create account-based buyer groups and assign accounts as buyer group members.,Unassigning an account added by another user requires Modify All Data on Buyer Group permission.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,buyer-groups;buyer-access;entitlements,primary-official,active\nSRC-088,Associate a Buyer Group with a B2B Store,https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_groups.htm&language=en_US&type=5,Current,2026-12-27,Associate a buyer group with a store to apply its price books and entitlement policies.,Store setup guidance only; a default buyer group is assigned when a store is created.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,buyer-groups;store-access;entitlements,primary-official,active\nSRC-089,Add Billing and Shipping Addresses for Buyer Accounts for a B2B Store,https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_account_addresses.htm&language=en_US&type=5,Current,2026-12-27,Create default billing and shipping Contact Point Address records for buyer accounts.,\"Supports up to 2,000 contact point address records; LWR stores accept ISO codes only for country and state or province.\",Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,buyer-accounts;addresses;buyer-access,primary-official,active\nSRC-090,Grant Buyers Access to External Accounts for a B2B Store,https://help.salesforce.com/s/articleView?id=commerce.comm_buy_on_behalf.htm&language=en_US&type=5,Current,2026-12-27,Assign Buyer Manager access so a buyer can switch to external accounts and buy or manage users according to privileges.,\"Requires Buyer Manager permission set with system permissions, Customer Community Plus or higher license, and limits of 200 external managed accounts per user; Account Switcher supports business accounts only.\",Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,buyer-manager;external-accounts;account-switching;buyer-access,primary-official,active\nSRC-091,Request for Quote,https://help.salesforce.com/s/articleView?id=commerce.comm_request_for_quote.htm&language=en_US&type=5,Current,2026-12-27,\"Documents Request for Quote flow from cart submission through seller review, buyer acceptance or renegotiation and quote purchase.\",Feature overview only; quote setup depends on Salesforce Quotes and Revenue Cloud configuration and permissions.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,quotes;request-for-quote;storefront,primary-official,active\nSRC-092,Manage Quotes in a B2B Store,https://help.salesforce.com/s/articleView?id=commerce.comm_manage_quotes.htm&language=en_US&type=5,Current,2026-12-27,Explains how sellers view and manage buyer quotes from the Quotes app.,Seller workflow overview only; quote permissions and lifecycle statuses must be verified.,Salesforce B2B Commerce,capability-catalog;solution-design,quotes;quote-management;seller,primary-official,active\nSRC-093,Set Up Tiered Pricing for a B2B Commerce Store,https://help.salesforce.com/s/articleView?id=commerce.comm_pas.htm&language=en_US&type=5,Current,2026-12-27,Documents tiered price adjustment schedules and quantity or configuration based discount tiers for B2B stores.,Setup guidance only; pricing recipe and effective price behavior require store configuration verification.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,pricing;tiered-pricing;price-adjustment,primary-official,active\nSRC-094,Contract-Based Pricing for B2B Stores,https://help.salesforce.com/s/articleView?id=commerce.comm_contract_based_pricing.htm&language=en_US&type=5,Current,2026-12-27,Introduces contract-based pricing concepts and setup for B2B stores.,Overview only; contract terms and effective pricing must be verified in the target org.,Salesforce B2B Commerce,capability-catalog;solution-design,pricing;contract-pricing;price-books,primary-official,active\nSRC-095,Set Up Salesforce Native Shipping for B2B Checkout,https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_native_shipping.htm&language=en_US&type=5,Current,2026-12-27,\"Documents native shipping setup for B2B checkout including shipping profiles, zones and rates.\",\"Setup guidance only; shipping rates, carrier behavior and checkout availability require org verification.\",Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,fulfillment;shipping;checkout,primary-official,active\nSRC-096,Add a Tax Calculation Service for Custom Checkout,https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_tax.htm&language=en_US&type=5,Current,2026-12-27,Documents configuration of a tax calculation service for custom B2B checkout.,\"Setup guidance only; tax engine behavior, jurisdiction rules and external service setup require verification.\",Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,tax;checkout;calculators,primary-official,active\nSRC-097,Manage Shipping Zones and Rates for a B2B Store,https://help.salesforce.com/s/articleView?id=commerce.comm_manage_shipping.htm&language=en_US&type=5,Current,2026-12-27,\"Documents shipping zones, rates and carrier configuration for B2B stores.\",Setup guidance only; live rate behavior and carrier integration require org verification.,Salesforce B2B Commerce,capability-catalog;solution-design,fulfillment;shipping;rates,primary-official,active\nSRC-098,Manage Pending and Failed Orders in B2B Commerce,https://help.salesforce.com/s/articleView?id=commerce.comm_managependingandfailedorders.htm&language=en_US&type=5,Current,2026-12-27,Explains how to monitor and manage pending and failed B2B orders.,Operational guidance only; actual retry and alerting behavior must be verified in the org.,Salesforce B2B Commerce,capability-catalog;solution-design,operations;order-failures;monitoring,primary-official,active\nSRC-099,Resolving Asynchronous Order Failures in B2B Stores,https://help.salesforce.com/s/articleView?id=commerce.comm_async_processing_overview.htm&language=en_US&type=5,Current,2026-12-27,Overviews asynchronous order processing failures and resolution paths for B2B stores.,Troubleshooting overview only; failure causes and retry configuration require org verification.,Salesforce B2B Commerce,capability-catalog;solution-design,operations;async;order-failures,primary-official,active\nSRC-100,Subscription Management in B2B Stores,https://help.salesforce.com/s/articleView?id=commerce.comm_arcsubscriptions.htm&language=en_US&type=5,Current,2026-12-27,Documents subscription lifecycle and management concepts for B2B stores.,Overview only; subscription availability depends on Salesforce Pricing and Revenue Cloud configuration.,Salesforce B2B Commerce,capability-catalog;solution-design,subscriptions;order-management;recurring-orders,primary-official,active\nSRC-101,Set Up Salesforce Payments for B2B Checkout,https://help.salesforce.com/s/articleView?id=commerce.payments_add_merch_acct.htm&language=en_US&type=5,Current,2026-12-27,Documents Salesforce Payments merchant account setup for B2B checkout.,\"Setup guidance only; payment methods, permissions and gateway availability require org verification.\",Salesforce B2B Commerce,capability-catalog;solution-design,payments;checkout;salesforce-payments,primary-official,active\nSRC-102,Add a Third-Party Payments Service for B2B Checkout,https://help.salesforce.com/s/articleView?id=commerce.comm_payment_service_thirdparty.htm&language=en_US&type=5,Current,2026-12-27,Documents configuration of third-party payment services for B2B checkout.,\"Setup guidance only; provider capabilities, credentials and payment flows require verification.\",Salesforce B2B Commerce,capability-catalog;solution-design,payments;checkout;third-party,primary-official,active\nSRC-103,Product Bundles and Sets for B2B Stores,https://help.salesforce.com/s/articleView?id=commerce.comm_product_sets_intro.htm&language=en_US&type=5,Current,2026-12-27,Introduces product bundles and product sets and their storefront presentation for B2B stores.,Overview only; bundle and set setup requires product configuration and target-org verification.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,catalog;product-bundles;product-sets,primary-official,active\nSRC-104,Configurable Products and Bundles for B2B Stores,https://help.salesforce.com/s/articleView?id=commerce.comm_product_configurator.htm&language=en_US&type=5,Current,2026-12-27,Introduces configurable products and bundles for B2B stores.,Overview only; configurator setup and runtime behavior require target-org verification.,Salesforce B2B Commerce,capability-catalog;solution-design;story-authoring,catalog;configurable-products;product-bundles,primary-official,active\nSRC-105,Asset Object Reference,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm,Captured in DataModel workbook; snapshot 2026-11-13,2026-12-27,Official Salesforce Object Reference entry for the Asset object used for purchased items tracked in service.,\"Object reference only; not proof of configured service, warranty or org enablement.\",Salesforce B2B Commerce,capability-catalog;data-model;solution-design,service;warranty;asset;objects,primary-official,active\nSRC-106,Asset Warranty Object Reference,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetwarranty.htm,Captured in DataModel workbook; snapshot 2026-11-13,2026-12-27,Official Salesforce Object Reference entry for AssetWarranty records linking assets to warranty terms.,Object reference only; not proof of configured warranty coverage or org enablement.,Salesforce B2B Commerce,capability-catalog;data-model;solution-design,service;warranty;asset-warranty;objects,primary-official,active\nSRC-107,Case Object Reference,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm,Captured in DataModel workbook; snapshot 2026-11-13,2026-12-27,Official Salesforce Object Reference entry for Case records used for customer issues and requests.,\"Object reference only; not proof of case process, sharing or org enablement.\",Salesforce B2B Commerce,capability-catalog;data-model;solution-design,service;case;post-order;objects,primary-official,active\nSRC-108,Entitlement Object Reference,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitlement.htm,Captured in DataModel workbook; snapshot 2026-11-13,2026-12-27,Official Salesforce Object Reference entry for service Entitlement records.,\"Object reference only; not proof of entitlement rules, service setup or org enablement.\",Salesforce B2B Commerce,capability-catalog;data-model;solution-design,service;entitlement;support;objects,primary-official,active\nSRC-109,Associated Objects List (Entitlement History and related objects),https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html,Captured in DataModel workbook; snapshot 2026-11-13,2026-12-27,Official Salesforce Object Reference list covering associated objects such as Entitlement History.,Shared list page; not an object-specific field reference or proof of org enablement.,Salesforce B2B Commerce,capability-catalog;data-model;solution-design,service;entitlement-history;objects,primary-official,active\nSRC-110,Product Warranty Term Object Reference,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productwarrantyterm.htm,Captured in DataModel workbook; snapshot 2026-11-13,2026-12-27,Official Salesforce Object Reference entry for ProductWarrantyTerm records linking products to warranty terms.,Object reference only; not proof of configured product warranty rules or org enablement.,Salesforce B2B Commerce,capability-catalog;data-model;solution-design,service;warranty;product-warranty;objects,primary-official,active\nSRC-111,Warranty Term Object Reference,https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_warrantyterm.htm,Captured in DataModel workbook; snapshot 2026-11-13,2026-12-27,Official Salesforce Object Reference entry for WarrantyTerm records defining warranty coverage terms.,Object reference only; not proof of configured warranty terms or org enablement.,Salesforce B2B Commerce,capability-catalog;data-model;solution-design,service;warranty;warranty-term;objects,primary-official,active\nSRC-112,Set Up and Manage Entitlements and Milestones,https://help.salesforce.com/s/articleView?id=service.entitlements_parent_admin.htm&language=en_US&type=5,Current,2026-12-27,\"Documents entitlement management, service levels, milestones, entitlement processes and service contracts for customer support.\",\"Salesforce Service Cloud feature; entitlement setup, licenses and organization configuration require target-org verification.\",Salesforce Service,capability-catalog;solution-design;story-authoring,service;entitlements;cases;service-contracts,primary-official,active\nSRC-113,Workflow for Warranty Lifecycle Management,https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_workflow.htm&language=en_US&type=5,Current,2026-12-27,\"Documents Warranty Lifecycle Management: warranty rules, service standards, claims capture, adjudication and supplier recovery.\",Salesforce Manufacturing Cloud feature requiring separate licensing and enablement; not proof of B2B Commerce out-of-box warranty flow.,Salesforce Manufacturing,capability-catalog;solution-design;story-authoring,service;warranty;claims;manufacturing,primary-official,active\nSRC-114,Create a Warranty Term,https://help.salesforce.com/s/articleView?id=ind.mfg_service_manage_product_warranties.htm&language=en_US&type=5,Current,2026-12-27,\"Documents Warranty Term fields for coverage, duration, labor, parts, expenses, exclusions and exchange or transferability options.\",\"Salesforce Manufacturing Cloud feature requiring permission set, licensing and target-org verification.\",Salesforce Manufacturing,capability-catalog;solution-design;story-authoring,service;warranty;warranty-terms;manufacturing,primary-official,active\nSRC-115,Manage the Asset Service Lifecycle in Manufacturing Cloud,https://help.salesforce.com/s/articleView?language=en_US&id=ind.mfg_asset_console_parent.htm&type=5,Current,2026-12-27,\"Documents asset service console, warranties, entitlements, depot repair and exchanges in Manufacturing Cloud.\",\"Manufacturing Cloud asset-service scope; requires separate licensing, enablement and target-org verification.\",Salesforce Manufacturing,capability-catalog;solution-design;story-authoring,service;warranty;assets;entitlements;depot-repair,primary-official,active\nSRC-116,Salesforce Commerce Tax APIs,https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-tax-apis.html,Current,2026-12-27,\"Documents Commerce Tax APIs to calculate taxes for line items and retrieve product tax information, including outside cart and checkout pages.\",\"API reference only; tax provider behavior, locale rules and org setup require verification.\",Salesforce B2B Commerce,capability-catalog;solution-design;verification,tax;api;checkout;calculation,primary-official,active\nSRC-117,Return and Cancel Fee Processes,https://help.salesforce.com/s/articleView?id=commerce.om_return_fee_process.htm&language=en_US&type=5,Current,2026-12-27,\"Documents simple returns, RMA fees, credit memos, fee invoices and refunds in Salesforce Order Management.\",Order Management flow dependent; fee invoice cannot exceed refund amount and org setup must be verified.,Salesforce Order Management,capability-catalog;solution-design;story-authoring,returns;rma;credit-memos;invoices;refunds,primary-official,active\nSRC-118,Implement Salesforce Order Management: A Step-by-Step Guide,https://trailhead.salesforce.com/content/learn/modules/scom-order-management/scom-som-get-started,Current,2026-12-27,\"Training guide covering Salesforce Order Management implementation including order capture, allocation, fulfillment, invoicing and permissions.\",Training overview only; Order Management feature parity and configuration vary by edition and require target-org verification.,Salesforce Order Management,capability-catalog;solution-design;story-authoring,order-management;fulfillment;invoicing;implementation;permissions,primary-official,active\nSRC-119,Shipment Object Reference,https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html,Current,2026-12-27,Standard Shipment object represents a shipment of order items in Order Management and links to a fulfillment order.,\"Object schema only; does not prove target-org setup, carrier integration or buyer-facing display.\",Salesforce Order Management,capability-catalog;data-model;story-authoring,shipments;order-management;objects;fulfillment,primary-official,active\nSRC-120,ShipmentItem Object Reference,https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipmentitem.html,Current,2026-12-27,\"Standard ShipmentItem object represents a product included in a shipment and includes tracking number, tracking URL and order item references.\",Object schema only; tracking data population and carrier behavior require org verification.,Salesforce Order Management,capability-catalog;data-model;story-authoring,shipments;tracking;order-management;objects,primary-official,active\nSRC-121,Create Invoice from Fulfillment Order Action,https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_ref_elements_om_actions_create_invoice_from_fo.htm&type=5,Current,2026-12-27,Order Management Flow action creates an invoice for a fulfillment order that does not have one.,Requires the Order Management add-on; invoice output handling and org behavior are not verified.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,invoices;flows;order-management;fulfillment,primary-official,active\nSRC-122,Invoice Fields,https://help.salesforce.com/s/articleView?id=commerce.om_invoice_fields.htm&language=en_US&type=5,Current,2026-12-27,\"Invoice object represents an amount to be paid, is associated with one fulfillment order and carries balance and status fields.\",Field reference only; invoice creation policy and finance integration are not proven.,Salesforce Order Management,capability-catalog;data-model;story-authoring,invoices;order-management;objects,primary-official,active\nSRC-123,Invoice Line Fields,https://help.salesforce.com/s/articleView?id=commerce.om_invoice_line_fields.htm&language=en_US&type=5,Current,2026-12-27,\"Invoice Line object represents a portion of an invoice amount and records charge, adjustment and tax amount fields.\",Field reference only; exact tax and adjustment calculations require org verification.,Salesforce Order Management,capability-catalog;data-model;story-authoring,invoices;invoice-lines;order-management;tax,primary-official,active\nSRC-124,Credit Memo Fields,https://help.salesforce.com/s/articleView?id=commerce.om_credit_memo_fields.htm&language=en_US&type=5,Current,2026-12-27,Credit Memo object represents an amount to be refunded after an invoice is generated and can link to change orders.,Field reference only; finance policy and external refund behavior are not proven.,Salesforce Order Management,capability-catalog;data-model;story-authoring,credit-memos;order-management;objects;refunds,primary-official,active\nSRC-125,View a Credit Memo,https://help.salesforce.com/s/articleView?id=commerce.om_view_a_credit_memo.htm&language=en_US&type=5,Current,2026-12-27,A credit memo is generated automatically when a return is processed; users view details from the Credit Memo list or order summary and line items on the Related tab.,\"Viewing only; eligibility, timing and payment application require org verification.\",Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,credit-memos;returns;order-management,primary-official,active\nSRC-126,Managed and Unmanaged RMA Return Orders,https://help.salesforce.com/s/articleView?id=commerce.om_managed_unmanaged_return_orders.htm&language=en_US&type=5,Current,2026-12-27,\"Completing a managed RMA return order creates a change order, generates a credit memo, initiates a refund and updates order quantities and financials.\",Requires managed order summary and RMA setup; unmanaged returns require manual processing.,Salesforce Order Management,capability-catalog;solution-design;story-authoring,returns;rma;credit-memos;refunds;order-management,primary-official,active\nSRC-127,Close a Managed RMA Return Order,https://help.salesforce.com/s/articleView?id=commerce.om_close_a_managed_rma_return_order.htm&language=en_US&type=5,Current,2026-12-27,\"Closing an activated managed RMA return order uses expected, received and rejected quantities; shortages or rejections update quantities and financial information automatically.\",Only activated managed RMA return orders can be closed; quantity fields must be added to the page layout.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,returns;inspection;rma;refunds,primary-official,active\nSRC-128,Process an Exchange (Simple),https://help.salesforce.com/s/articleView?id=commerce.om_exchange_order_items.htm&language=en_US&type=5,Current,2026-12-27,Even Exchange cancels original items and adds replacement items of the same product for same-value pre-fulfillment exchanges.,Limited to same-value pre-fulfillment exchanges with up to five items exchanged at one time; other exchanges require RMA.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,exchanges;order-management;even-exchange,primary-official,active\nSRC-129,Exchanges with RMA Returns Overview,https://help.salesforce.com/s/articleView?id=commerce.om_exchanges_rma_overview.htm&language=en_US&type=5,Current,2026-12-27,\"An exchange with an RMA return can be uneven after fulfillment, with a refund or additional funds owed and funding available after the return order closes.\",Requires RMA exchange setup; buyer-facing LWR support and configuration are not verified.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,exchanges;rma;returns;order-management,primary-official,active\nSRC-130,Reship an Order Item,https://help.salesforce.com/s/articleView?id=commerce.om_reship_order_items.htm&language=en_US&type=5,Current,2026-12-27,Reship missing or lost order items by creating a reship fulfillment order at no additional cost; only eligible items are listed.,Requires Order Management servicing flow; buyer-facing LWR support and recovery handling require org verification.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,reship;fulfillment;order-servicing,primary-official,active\nSRC-131,Discount an Order Item,https://help.salesforce.com/s/articleView?id=commerce.om_discount_order_items.htm&language=en_US&type=5,Current,2026-12-27,Process an amount or percent discount or price adjustment on eligible order items before allocation or after fulfillment.,Not included in D2C Commerce; creates change orders and updates summary totals; target-org setup is not verified.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,discounts;order-servicing;order-management,primary-official,active\nSRC-132,Order on Behalf Of Overview,https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_overview_oobo.htm&language=en_US&type=5,Current,2026-12-27,\"Order on Behalf Of lets a customer service representative place orders for customers using Order Management, B2B Commerce or Connected Commerce Order Entry.\",Requires Order Management Growth license or Connected Commerce bundle; B2B configuration and feature parity are not verified.,Salesforce Order Management,capability-catalog;solution-design;story-authoring,assisted-ordering;order-management;service,primary-official,active\nSRC-133,Place an Order on Behalf of a Customer,https://help.salesforce.com/s/articleView?id=commerce.om_place_order_on_behalf_of_customer.htm&language=en_US&type=5,Current,2026-12-27,\"A service representative can search products, set quantities, add items to a cart and process customer payments; B2B orders require selecting a buyer as order owner.\",Several store features such as multiple payment types and multiple delivery groups are unavailable; B2B identity verification is required.,Salesforce Order Management,story-authoring;acceptance-criteria;capability-catalog,assisted-ordering;service;order-management;payments,primary-official,active\nSRC-134,Generate a Pay Now Payment Link,https://help.salesforce.com/s/articleView?id=commerce.pay_now_generate_link.htm&language=en_US&type=5,Current,2026-12-27,Generate Payment Link flow creates predefined-amount or with-products payment links and can expire after single use or a specific date and time.,Requires Payments setup or Payments and Commerce for with-products links; authorization and reconciliation design need org verification.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,payment-links;payments;service;order-management,primary-official,active\nSRC-135,Simplify Tax Transactions with Flows,https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_taxflows.htm&language=en_US&release=252&type=5,Release 252,2026-12-27,Create Tax Transaction records a tax transaction after an order summary is created; Record Tax Reversals refunds tax in the external system when an item is returned or canceled.,Requires cloning and activating the flows and enabling order events for Record Tax Reversals; external tax system behavior is not verified.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,tax;flows;order-management;returns,primary-official,active\nSRC-136,Ensure Funds Async Action,https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_ref_elements_om_actions_ensure_funds_async.htm&type=5,Current,2026-12-27,\"Ensure Funds Async ensures funds for an invoice, applies them to the invoice and can capture authorized funds through a payment provider.\",Requires Order Management add-on; background operation status and payment gateway responses require org verification.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,funds;payments;flows;order-management,primary-official,active\nSRC-137,Ensure Refunds Async Action,https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_ref_elements_om_actions_ensure_refunds_async.htm&type=5,Current,2026-12-27,Ensure Refunds Async ensures refunds for a credit memo or excess funds by sending a request to a payment provider.,Requires Order Management add-on; refund record details and gateway behavior require org verification.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,refunds;payments;flows;order-management,primary-official,active\nSRC-138,Summary Objects and Change Objects,https://help.salesforce.com/s/articleView?id=commerce.om_summary_change_objects.htm&language=en_US&type=5,Current,2026-12-27,Summary objects provide a dynamic view of order data; change orders record substantive financial changes and update order summaries.,Does not record every workflow or status update; separate records or events are required for those changes.,Salesforce Order Management,capability-catalog;data-model;story-authoring,order-summary;change-orders;audit;order-management,primary-official,active\nSRC-139,StandardObjectNameChangeEvent,https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.html,Current,2026-12-27,\"Change Data Capture change events notify subscribers of record creation, updates, deletion and undeletion for supported objects including OrderSummary.\",Change events are notifications and not Salesforce objects; feature enablement and supported objects require org verification.,Salesforce Order Management,capability-catalog;data-model;story-authoring,change-events;audit;order-management;data-capture,primary-official,active\nSRC-140,OrderSumStatusChangedEvent,https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-ordersumstatuschangedevent.html,Current,2026-12-27,\"Platform event notifies subscribers such as flows, Apex triggers or Pub/Sub API clients when an OrderSummary status changes.\",Notification event only; subscriber setup and reliable delivery require org verification.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,platform-events;order-summary;audit;order-management,primary-official,active\nSRC-141,Monitor Setup Changes with Setup Audit Trail,https://help.salesforce.com/s/articleView?id=sf.admin_monitorsetup.htm&language=en_US&type=5,Current,2026-12-27,\"Setup Audit Trail records recent administrator setup changes with date, user and change details, and can download the past 180 days.\",\"Covers setup changes only, not runtime order transactions; retention and permissions require org verification.\",Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,audit;setup;security;compliance,primary-official,active\nSRC-142,Create a Process Exception,https://help.salesforce.com/s/articleView?id=commerce.om_create_a_process_exception.htm&language=en_US&type=5,Current,2026-12-27,Create a process exception record to manage a processing issue not automatically identified by order management processing logic and assign it for resolution.,Manual process exception creation only; external-channel flow behavior and automation are not documented.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,process-exceptions;operations;order-management,primary-official,active\nSRC-143,Close Cases,https://help.salesforce.com/s/articleView?id=service.closing_cases.htm&language=en_US&type=5,Current,2026-12-27,Service agents can close a solved case and optionally notify the contact on case close using a predefined case close template.,Requires case edit permission and case close template setup; notification behavior requires org verification.,Salesforce Service,capability-catalog;story-authoring;acceptance-criteria,cases;service;closure;notifications,primary-official,active\nSRC-144,Order Self-Service,https://help.salesforce.com/s/articleView?id=commerce.om_order_self_service.htm&language=en_US&type=5,Current,2026-12-28,\"Customers can track orders, view order history, and manage cancellations and returns through the Order Management Self-Service plug-in; it supports the RMA return flow, with the store validating the return before issuing a refund.\",Requires the SFRA Order Management Self-Service plug-in; B2B LWR buyer return UI and configuration are not documented.,Salesforce Order Management,capability-catalog;story-authoring;acceptance-criteria,returns;self-service;order-management;storefront,primary-official,active\n",
    "stages.csv": "id,name,narrative,primaryPersonaIds\nSTG-ACCESS,Buyer access,\"An account is enabled as a buyer, placed in a buyer group and given entitlements that determine the store, products and prices it can see. Buyer administrators manage users and approval access.\",PER-BUYER;PER-ADMIN\nSTG-CATALOG,Store & catalog,\"The supplier's B2B store presents a catalog of categories and products. Catalogs, categories, product data and purchase quantity rules determine what buyers can browse and how products may be ordered.\",PER-ADMIN;PER-BUYER;PER-INVENTORY\nSTG-PRICING,Pricing,\"Contract prices come from price books assigned to the store or buyer group, with optional schedules and volume tiers. Entitlements and market setup determine the effective price for the buyer context.\",PER-ADMIN;PER-BUYER\nSTG-PROMOTIONS,Promotions & coupons,\"Optional promotions and coupon codes can reduce eligible prices when buyer, product and threshold conditions are met. Discounts may carry from cart to order and fulfillment.\",PER-ADMIN;PER-BUYER\nSTG-QUOTES,Quotes,\"An optional negotiated quote can precede an order for a large or standing purchase. A quote may contain product lines, pricing, documents and approval or negotiation state before conversion.\",PER-BUYER;PER-ADMIN\nSTG-CART,Cart & checkout,\"A signed-in buyer prepares a cart, selects delivery, reviews calculated tax, shipping and totals, and submits checkout. Order confirmation and fulfillment follow separately.\",PER-BUYER;PER-ADMIN\nSTG-ORDERCAPTURE,Order capture,Checkout creates the original order; Order Management maintains an order summary and product summaries representing the current state after later changes.,PER-BUYER;PER-ADMIN\nSTG-FULFILLMENT,Fulfillment & shipping,\"Fulfillment orders assign work to locations and contain product lines; shipments and shipment items describe goods sent to the buyer, potentially split across carriers or deliveries.\",PER-INVENTORY;PER-ADMIN\nSTG-TAX,Tax,\"Tax is estimated in the cart, recorded on order and fulfillment lines, and reduced on returns. Credit memo and invoice lines may also carry tax.\",PER-FINANCE;PER-ADMIN\nSTG-RETURNS,Cancel or return,\"Before shipment, quantities may be canceled; after delivery, buyers may return products. Returns create return orders and may lead to change orders or summary changes.\",PER-BUYER;PER-SERVICE;PER-INVENTORY\nSTG-INVOICES,Invoices & credits,Invoices record amounts owed for orders; credit memos record credits such as returns. Payment application and settlement may be handled by finance or external systems.,PER-FINANCE;PER-ADMIN\nSTG-PAYMENTS,Payments & refunds,\"Payment methods are configured for checkout; payments may be authorized, captured and later refunded. Offline or invoiced terms may skip authorization.\",PER-BUYER;PER-FINANCE;PER-ADMIN\nSTG-SERVICE,Service & warranty,\"Post-order cases can record issues such as damaged products; assets, warranties and service entitlements describe coverage and support eligibility.\",PER-SERVICE;PER-BUYER\nSTG-OPERATIONS,Operations & audit,\"Background jobs, events, logs and integrations record operational activity, exceptions and system changes. These are supporting records, not business transactions.\",PER-ADMIN\n",
    "stories.csv": "id,title,stageId,capabilityIds,screenIds,personaId,asA,iWant,soThat,scope,outOfScope,route,requirementSource,applicability,evidenceStatus,verificationStatus,status\nUS-001,Choose a permitted product quantity,STG-CART,CAP-005,SCR-001;SCR-015,PER-BUYER,a hospital buyer,to select a permitted product quantity,I can prepare a valid order,\"Native quantity-rule configuration on a simple product or variation. Shows minimum, maximum and increment and prevents adding an invalid quantity.\",\"Unit conversion, clinical limits, cross-order quota, custom/headless cart enforcement and pricing beyond the standard component.\",Configurable,DEC-001,Fictional example,Candidate,NOT RUN,DRAFT\nUS-002,\"Review, update and remove cart lines\",STG-CART,CAP-005,SCR-001,PER-BUYER,a hospital buyer,\"to review, update and remove cart lines\",my cart contains the intended products and quantities,\"Standard cart component for an authorized buyer. Reviews cart lines and subtotal, applies a valid quantity change, removes a line and shows the empty-cart state when the last line is removed.\",\"Guest quick order, wishlist transfer, promotions and coupons, saved carts and pricing beyond the standard cart component.\",Configurable,DEC-001,Fictional example,Candidate,NOT RUN,DRAFT\nUS-003,Submit a purchase-order checkout,STG-CART,CAP-006,SCR-002;SCR-003,PER-BUYER,an authorized hospital buyer,to submit an order with a purchase-order reference,I can receive a confirmation reference for replenishment,\"Standard purchase-order component for one authorized buyer and account. Captures a purchase-order reference, shows recalculated charges, submits the order and displays a confirmation reference.\",\"Invoicing, credit approval, payment collection and gateway configuration; guest checkout; order changes after submission.\",Configurable,DEC-001,Fictional example,Candidate,NOT RUN,DRAFT\nUS-004,Enable a business or person account as a buyer,STG-ACCESS,CAP-007,,PER-ADMIN,a commerce administrator,to enable a business or person account as a buyer account,authorized contacts can access the store as buyer users,Enable an existing business account or person account as a buyer account and create buyer users from its contacts.,\"Disabling a buyer account and its removal of buyer group associations; target org role and permission verification; self-registration, login and identity provider setup.\",Configurable,DEC-005,Fictional example,Candidate,NOT RUN,DRAFT\nUS-005,Associate a buyer group with a store and assign accounts,STG-ACCESS,CAP-008,,PER-ADMIN,a commerce administrator,to associate an account-based buyer group with a store and assign buyer accounts to it,\"buyers in those accounts receive the store access, price books and entitlement policies tied to the group\",\"Create an account-based buyer group, assign buyer accounts, and associate the buyer group with a store.\",\"Product and price outcomes for buyers, which depend on store, market and entitlement configuration; disabling buyer accounts; price book and entitlement policy setup.\",Configurable,DEC-005,Fictional example,Candidate,NOT RUN,DRAFT\nUS-006,View profile details and change password,STG-ACCESS,CAP-011,SCR-007;SCR-008;SCR-009,PER-BUYER,a hospital buyer,to view my profile details and change my password,I can keep my buyer profile current and maintain access to my account,View profile details and change the password from My Account pages.,\"Password policy, SSO, MFA and identity provider setup; login and forgot password (CAP-012); page layout and menu options, which depend on Experience Builder configuration.\",Configurable,DEC-005,Fictional example,Candidate,NOT RUN,DRAFT\nUS-007,Add and edit saved billing and shipping addresses,STG-ACCESS,CAP-011,SCR-010;SCR-011,PER-BUYER,a hospital buyer,to add and edit saved billing and shipping addresses,my buyer account keeps accurate delivery and billing addresses,Add and edit saved billing and shipping addresses on the Address List and Address Form pages.,\"Removing addresses (US-008); default address selection at checkout; page layout and menu options, which depend on Experience Builder configuration.\",Configurable,DEC-005,Fictional example,Candidate,NOT RUN,DRAFT\nUS-008,Remove a saved address,STG-ACCESS,CAP-011,SCR-010,PER-BUYER,a hospital buyer,to remove a saved address,my address list holds only addresses I use,\"Remove a saved billing or shipping address from the Address List page, with a delete confirmation.\",\"Adding and editing addresses (US-007); the address limit; page layout and menu options, which depend on Experience Builder configuration.\",Configurable,DEC-005,Fictional example,Candidate,NOT RUN,DRAFT\nUS-009,Register as a buyer from the storefront,STG-ACCESS,CAP-009,SCR-005,PER-BUYER,a hospital buyer,to create a buyer account from the Register page,I can sign in and access my buyer account,\"Self-registration from the Register page with the configured profile, permission set group, account record type and default buyer groups.\",\"Identity verification, password policy, SSO and identity-provider setup; default group assignment beyond 20; manual buyer group assignment.\",Configurable,DEC-005,Fictional example,Candidate,NOT RUN,DRAFT\nUS-010,Shop and check out as a guest,STG-ACCESS,CAP-010,SCR-012;SCR-013,PER-BUYER,a guest shopper,\"to browse, build a cart and place an order as a guest, and keep my cart if I sign in\",I can buy without an account,\"Guest browsing, guest cart, standard guest checkout, and Preserve Guest Cart on sign in when guest access is enabled.\",\"Guest order lookup (owner decision DEC-007); authenticated buyer pricing, saved carts and order history; store template availability and product eligibility; field-level security setup.\",Configurable,DEC-005,Fictional example,Candidate,NOT RUN,DRAFT\nUS-011,Sign in and recover store access,STG-ACCESS,CAP-012,SCR-004;SCR-006,PER-BUYER,a hospital buyer,to sign in and request a password reset from storefront pages,I can access and maintain my buyer account,Standard Experience Builder login and forgot-password pages.,\"Change password: US-006 (CAP-011); password policy, SSO, MFA, identity-provider setup and redirect rules; login provider configuration; storefront page layout beyond the standard pages.\",OOTB,DEC-005,Fictional example,Candidate,NOT RUN,DRAFT\nUS-012,Switch to an external managed account and act on its behalf,STG-ACCESS,CAP-013,SCR-031,PER-BUYER,a designated buyer manager,to switch to an external managed account and buy or manage users according to my privileges,I can act for an external account I manage,Account switching from the profile menu to external managed accounts with Buy For or Manage Users privileges.,\"Buyer account enablement and buyer group setup (CAP-007, CAP-008); account switching for person accounts; more than 200 external managed accounts per user; external account sharing setup.\",License-gated,DEC-005,Fictional example,Candidate,NOT RUN,DRAFT\nUS-013,Organize products in catalogs and assign them to the store,STG-CATALOG,CAP-014,,PER-ADMIN,a commerce administrator,to organize products into catalogs and category hierarchies and assign them to the store,buyers can browse the assortment assigned to the store,\"Create product catalogs and categories, assign products to categories, and assign the catalog to the B2B LWR store.\",\"Category depth limits, product count limits and entitlement filtering outcomes; storefront page design; custom objects.\",Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-014,Browse and search the product assortment,STG-CATALOG,CAP-015,SCR-012;SCR-013;SCR-014,PER-BUYER,a hospital buyer,\"to browse categories and search products with filters, sorting and product cards\",I can find products available to my buyer account,\"Browse category and product list pages and search results with filters, sorting and product cards.\",Search index and field security setup; facets beyond configured settings; personalization; category navigation configuration.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-015,View product details and select a variation,STG-CATALOG,CAP-016,SCR-015,PER-BUYER,a hospital buyer,\"to view product details, media and price and select a variation\",I can evaluate the product before adding it to my cart,\"Show product details, media, price and variation selection on the Product Detail page.\",Configurable products and bundles (CAP-017); media and variation configuration; pricing calculations beyond the displayed price.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-016,\"View a product bundle, set or configurable product\",STG-CATALOG,CAP-017,SCR-015,PER-BUYER,a hospital buyer,\"to view product bundles, product sets and configurable products on the product page\",I can understand the offered components and options before ordering,\"Present product bundles, product sets and configurable products on storefront product pages.\",\"Bundle, set and configurator setup; component availability beyond the configured page; standard product details (CAP-016).\",Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-017,Save products to a wishlist and manage lists,STG-CATALOG,CAP-018,SCR-016,PER-BUYER,a hospital buyer,to save products to wishlists and view or manage those lists from My Lists,I can keep products I plan to buy later,Save products to wishlists and view or manage saved lists from the My Lists page.,Wishlist data model and object implementation; guest wishlists; product availability and pricing changes.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-018,Assign price books and resolve buyer prices,STG-PRICING,CAP-019,,PER-ADMIN,a commerce administrator,to assign price books to stores and buyer groups and resolve the effective price for each buyer,buyers see the price book that applies to their account context,Assign price books to stores and buyer groups and resolve effective product prices from price book entries.,Market-specific currency conversion; entitlement policy setup; live price verification outside the target org.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-019,Apply tiered price adjustments,STG-PRICING,CAP-020,,PER-ADMIN,a commerce administrator,\"to configure tiered price adjustments for quantities, configurations or product combinations\",eligible buyers receive the configured tier price,Configure price adjustment schedules and tiers and apply eligible tier adjustments to product prices.,Tier eligibility calculation order beyond configuration; products that do not support tiers; live price outcome verification.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-020,Apply contract-based buyer pricing,STG-PRICING,CAP-021,,PER-ADMIN,a commerce administrator,to apply contract-based and advanced pricing for contracted products and buyers,contracted buyers receive their negotiated prices,Configure contract-based pricing for contracted products and buyers using Commerce pricing entitlements and procedures.,Contract authoring and legal terms; pricing entitlement licensing; live effective price verification.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-021,Create promotions and apply eligible cart discounts,STG-PROMOTIONS,CAP-022,,PER-ADMIN,a commerce administrator,to create promotions with eligibility rules and targets and apply discounts to eligible buyers,eligible storefront prices and carts receive the configured promotion,\"Create promotions with eligibility rules, tiers and targets and apply eligible discounts to storefront prices and carts.\",Promotion stacking policy; segment implementation; price and cart outcomes without store configuration verification.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-022,Apply a coupon code in the cart,STG-PROMOTIONS,CAP-023,SCR-001;SCR-002,PER-BUYER,a hospital buyer,to enter a coupon code and see applied promotions and cart price adjustments,I can see the discount applied before checkout,Enter coupon codes and view applied promotions and cart price adjustments from the Promotions component on Cart and Checkout pages.,Coupon creation and setup; quoted carts; promotion stacking policy; adjustment outcomes without store verification.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-023,Request a quote for products and quantities,STG-QUOTES,CAP-024,SCR-001;SCR-015;SCR-026,PER-BUYER,a hospital buyer,to request a quote for products and quantities with a target price,I can ask the seller for pricing before ordering,Request a quote from the product page or cart with quantities and target pricing and show the Quote Confirmation page.,Seller quote preparation; subscription pricing behavior; quote field and status configuration.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-024,\"Review quote details, line items and notes\",STG-QUOTES,CAP-025,SCR-023;SCR-024;SCR-025,PER-BUYER,a hospital buyer,\"to review quote details, line items, notes and status\",I can understand the quoted offer before responding,\"Review quotes from the Quote List, Quote Details and Quote Summary Details pages.\",Seller-side quote management in Sales Cloud or Revenue Cloud; quote access and status visibility configuration; subscription quote behavior.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-025,\"Accept, renegotiate or decline an approved quote\",STG-QUOTES,CAP-026,SCR-025,PER-BUYER,a hospital buyer,\"to accept an approved quote, request renegotiation or decline the quote\",I can act on the seller offer and continue to order approved items,\"Accept an approved quote and copy quoted items to the cart at approved prices, or request renegotiation or decline the quote.\",Quotes that are not approved; subscription and advanced pricing behavior; seller-side acceptance terms.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-026,Create and share saved carts,STG-CART,CAP-047,SCR-017;SCR-018,PER-BUYER,a hospital buyer,to create and manage multiple saved carts and share them with collaborators,I can prepare repeat orders and collaborate on carts,\"Create and manage saved carts, share them with collaborators, and view carts on the Cart List and Cart Detail pages.\",Guest saved carts; configurable product and locale constraints.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-027,Add multiple products with Quick Order,STG-CART,CAP-048,SCR-019,PER-BUYER,a hospital buyer,to enter SKUs or product lines on the Quick Order page and add multiple products to the cart,I can build a large order faster,Enter SKUs or product lines on the Quick Order page and add multiple products to the cart.,Component availability and exact org setup; SKU entry behavior outside the configured Quick Order page; pricing and entitlement outcomes.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-028,Save and reuse order templates,STG-CART,CAP-049,SCR-021;SCR-022,PER-BUYER,a hospital buyer,to save products or a cart as an order template and add it back to a cart,I can repeat common orders,Save products or carts as order templates and add templates back to a cart from the Order Templates list and detail pages.,Template data model and object implementation; store releases before Winter 27; target-org verification of template behavior.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-029,\"Configure shipping profiles, rates and split shipment\",STG-CART,CAP-033,,PER-ADMIN,a commerce administrator,\"to configure shipping profiles, zones, rates and carrier methods and enable split shipment\",buyers can receive orders through configured delivery methods,\"Configure native shipping profiles, zones, rates and carrier methods and enable split shipment across delivery addresses.\",Live carrier rates and carrier availability; shipping setup for digital or subscription products in split shipments; external shipping provider configuration.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-030,Maintain order summaries after checkout,STG-ORDERCAPTURE,CAP-027,,PER-ADMIN,a commerce administrator,\"to maintain order, order summary and order product summary records after checkout\",later order changes reflect the current order state,\"Create and maintain order, order summary and order product summary records after checkout and reflect later order changes.\",\"Order Management installation, licensing and flow activation; synchronous summary availability; external system reconciliation.\",Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-031,Review order history and reorder items,STG-ORDERCAPTURE,CAP-028,SCR-027;SCR-028,PER-BUYER,a hospital buyer,\"to view previous orders, order details and product summaries, and start a new order from a previous one\",I can track and review my purchases,\"View previous orders, order details and product summaries from My Account order pages and start a new order from a previous order.\",Order visibility outside the buyer sharing and account-switching context; order data field configuration; order management internals.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-033,View and manage subscription products and terms,STG-ORDERCAPTURE,CAP-030,SCR-030,PER-BUYER,a hospital buyer,to view and manage subscription products and terms in the storefront subscription area,I can see the subscription products associated with my account,View and manage subscription products and terms from the Subscriptions page and Subscription Card component.,Subscription data model and object implementation; licensing and lifecycle setup; subscription pricing configuration.,License-gated,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-034,Route ordered products to inventory and create fulfillment work,STG-FULFILLMENT,CAP-031,,PER-INVENTORY,an inventory operations specialist,to route ordered products to inventory locations and create fulfillment work for assigned lines,each ordered line is assigned to a location for fulfillment,Route ordered products to inventory locations and create fulfillment work for lines assigned to a location.,Order Management and Omnichannel Inventory installation and licensing; routing algorithm tuning; target-org configuration verification.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-036,Calculate estimated tax in cart and checkout,STG-TAX,CAP-034,,PER-ADMIN,a commerce administrator,to calculate estimated tax on cart lines using native tax policies or a configured tax service,buyers see estimated tax during cart and checkout,Calculate estimated tax on cart lines during cart and checkout using tax policies or a configured tax service.,Tax advice and jurisdiction rules; external tax provider setup; final tax reconciliation after order placement.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-037,\"Record tax on orders, fulfillment and returns\",STG-TAX,CAP-035,,PER-FINANCE,a finance operations specialist,to store tax amounts on order and fulfillment lines and keep order tax summaries updated,the order tax record reflects current tax amounts,Store tax amounts on order lines and fulfillment lines and update current order tax summaries.,External tax provider reconciliation; tax corrections policy; tax accounting conclusions.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-038,Cancel eligible order items before shipment,STG-RETURNS,CAP-036,,PER-SERVICE,a customer service agent,to cancel eligible order items before shipment and see the resulting order summary change,I can correct an order before it is fulfilled,Cancel eligible order items before shipment and record the resulting order summary changes.,Cancel fees policy; fulfillment timing; returns of delivered items; Order Management flow configuration.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-039,Create and manage return orders for delivered products,STG-RETURNS,CAP-037,,PER-SERVICE,a customer service agent,\"to create return orders for delivered products, with optional fees\",returned products and adjustments are tracked against the order,\"Create return orders after fulfillment through the Return Item or RMA flows, with optional return fees, and record received and rejected quantities when closing a managed RMA return.\",Return authorization policy; refund handoff and finance reconciliation; credit memo creation.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-042,Configure payment gateways and methods at checkout,STG-PAYMENTS,CAP-040,,PER-ADMIN,a commerce administrator,to configure payment gateways and payment methods so buyers can choose a payment method at checkout,authorized buyers can pay using enabled methods,Configure payment gateways and payment methods and expose enabled methods to buyers at checkout.,Payment provider credentials and PCI compliance; provider-specific 3D Secure behavior; payment method availability without gateway configuration.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-043,Accept payments and ensure funds and refunds,STG-PAYMENTS,CAP-041,,PER-FINANCE,a finance operations specialist,to accept tokenized payments at checkout and ensure funds for invoices and refunds for credit memos,the order payment summary reflects the captured and refunded amounts,Accept tokenized payments at checkout through Salesforce Payments or a payment adapter; invalidate payment when the cart changes; ensure funds for invoices and ensure refunds for credit memos or excess funds.,Capture timing policy; partial refund policy; payment provider settlement; gateway credentials.,Configurable,DEC-006,Fictional example,Documented,NOT RUN,DRAFT\nUS-044,Handle pending and failed asynchronous payments,STG-PAYMENTS,CAP-042,,PER-ADMIN,a commerce administrator,\"to handle pending payment processing states, asynchronous status polling and gateway errors during checkout\",pending and failed payments are visible and recorded for operations,\"Handle pending payment processing states, asynchronous status polling and gateway errors during checkout.\",Operational monitoring and reconciliation procedures; orphaned payment cleanup; gateway provider behavior.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-045,Create a case for a post-order buyer issue,STG-SERVICE,CAP-043,,PER-SERVICE,a customer service agent,to record buyer post-order issues in cases linked to the buyer account and contact,service can investigate and resolve the buyer issue,\"Record buyer post-order issues in cases linked to the buyer account and contact, and close solved cases with optional contact notification.\",Service Cloud licensing and case process configuration; entitlement policy setup; buyer portal case experience.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-046,\"Determine support coverage from assets, warranties and entitlements\",STG-SERVICE,CAP-044,,PER-SERVICE,a customer service agent,to associate purchased assets with warranty terms and service entitlements to determine support coverage,I can tell whether a buyer asset is covered for support,Associate purchased assets with warranty terms and customer service entitlements to determine support coverage.,Manufacturing Cloud Warranty Lifecycle Management licensing and enablement; Service Cloud entitlement configuration; supplier recovery and claims adjudication.,License-gated,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-047,Track asynchronous order operations and process exceptions,STG-OPERATIONS,CAP-045,,PER-ADMIN,a commerce operations administrator,to track asynchronous order and integration operations and record process exceptions for failed or stalled transactions,failed or stalled order processing can be investigated,Track asynchronous order and integration operations and record process exceptions for failed or stalled transactions.,Alerting setup; integration-specific failure modes; automatic remediation beyond the Retrigger Place Order flow.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-035,Create shipments and present shipment status,STG-FULFILLMENT,CAP-032,,PER-INVENTORY,an inventory operations specialist,to create shipments and shipment items from fulfillment work and present shipment status to buyers,buyers can follow delivery progress,Create shipments and shipment items from fulfillment work and present shipment status progress with the Shipment Tracking component.,Carrier integration setup; multi-carrier behavior; live tracking events without target-org verification.,Configurable,DEC-006,Fictional example,Documented,NOT RUN,DRAFT\nUS-040,Generate invoices from fulfillment orders,STG-INVOICES,CAP-038,,PER-FINANCE,a finance operations specialist,to create invoices with invoice lines that record amounts owed for a fulfillment order,\"amounts owed for products, services and fees are recorded\",\"Create invoices from fulfillment orders with invoice lines recording amounts owed for products, services or fees.\",External finance system invoicing; tax detail reconciliation; payment collection; invoice generation policy.,Configurable,DEC-006,Fictional example,Documented,NOT RUN,DRAFT\nUS-048,Audit order and setup changes with events and logs,STG-OPERATIONS,CAP-046,,PER-ADMIN,a commerce operations administrator,\"to use change data capture events, order summary status events, change objects and the Setup Audit Trail to monitor and audit operational changes\",I can investigate order and setup changes and support operational monitoring,\"Use change data capture events, order summary status events, change objects and the Setup Audit Trail for operational monitoring and audit.\",Process exceptions; analytics data model and retention configuration; using change events as business records; external analytics implementation.,Configurable,DEC-006,Fictional example,Documented,NOT RUN,DRAFT\nUS-041,Issue credit memos for managed returns and view credit details,STG-INVOICES,CAP-039,,PER-FINANCE,a finance operations specialist,to have credit memos generated for closed managed RMA returns and view their details and line items,the credit and refund for returned items are recorded against the order,\"Generate credit memos when a managed RMA return order closes and view credit memo details, amount available for allocation and line items.\",External finance system refund reconciliation; payment application policy; finance policy for adjustments.,Configurable,DEC-006,Fictional example,Documented,NOT RUN,DRAFT\nUS-049,Exchange an order item before or after fulfillment,STG-RETURNS,CAP-050,,PER-SERVICE,a customer service agent,to exchange an order item for a replacement before fulfillment or after fulfillment with an RMA return,the buyer receives a replacement product with any price difference handled,Exchange an order item through an even exchange before fulfillment or an RMA exchange after fulfillment.,Exchange authorization policy; buyer-facing LWR entry; carrier logistics; finance reconciliation.,License-gated,DEC-006,Fictional example,Documented,NOT RUN,DRAFT\nUS-050,Reship missing or lost order items,STG-RETURNS,CAP-051,,PER-SERVICE,a customer service agent,to create a reship fulfillment order for missing or lost order items at no additional cost,the buyer receives replacement items for the missing or lost shipment,Create a reship fulfillment order for eligible missing or lost order items.,Reship eligibility policy; buyer-facing LWR entry; carrier claim handling; finance reconciliation.,License-gated,DEC-006,Fictional example,Documented,NOT RUN,DRAFT\nUS-051,Apply a post-order discount to an order item,STG-SERVICE,CAP-052,,PER-SERVICE,a customer service agent,to apply an amount or percentage discount to one or more eligible order items after checkout,the order summary reflects the adjusted amount owed,Apply an amount or percentage discount to eligible order items through the Discount flow and record the resulting change orders and updated order summary totals.,Buyer-initiated discounts; cart promotions; discount approval authority; external finance reconciliation.,License-gated,DEC-006,Fictional example,Documented,NOT RUN,DRAFT\nUS-052,Place an assisted order and generate a payment link,STG-SERVICE,CAP-053,,PER-SERVICE,a customer service agent,to place an order on behalf of a customer and generate a payment link for the amount owed,the customer receives a link to pay for the assisted order,Create an order on behalf of a B2B customer with the Order on Behalf Of flow and generate a payment link for payment.,Buyer self-service checkout; payment processor settlement; finance reconciliation; storefront LWR entry.,License-gated,DEC-006,Fictional example,Documented,NOT RUN,DRAFT\nUS-053,Choose shipping address and delivery method at checkout,STG-CART,CAP-033,,PER-BUYER,a hospital buyer,to choose a shipping address and delivery method at checkout,I can control where and how my order is delivered,\"Enter or select a shipping address and choose an available delivery method at checkout, with delivery cost shown before order submission.\",\"Shipping profile, zone and rate setup (US-029); split shipment across multiple addresses; carrier live rates.\",Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-054,Pay by card at checkout,STG-PAYMENTS,CAP-041,,PER-BUYER,a hospital buyer,to pay for my order by card at checkout,I can complete my purchase with a card payment,Submit card payment details at checkout and have the payment accepted for the order.,Payment gateway configuration; refunds and excess funds handling; stored payment method administration.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-055,Seller reviews and approves a buyer quote,STG-QUOTES,CAP-025,,PER-ADMIN,a commerce administrator acting as seller,to review a buyer quote and approve it,the buyer can see the approved status and proceed with the quoted items,\"Review a buyer quote and its line items, update pricing or status as needed, and approve the quote so the buyer sees the approved status in the store.\",Quote request creation (US-023); quote acceptance and cart conversion (US-025); contract authoring.,Configurable,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\nUS-056,Buyer starts a return from order history,STG-RETURNS,CAP-037,,PER-BUYER,a hospital buyer,to start a return for eligible items from my order history,I can return delivered products without contacting support,Start a self-service return for eligible items from the buyer order history; the store validates the return before a refund is issued.,Return receipt and inspection; refund settlement; return label provider setup; buyer-facing LWR component design.,Extension,DEC-006,Fictional example,Candidate,NOT RUN,DRAFT\n",
    "om-template-map.csv": "templateId,name,disposition,capabilityId,storyIds,decisionId,sourceIds,reason\nT01,Cancel All Eligible Items Flow,Subflow,CAP-036,US-038,DEC-007,SRC-035;SRC-037,\nT02,Cancel Item Flow,Subflow,CAP-036,US-038,DEC-007,SRC-035;SRC-037,\nT03,Discount Flow,Capability,CAP-052,US-051,DEC-007,SRC-035;SRC-131,\nT04,Even Exchange Flow,Capability,CAP-050,US-049,DEC-007,SRC-035;SRC-128,\nT05,Exchanges with RMA Returns,Capability,CAP-050,US-049,DEC-007,SRC-035;SRC-129,\nT06,Generate Payment Link,Capability,CAP-053,US-052,DEC-007,SRC-035;SRC-134,\nT07,Order on Behalf Of Flow,Capability,CAP-053,US-052,DEC-007,SRC-035;SRC-132;SRC-133,\nT08,Reship Order Flow,Capability,CAP-051,US-050,DEC-007,SRC-035;SRC-130,\nT09,Return Item Flow,Subflow,CAP-037,US-039,DEC-007,SRC-035;SRC-117;SRC-126;SRC-127,\nT10,RMA Return Items,Subflow,CAP-037,US-039,DEC-007,SRC-035;SRC-117;SRC-126;SRC-127,\nT11,Simplified Create Promotion,Subflow,CAP-022,US-021,DEC-007,SRC-029;SRC-004,\nT12,Concierge Bots for B2C: Get Conversational Product Details,OutOfScope,,,DEC-007,,B2C concierge bot template is outside B2B scope per DEC-007\nT13,Concierge Bots for B2C: Get Product Recommendations,OutOfScope,,,DEC-007,,B2C concierge bot template is outside B2B scope per DEC-007\nT14,Create External Channel Process Exception,Deferred,CAP-045,,DEC-007,SRC-034;SRC-098;SRC-099;SRC-142,no public page for external channel process exceptions\nT15,Create Order Summary Flow,Subflow,CAP-027,US-030,DEC-007,SRC-034;SRC-035;SRC-036,\nT16,Create Process Exception Flow,Subflow,CAP-045,US-047,DEC-007,SRC-034;SRC-098;SRC-099;SRC-142,\nT17,Create Tax Transaction,Subflow,CAP-035,US-037,DEC-007,SRC-034;SRC-035;SRC-096;SRC-135,\nT18,Ensure Refunds for Excess Funds Flow,Subflow,CAP-041,US-043,DEC-007,SRC-034;SRC-136;SRC-137,\nT19,Record Tax Reversals,Subflow,CAP-035,US-037,DEC-007,SRC-034;SRC-035;SRC-096;SRC-135,\nT20,RMA Create Credit Memo and Ensure Refunds Flow,Subflow,CAP-039,US-041,DEC-007,SRC-034;SRC-035;SRC-117;SRC-124;SRC-125;SRC-126;SRC-127,\nT21,Checkout Flow Template,Subflow,CAP-006,US-003,DEC-007,SRC-002;SRC-003,\nT22,Subflow - Activate Order,Subflow,CAP-006,US-003,DEC-007,SRC-002;SRC-003,\nT23,Subflow - Cart To Order,Subflow,CAP-006,US-003,DEC-007,SRC-002;SRC-003,\nT24,Subflow - Checkout Session,Subflow,CAP-006,US-003,DEC-007,SRC-002;SRC-003,\nT25,Subflow - Checkout Summary,Subflow,CAP-006,US-003,DEC-007,SRC-002;SRC-003,\nT26,Subflow - Confirm Price,Subflow,CAP-006,US-003,DEC-007,SRC-002;SRC-003,\nT27,Subflow - Delivery Method,Subflow,CAP-033,US-029,DEC-007,SRC-004;SRC-082;SRC-095;SRC-097,\nT28,Subflow - Error,Subflow,CAP-042,US-044,DEC-007,SRC-013;SRC-022;SRC-023,\nT29,Subflow - Inventory,Subflow,CAP-006,US-003,DEC-007,SRC-002;SRC-003,\nT30,Subflow - Order Confirmation,Subflow,CAP-006,US-003,DEC-007,SRC-002;SRC-003,\nT31,Subflow - Payment and Billing Address,Subflow,CAP-040,US-042,DEC-007,SRC-019;SRC-023;SRC-101;SRC-102,\nT32,Subflow - Shipping Address,Subflow,CAP-033,US-029,DEC-007,SRC-004;SRC-082;SRC-095;SRC-097,\nT33,Subflow - Shipping Cost,Subflow,CAP-033,US-029,DEC-007,SRC-004;SRC-082;SRC-095;SRC-097,\nT34,Subflow - Taxes,Subflow,CAP-034,US-036,DEC-007,SRC-003;SRC-021;SRC-096;SRC-116,\nT35,Subflow - Update Checkout State,Subflow,CAP-042,US-044,DEC-007,SRC-013;SRC-022;SRC-023,\n",
    "journeys.csv": "id,name,personaId,narrative,storyIds\nJRN-01,Store setup,PER-ADMIN,\"An administrator enables the buyer account, links the buyer group to the store, publishes the catalog and sets prices, promotions, shipping, tax and payment, leaving the store ready for a buyer to order.\",US-004;US-005;US-013;US-018;US-019;US-020;US-021;US-029;US-036;US-042\nJRN-02,Buy to pay,PER-BUYER,\"A signed in buyer finds a product, builds a cart with a coupon, submits checkout, and the order is fulfilled, shipped, invoiced and paid; the buyer then reviews and reorders.\",US-011;US-014;US-015;US-018;US-001;US-002;US-022;US-021;US-053;US-036;US-042;US-003;US-030;US-037;US-034;US-035;US-040;US-043;US-031\nJRN-03,Quote to order,PER-BUYER,\"A buyer requests a quote from the cart, reviews it once approved, accepts it into the cart at the approved prices and checks out.\",US-023;US-055;US-024;US-025;US-003;US-030\nJRN-04,\"Cancel, return and refund\",PER-SERVICE,\"Service cancels an unshipped item, then returns a delivered item; finance issues the credit memo and refund. Separate eligible items exercise an uneven exchange and a reship.\",US-038;US-037;US-056;US-039;US-041;US-043;US-049;US-050\nJRN-05,Service,PER-SERVICE,\"Service logs a case for a buyer issue, checks warranty coverage, applies a goodwill discount, places an assisted order with a payment link and closes the case.\",US-045;US-046;US-051;US-052\nJRN-06,Guest to registered buyer,PER-BUYER,\"A visitor browses and places an order as a guest, then registers, signs in with the guest cart kept, maintains profile and saved addresses, and recovers access.\",US-010;US-009;US-011;US-006;US-007;US-008\nJRN-07,Faster repeat ordering,PER-BUYER,\"A buyer saves favorites, adds products in bulk, saves and shares carts and templates, and checks out from a template.\",US-017;US-016;US-027;US-026;US-028;US-003\nJRN-08,Buy for a managed account,PER-BUYER,\"A buyer manager switches to an external managed account, orders for it and sees the order in that account's history.\",US-012;US-031\nJRN-09,Subscription lifecycle,PER-BUYER,\"A buyer reviews subscription products and terms, sees the amendment history and cancels an active subscription.\",US-033\nJRN-10,Order exceptions and audit,PER-ADMIN,\"An administrator handles a pending or failed payment, records and retriggers a failed order operation, releases reservations and audits the changes.\",US-044;US-047;US-048\nJRN-11,Buy with card,PER-BUYER,\"A signed-in buyer builds a cart, chooses a shipping address and delivery method, pays by card at checkout and receives an order summary.\",US-011;US-002;US-053;US-054;US-030\n",
    "journey-steps.csv": "journeyId,stepNo,stageId,storyId,acId,personaId,handoff\nJRN-01,1,STG-ACCESS,US-004,US-004-AC-01,PER-ADMIN,buyer account\nJRN-01,2,STG-ACCESS,US-004,US-004-AC-03,PER-ADMIN,buyer user\nJRN-01,3,STG-ACCESS,US-005,US-005-AC-01,PER-ADMIN,buyer group membership\nJRN-01,4,STG-ACCESS,US-005,US-005-AC-02,PER-ADMIN,store to buyer group link\nJRN-01,5,STG-CATALOG,US-013,US-013-AC-01,PER-ADMIN,catalog on store\nJRN-01,6,STG-CATALOG,US-013,US-013-AC-02,PER-ADMIN,categorized products\nJRN-01,7,STG-PRICING,US-018,US-018-AC-01,PER-ADMIN,price books\nJRN-01,8,STG-PRICING,US-019,US-019-AC-01,PER-ADMIN,tier adjustment\nJRN-01,9,STG-PRICING,US-020,US-020-AC-01,PER-ADMIN,contract price\nJRN-01,10,STG-PROMOTIONS,US-021,US-021-AC-01,PER-ADMIN,promotion\nJRN-01,11,STG-CART,US-029,US-029-AC-01,PER-ADMIN,shipping profile\nJRN-01,12,STG-TAX,US-036,US-036-AC-01,PER-ADMIN,tax calculation\nJRN-01,13,STG-PAYMENTS,US-042,US-042-AC-01,PER-ADMIN,payment gateway\nJRN-02,1,STG-ACCESS,US-011,US-011-AC-01,PER-BUYER,buyer session\nJRN-02,2,STG-CATALOG,US-014,US-014-AC-01,PER-BUYER,category product list\nJRN-02,3,STG-CATALOG,US-015,US-015-AC-01,PER-BUYER,product detail\nJRN-02,4,STG-PRICING,US-018,US-018-AC-02,PER-ADMIN,resolved buyer price\nJRN-02,5,STG-CART,US-001,US-001-AC-01,PER-BUYER,valid quantity\nJRN-02,6,STG-CART,US-002,US-002-AC-01,PER-BUYER,cart\nJRN-02,7,STG-PROMOTIONS,US-022,US-022-AC-01,PER-BUYER,coupon adjustment\nJRN-02,8,STG-PROMOTIONS,US-021,US-021-AC-02,PER-ADMIN,promotion discount\nJRN-02,9,STG-CART,US-053,US-053-AC-01,PER-BUYER,delivery address and method\nJRN-02,10,STG-TAX,US-036,US-036-AC-02,PER-ADMIN,cart tax\nJRN-02,11,STG-PAYMENTS,US-042,US-042-AC-02,PER-ADMIN,payment method choice\nJRN-02,12,STG-CART,US-003,US-003-AC-01,PER-BUYER,order number\nJRN-02,13,STG-ORDERCAPTURE,US-030,US-030-AC-01,PER-ADMIN,order summary id\nJRN-02,14,STG-TAX,US-037,US-037-AC-01,PER-FINANCE,order line tax\nJRN-02,15,STG-FULFILLMENT,US-034,US-034-AC-01,PER-INVENTORY,fulfillment order id\nJRN-02,16,STG-FULFILLMENT,US-035,US-035-AC-01,PER-INVENTORY,shipment id\nJRN-02,17,STG-FULFILLMENT,US-035,US-035-AC-02,PER-INVENTORY,shipment status\nJRN-02,18,STG-INVOICES,US-040,US-040-AC-01,PER-FINANCE,invoice id\nJRN-02,19,STG-PAYMENTS,US-043,US-043-AC-04,PER-FINANCE,funds applied\nJRN-02,20,STG-ORDERCAPTURE,US-031,US-031-AC-02,PER-BUYER,order detail view\nJRN-02,21,STG-ORDERCAPTURE,US-031,US-031-AC-04,PER-BUYER,reorder cart\nJRN-03,1,STG-QUOTES,US-023,US-023-AC-02,PER-BUYER,quote id\nJRN-03,2,STG-QUOTES,US-055,US-055-AC-01,PER-ADMIN,approved quote\nJRN-03,3,STG-QUOTES,US-024,US-024-AC-02,PER-BUYER,quote detail\nJRN-03,4,STG-QUOTES,US-025,US-025-AC-01,PER-BUYER,cart at approved prices\nJRN-03,5,STG-CART,US-003,US-003-AC-01,PER-BUYER,order number\nJRN-03,6,STG-ORDERCAPTURE,US-030,US-030-AC-01,PER-ADMIN,order summary id\nJRN-04,1,STG-RETURNS,US-038,US-038-AC-01,PER-SERVICE,change order\nJRN-04,2,STG-TAX,US-037,US-037-AC-04,PER-FINANCE,tax reversal\nJRN-04,3,STG-RETURNS,US-056,US-056-AC-01,PER-BUYER,return request\nJRN-04,4,STG-RETURNS,US-039,US-039-AC-01,PER-SERVICE,return order id\nJRN-04,5,STG-RETURNS,US-039,US-039-AC-04,PER-SERVICE,closed return\nJRN-04,6,STG-INVOICES,US-041,US-041-AC-01,PER-FINANCE,credit memo id\nJRN-04,7,STG-INVOICES,US-041,US-041-AC-02,PER-FINANCE,credit memo detail\nJRN-04,8,STG-PAYMENTS,US-043,US-043-AC-05,PER-FINANCE,refund request\nJRN-04,9,STG-RETURNS,US-049,US-049-AC-02,PER-SERVICE,exchange return order\nJRN-04,10,STG-RETURNS,US-050,US-050-AC-01,PER-SERVICE,reship fulfillment order\nJRN-05,1,STG-SERVICE,US-045,US-045-AC-01,PER-SERVICE,case id\nJRN-05,2,STG-SERVICE,US-046,US-046-AC-01,PER-SERVICE,asset warranty\nJRN-05,3,STG-SERVICE,US-046,US-046-AC-02,PER-SERVICE,coverage\nJRN-05,4,STG-SERVICE,US-051,US-051-AC-01,PER-SERVICE,item discount\nJRN-05,5,STG-SERVICE,US-051,US-051-AC-02,PER-SERVICE,change order\nJRN-05,6,STG-SERVICE,US-052,US-052-AC-01,PER-SERVICE,assisted order\nJRN-05,7,STG-SERVICE,US-052,US-052-AC-02,PER-SERVICE,payment link\nJRN-05,8,STG-SERVICE,US-045,US-045-AC-03,PER-SERVICE,closed case\nJRN-06,1,STG-ACCESS,US-010,US-010-AC-01,PER-BUYER,guest session\nJRN-06,2,STG-ACCESS,US-010,US-010-AC-04,PER-BUYER,guest order confirmation\nJRN-06,3,STG-ACCESS,US-009,US-009-AC-01,PER-BUYER,new buyer account\nJRN-06,4,STG-ACCESS,US-011,US-011-AC-01,PER-BUYER,buyer session\nJRN-06,5,STG-ACCESS,US-010,US-010-AC-02,PER-BUYER,cart kept after sign in\nJRN-06,6,STG-ACCESS,US-006,US-006-AC-01,PER-BUYER,profile\nJRN-06,7,STG-ACCESS,US-006,US-006-AC-02,PER-BUYER,new password\nJRN-06,8,STG-ACCESS,US-007,US-007-AC-01,PER-BUYER,saved address\nJRN-06,9,STG-ACCESS,US-007,US-007-AC-02,PER-BUYER,edited address\nJRN-06,10,STG-ACCESS,US-008,US-008-AC-01,PER-BUYER,address removed\nJRN-06,11,STG-ACCESS,US-011,US-011-AC-02,PER-BUYER,reset request\nJRN-07,1,STG-CATALOG,US-017,US-017-AC-01,PER-BUYER,wishlist item\nJRN-07,2,STG-CATALOG,US-016,US-016-AC-01,PER-BUYER,bundle shown\nJRN-07,3,STG-CATALOG,US-016,US-016-AC-02,PER-BUYER,set items in cart\nJRN-07,4,STG-CART,US-027,US-027-AC-01,PER-BUYER,quick order lines\nJRN-07,5,STG-CART,US-026,US-026-AC-01,PER-BUYER,saved cart\nJRN-07,6,STG-CART,US-026,US-026-AC-02,PER-BUYER,shared cart\nJRN-07,7,STG-CART,US-028,US-028-AC-01,PER-BUYER,order template\nJRN-07,8,STG-CART,US-028,US-028-AC-02,PER-BUYER,template items in cart\nJRN-07,9,STG-CART,US-003,US-003-AC-01,PER-BUYER,order number\nJRN-08,1,STG-ACCESS,US-012,US-012-AC-01,PER-BUYER,order for managed account\nJRN-08,2,STG-ORDERCAPTURE,US-031,US-031-AC-05,PER-BUYER,order in history\nJRN-09,1,STG-ORDERCAPTURE,US-033,US-033-AC-01,PER-BUYER,subscription terms\nJRN-09,2,STG-ORDERCAPTURE,US-033,US-033-AC-02,PER-BUYER,amendment history\nJRN-09,3,STG-ORDERCAPTURE,US-033,US-033-AC-04,PER-BUYER,cancelled subscription\nJRN-10,1,STG-PAYMENTS,US-044,US-044-AC-01,PER-ADMIN,payment status\nJRN-10,2,STG-PAYMENTS,US-044,US-044-AC-02,PER-ADMIN,payment failure record\nJRN-10,3,STG-OPERATIONS,US-047,US-047-AC-01,PER-ADMIN,process exception\nJRN-10,4,STG-OPERATIONS,US-047,US-047-AC-03,PER-ADMIN,released reservations\nJRN-10,5,STG-OPERATIONS,US-047,US-047-AC-02,PER-ADMIN,retriggered placement\nJRN-10,6,STG-OPERATIONS,US-048,US-048-AC-01,PER-ADMIN,change event\nJRN-10,7,STG-OPERATIONS,US-048,US-048-AC-02,PER-ADMIN,status change event\nJRN-10,8,STG-OPERATIONS,US-048,US-048-AC-04,PER-ADMIN,change order\nJRN-11,1,STG-ACCESS,US-011,US-011-AC-01,PER-BUYER,buyer session\nJRN-11,2,STG-CART,US-002,US-002-AC-01,PER-BUYER,cart\nJRN-11,3,STG-CART,US-053,US-053-AC-01,PER-BUYER,delivery address and method\nJRN-11,4,STG-PAYMENTS,US-054,US-054-AC-02,PER-BUYER,card payment option\nJRN-11,5,STG-PAYMENTS,US-054,US-054-AC-01,PER-BUYER,card payment\nJRN-11,6,STG-ORDERCAPTURE,US-030,US-030-AC-01,PER-ADMIN,order summary id\n"
  }
};
