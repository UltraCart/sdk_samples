<?php

ini_set('display_errors', 1);

/*
 * updateAffiliate replaces an existing affiliate.  This is a full replacement (PUT): any field you
 * omit is reset to its default, with the single exception of password, which is left unchanged when
 * not supplied.  The safe pattern is therefore get -> modify -> update.
 *
 * To stay self-contained this sample first inserts an affiliate, then updates its company name.
 */

require_once '../vendor/autoload.php';
require_once '../samples.php';

use ultracart\v2\models\Affiliate;

$affiliate_api = Samples::getAffiliateApi();

// Insert one so we have something to update.
$affiliate = new Affiliate();
$affiliate->setFirstName('Update');
$affiliate->setLastName('Sample');
$affiliate->setEmail('update.sample@example.com');
$affiliate->setStatus('Active');

$affiliate_oid = $affiliate_api->insertAffiliate($affiliate)->getAffiliate()->getAffiliateOid();
echo "Inserted affiliate oid = " . $affiliate_oid . "\n";

// Re-read it, change a field, and write the whole object back.
$existing = $affiliate_api->getAffiliate($affiliate_oid)->getAffiliate();
$existing->setCompanyName('Updated Company Name LLC');

$updated = $affiliate_api->updateAffiliate($affiliate_oid, $existing)->getAffiliate();

echo "Updated affiliate oid = " . $updated->getAffiliateOid() . "\n";
echo "  Company is now: " . $updated->getCompanyName() . "\n";
