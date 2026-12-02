<?php

ini_set('display_errors', 1);

/*
 * getAffiliatesByQuery returns the affiliates that match the supplied criteria.  Every field on the
 * AffiliateQuery is optional, but you must supply at least one; an empty query returns a 400 bad
 * request.  The call also takes limit, offset, and sort parameters for paging the result set.
 *
 * This sample searches for active affiliates and prints the first page of results.
 */

require_once '../vendor/autoload.php';
require_once '../samples.php';

use ultracart\v2\models\AffiliateQuery;

$affiliate_api = Samples::getAffiliateApi();

$query = new AffiliateQuery();
$query->setStatus('Active');

$limit = 100;
$offset = 0;
$sort = 'affiliate_oid';

$api_response = $affiliate_api->getAffiliatesByQuery($query, $limit, $offset, $sort);

$affiliates = $api_response->getAffiliates();
echo "Found " . count($affiliates) . " active affiliate(s)\n";

foreach ($affiliates as $affiliate) {
    echo "  oid " . $affiliate->getAffiliateOid()
        . " - " . $affiliate->getFirstName() . " " . $affiliate->getLastName()
        . " <" . $affiliate->getEmail() . ">\n";
}
