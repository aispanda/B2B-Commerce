# Build-spec review log

Reviewer: Claude Duet (independent reviewer). Review artifacts and fix records are kept outside the public repo; this log records outcomes only.

| Batch | Scope | Review verdict | Fixes | Verification |
|---|---|---|---|---|
| 1 | US-001, US-003, US-004, US-023, US-030 | PASS_WITH_FIXES | 10 findings applied (source ID lists, checker source validation, admin user, person-account prerequisite, dev docs, dependencies, step wording, polling) | PASS |
| 2 | US-005 to US-012 | PASS_WITH_FIXES | 3 findings applied (checker commonDocs handling, admin API path, test-password rule) | PASS |
| 3 | US-013 to US-017 | PASS_WITH_FIXES | 3 findings applied (buyer dependency, second buyer for empty wishlist state, exact price expectation) | PASS |
| 4 | US-018 to US-022 | PASS_WITH_FIXES | 2 findings applied (inactive promotion isolation, exact fixture price expectations; quoted-cart dependency) | PASS |
| 5 | US-024 to US-029 | PASS_WITH_FIXES | 3 findings applied (separate approved quotes, guest as unauthenticated session, ship-to reset guard) | PASS |
| 6 | US-031 to US-035 | PASS_WITH_FIXES | 3 findings applied (guest modelling, Reorder cart expectation, exact tracker status count) | PASS |
| 7 | US-036, US-037, US-038, US-049, US-050 | PASS_WITH_FIXES | 3 findings applied (stub tax provider guard, isolated tax failure cart, separate fulfilled exchange items) | PASS |
| 8 | US-040 to US-044 | PASS_WITH_FIXES | 2 findings applied (test gateway guard, separate payment-invalidation cart) | PASS |
| 9 | US-045 to US-048, US-051, US-052 | PASS_WITH_FIXES | 3 findings applied (test inbox guard, separate failed orders F1/F2, test Payments merchant guard) | PASS |

## Status

- 53 story build specs authored in `build-specs/`; the two reference examples (`US-002`, `US-039`) complete the 55-story DeliveryGuide set.
- Every spec passes `check_spec.py` with **0 errors and 0 warnings**.
- All specs remain **DRAFT**. No sandbox execution, org verification, approval or testing claim is made here.
- Review YAMLs, fix mirrors and working notes are intentionally not committed.

## Decisions and notes

- Standard guest checkout is in scope; guest order lookup is out of scope (DEC-007). Guest access covers browsing, guest cart, guest checkout and Preserve Guest Cart.
- Owner decisions resolved the two earlier cart-flow AC questions and the large boundary fixtures (OQ-01, OQ-02, OQ-04).
- Sandbox facts (store, permission sets, profiles, flow/API names, fixture contract and test provider modes) must be confirmed once at sandbox handover; OQ-05 was left unchanged because official Help states configurable bundles use standard products.
