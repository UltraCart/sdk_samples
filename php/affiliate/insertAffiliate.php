<?php

ini_set('display_errors', 1);

/*
 * insertAffiliate creates a single affiliate within the merchant's active affiliate program.  Only
 * a handful of fields are required to get started; the rest default sensibly (status defaults to
 * Active).
 *
 * This sample inserts a new affiliate and prints the oid assigned by the server.
 */

require_once '../vendor/autoload.php';
require_once '../samples.php';

use ultracart\v2\models\Affiliate;

$affiliate_api = Samples::getAffiliateApi();

$affiliate = new Affiliate();
$affiliate->setFirstName('Sample');
$affiliate->setLastName('Affiliate');
$affiliate->setCompanyName('Sample Affiliate LLC');
$affiliate->setEmail('sample.affiliate@example.com');
$affiliate->setCity('Atlanta');
$affiliate->setState('GA');
$affiliate->setPostalCode('30303');
$affiliate->setCountryCode('US');
$affiliate->setStatus('Active');

$api_response = $affiliate_api->insertAffiliate($affiliate);
$created = $api_response->getAffiliate();

echo "Inserted affiliate, oid = " . $created->getAffiliateOid() . "\n";
echo "  " . $created->getFirstName() . " " . $created->getLastName()
    . " <" . $created->getEmail() . ">\n";
