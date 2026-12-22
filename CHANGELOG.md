# Changelog

All notable changes to `@fragment-dev/node-client`will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

Releases prior to `2.0.0` were published before this changelog was added and  
are not documented here.

## [2.8.0]

### Added

- `getPayment` and `listPayments` select `statementDescriptor` and
  `paymentRoute`.
- `CurrencyCode.Cnh`.

### Changed

- The `payment.settled` webhook event type and validator accept a `null`
  `ledgerEntry`.
- The experimental schema flow input types catch up with the Fragment API as
  of 2026-12-22.

### Removed

- The experimental input types `SceneFlowCurrencyInput`,
  `SceneFlowEndpointInput`, `SceneFlowStepInput` and
  `SceneFlowTransitionInput`, and the enum `SceneFlowStepKind`. The Fragment
  API stopped accepting them.

## [2.7.0]

### Added

- `createPaymentRoute`, `getPaymentRoute`, `simulatePayment`,
  `reconcilePayment` and `listPaymentMethodsByOwner`.
- `getPaymentMethod` and `listPaymentMethodsByOwner` select `bankName` and
  `last4` for bank account payment methods.
- Webhook event types and validators for `payment_route.created`,
  `payment_route.activated`, `payment_route.failed`, `payment.received`,
  `payment.reconciled` and `payment.ach_payout_accepted`.
- Exported enums `PaymentRouteStatus`, `SimulatePaymentStatus`,
  `SchemaPaymentTypeOrigin`, `SchemaRouteTypeDirection`,
  `SchemaRouteTypeInstrument`, `SchemaRouteTypeStatus` and
  `SchemaDraftAuthorType`.

## [2.6.0]

### Added

- New webhook events for inquiries, chargebacks, and disputes.
- `getPayment`, `listPayments` and the mutations that return a payment now
  select the payment's `rail`.

### Changed

- GraphQL requests use Node's built-in `fetch`. Node no longer prints the
  `DEP0169` (`url.parse()`) deprecation warning.
- A failed connection now rejects with `TypeError: fetch failed` and puts the
  system error on `cause`. It previously rejected with `node-fetch`'s
  `FetchError`. Retries are unchanged.
- Tests that mock the SDK must intercept `fetch`. Mocks that intercept Node's
  `http` module, such as nock before v14, no longer see GraphQL requests.

### Fixed

- `verifyWebhook` checks the signature over the raw bytes of a `Buffer` or
  `Uint8Array` payload. It previously decoded the payload first, which dropped
  a leading byte order mark.

## [2.5.0]

### Added

- `verifyWebhook` verifies a Fragment webhook and returns a typed event.
- The webhook event types are exported: `WebhookEvent` (the union of every
  known event, such as `PaymentCreatedEvent` and `PaymentSettledEvent`) and
  `UnknownWebhookEvent`.
- `WebhookVerificationError` is thrown when verification fails. Its `code` is
  one of `missing_headers`, `timestamp_out_of_tolerance`, `invalid_signature`,
  `invalid_json`, or `invalid_payload`.

## [2.4.1]

### Fixed

- All generated enums are now available as runtime exports from
  `@fragment-dev/node-client/types`, including `PaymentStatus`, `PaymentMode`,
  and `PaymentCurrencyCode`, which were previously only exported as types.

## [2.4.0]

### Added

- `createPayment` now also returns the Payment's `id`, `ik`, `amount`, `mode`,
  and `currency`, so its `payment` can be passed to `<PaymentSession>` in
  `@fragment-dev/payment-elements` as-is.
- `getLedgerAccountLines` can filter by `externalTxIds` on
  `LedgerLinesFilterSet`, returning only the Ledger Lines linked to those
  external transactions. Only supported for linked Ledger Accounts.

### Changed

- `PaymentStatus` now uses `accepted` instead of `approved`:
  `PaymentStatus.Approved` is now `PaymentStatus.Accepted`. Payments are
  experimental, so this API may change in a future release.

## [2.3.0]

### Added

- `getPayment` fetches a Payment on a Ledger. Pass an `ik` and a `ledgerIk`; it
  returns the Payment's `amount`, `currency`, `status`, `type`, `typeVersion`,
  `mode`, `parameters`, and `created` time.
- `listPayments` lists the Payments on a Ledger. Pass a `ledgerIk`, along with
  optional pagination (`first`, `after`, `before`) and a `filter`.
- `instantiateLedgerAccount` creates a Ledger Account from a schema template.
  Pass a `ledger`, a template `path`, and optional `parameters`.

### Changed

- `createPayment` now requires `typeVersion`, and its response nests the
  Payment: read `clientSecret` and `status` from the `payment` field instead of
  the top level. Payments are experimental, so this API may change in a future
  release.

