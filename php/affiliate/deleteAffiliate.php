<?php

ini_set('display_errors', 1);

/*
 * deleteAffiliate disables an affiliate within the active affiliate program (a soft delete).  The
 * affiliate's click and ledger history is preserved; they simply stop appearing in the default
 * active-only listings.
 *
 * To stay self-contained this sample first inserts a throwaway affiliate, then deletes it using the
 * oid returned from the insert.  In your own code you would already have the oid.
 */

require_once '../vendor/autoload.php';
require_once '../samples.php';

use ultracart\v2\models\Affiliate;

$affiliate_api = Samples::getAffiliateApi();

// Insert an affiliate so we have something to delete.
$affiliate = new Affiliate();
$affiliate->setFirstName('Delete');
$affiliate->setLastName('Sample');
$affiliate->setEmail('delete.sample@example.com');
$affiliate->setStatus('Active');

$affiliate_oid = $affiliate_api->insertAffiliate($affiliate)->getAffiliate()->getAffiliateOid();
echo "Inserted temporary affiliate, oid = " . $affiliate_oid . "\n";

// Now disable (soft delete) it.
$affiliate_api->deleteAffiliate($affiliate_oid);
echo "Deleted (disabled) affiliate oid = " . $affiliate_oid . "\n";
