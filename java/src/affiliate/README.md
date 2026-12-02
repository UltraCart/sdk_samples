# Affiliate API

The Affiliate API lets you manage the affiliates in your UltraCart account's active affiliate
program: search them, retrieve a single affiliate, create new ones, update existing ones, remove
(disable) them, and send them the program welcome email. It also provides click and ledger
reporting.

## Samples

| Sample | HTTP | Description |
|--------|------|-------------|
| GetAffiliatesByQuery.java | POST /affiliate/affiliates/query | Search affiliates with a query object, with limit/offset/sort paging |
| GetAffiliate.java | GET /affiliate/affiliates/{affiliate_oid} | Retrieve a single affiliate by oid |
| InsertAffiliate.java | POST /affiliate/affiliates | Create a new affiliate |
| UpdateAffiliate.java | PUT /affiliate/affiliates/{affiliate_oid} | Update an existing affiliate (full replacement) |
| DeleteAffiliate.java | DELETE /affiliate/affiliates/{affiliate_oid} | Disable (soft delete) an affiliate |
| SendAffiliateWelcomeEmail.java | POST /affiliate/affiliates/{affiliate_oid}/welcome_email | Send the program welcome email to an affiliate |
| GetClicksByQuery.java | POST /affiliate/clicks/query | Search affiliate clicks for reporting |
| GetLedgersByQuery.java | POST /affiliate/ledgers/query | Search affiliate ledger entries for reporting |

## Notes

- Affiliates are scoped to your account's active affiliate program.
- `updateAffiliate` is a full replacement (PUT): any field you omit is reset to its default, with the
  single exception of `password`, which is left unchanged when not supplied. The safe pattern is
  get -> modify -> update.
- `deleteAffiliate` is a soft delete: the affiliate is disabled within the program, but their click
  and ledger history is preserved and stops appearing in the default active-only listings.
- `sendAffiliateWelcomeEmail` sends a real email every time it is called. `insertAffiliate` can also
  send the welcome email as part of the insert.
- Read operations require the `affiliate_read` scope; write and delete operations require
  `affiliate_write`.
