<?php

ini_set('display_errors', 1);

/*
 * getAffiliate retrieves a single affiliate by its oid.  Use the optional _expand parameter to
 * control which child objects are returned.
 *
 * To stay self-contained this sample first queries for an affiliate, then re-reads that affiliate
 * by its oid.  In your own code you would already have the oid.
 */

require_once '../vendor/autoload.php';
require_once '../samples.php';

use ultracart\v2\models\AffiliateQuery;

$affiliate_api = Samples::getAffiliateApi();

// Find an affiliate to read.
$query = new AffiliateQuery();
$query->setStatus('Active');
$affiliates = $affiliate_api->getAffiliatesByQuery($query, 1, 0, 'affiliate_oid')->getAffiliates();

if (count($affiliates) === 0) {
    echo "No affiliates found to retrieve.  Run insertAffiliate.php first.\n";
    return;
}

$affiliate_oid = $affiliates[0]->getAffiliateOid();

$api_response = $affiliate_api->getAffiliate($affiliate_oid);
$affiliate = $api_response->getAffiliate();

echo "Affiliate oid " . $affiliate->getAffiliateOid() . "\n";
echo "  Name:   " . $affiliate->getFirstName() . " " . $affiliate->getLastName() . "\n";
echo "  Email:  " . $affiliate->getEmail() . "\n";
echo "  Status: " . $affiliate->getStatus() . "\n";