## [2.2.0]

### Added

- `createPayment` creates a Payment on a Ledger. Pass an `ik`, a `ledgerIk`, and
  a Payment `type`, along with optional `typeVersion` and `parameters`. It
  returns the Payment's `clientSecret` and `status`. Payments are experimental,
  so this API may change in a future release.

### Changed

- `typeVersion` on `LedgerEntryInput` is now supported and defaults to `1`. It
  was previously reserved for an upcoming feature.
- `PaymentStatus` now uses `needs_payment_method` instead of
  `requires_confirmation`.
- `SchemaPaymentEntryStatus` is now named `SchemaPaymentTypeStatus`, and
  `SchemaPaymentEntryInput` now takes `needs_payment_method_to_processing`
  instead of `needs_confirmation_to_processing`.

## [2.1.0]

### Added

- `addLedgerEntries` posts a batch of Ledger Entries atomically.
- Strongly-typed batch payloads. Codegen now emits one payload per Ledger Entry
  type into your generated client, derived from the per-entry-type
  `addLedgerEntry` operations in the codegen input. Because a batch mutation
  takes one list of one input type, GraphQL cannot type each entry's
  `parameters` field individually; these payloads do. Pass them to
  `addLedgerEntries` directly, mixed with raw `AddLedgerEntryInput` values.
  Payload names always carry the entry type version, defaulting to `V1`.
- Ledger Line tags can now be updated using `updateLedgerEntry`.

## [2.0.0]

### Changed

- `GetLedgerAccountBalance` now returns total `balance` (self + children) instead of `ownBalance`.
- `ListLedgerAccountBalances` and `ListMultiCurrencyLedgerAccountBalances` now accept `consistencyMode` on `childBalance`, `childBalances`, `balance`, and `balances`.

### Removed

- `GetLedgerAccountBalanceWithChildRollup` has been removed.

### Upgrade Guide

1.  **Upgrade your schema to use the total balance consistency feature:**

    1.  Add the path to your schema JSON or the JSON itself to the top of the prompt below and give it to your LLM of choice. It'll make some small changes to your consistency configs and conditions.
    2.  Deploy the new schema
```
 Fragment schema JSON path or full schema: <YOUR_SCHEMA_OR_PATH>                                           
                                                                                                                                                                                                                        
  Above is a Fragment schema JSON file or the path to it. Transform it to use total balances by following   
  the rules below, then validate the result. If a file path is provided, edit the file in place — do not
  create a copy or temporary file.  
                                                                                                            
  Rules                                                           

  1. Entry conditions

  Replace ownBalance with totalBalance in all entry conditions.

  2. Default consistency config                                                                             
   
  In the schema's defaultConsistencyConfig, replace ownBalanceUpdates with totalBalanceUpdates.             
                                                                  
  3. Ledger account consistency config

  For each ledger account (not groups — groups keep ownBalanceUpdates unchanged), determine the new         
  consistency value using these three questions:
                                                                                                            
  - (A) Is this account a leaf on any entry line? Check whether any entry in the schema references this
  account as a line target.
  - (B) Is this account strongly consistent? Either it has an explicit ownBalanceUpdates: "strong", or it
  inherits "strong" from defaultConsistencyConfig.                                                          
  - (C) Does this account have an entry condition? Check whether any entry condition references this
  account.                                                                                                  
                                                                  
  Then apply:

  - (A) Yes + (B) Yes           → totalBalanceUpdates: "strong"
  - (C) Yes                      → totalBalanceUpdates: "strong"
  - (A) No  + (B) Yes + (C) No  → totalBalanceUpdates: "eventual"
  - (B) No  + (C) No            → totalBalanceUpdates: "eventual"

  In short: an account gets totalBalanceUpdates: "strong" if it is either a leaf on an entry line and was   
  already strongly consistent, or has an entry condition. Everything else becomes "eventual".
                                                                                                            
  4. Groups are excluded                                          

  Do not change ownBalanceUpdates on groups. This migration only applies to ledger accounts.

  Pre-Validation                                                                                            
   
  Validate the transformed schema before returning it:                                                      
                                                                  
  - If the input was a file path, run: fragment verify-schema --path <path-to-schema> --verbose
  - If the input was pasted schema JSON, write it to a temporary file and run: fragment verify-schema --path
   <temp-file> --verbose                                                                                    
  - If you don't have access to a shell, skip this step.
```

2.  **Upgrade your Fragment SDK to the latest version:**

    1.  `GetLedgerAccountBalance` now returns total `balance` (self + children) instead of `ownBalance`.
        1.  Change `$ownBalanceConsistencyMode` to `$balanceConsistencyMode`
    2.  Use `GetLedgerAccountBalance` instead of `GetLedgerAccountBalanceWithChildRollup`.
