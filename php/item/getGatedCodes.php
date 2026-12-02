<?php

ini_set('display_errors', 1);

/*
 * Retrieve all unredeemed gated access codes configured for an item.
 *
 * A gated item can only be purchased by a customer who enters a valid access code at checkout.
 * This call is read-only.
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call ItemApi.getItemByMerchantItemId() and read $item->getMerchantItemOid() from the result.
 *
 * Each ItemGatedCode contains: code, created_dts, merchant_item_gated_code_oid, merchant_item_oid
 */

use ultracart\v2\ApiException;

require_once '../vendor/autoload.php';
require_once '../samples.php';

try {
    $item_api = Samples::getItemApi();

    $merchant_item_oid = 794919; // Baseball1 on the DEMO account

    $api_response = $item_api->getGatedCodes($merchant_item_oid);
    $gated_codes = $api_response->getGatedCodes();

    foreach ($gated_codes as $gated_code) {
        var_dump($gated_code);
    }

} catch (ApiException $e) {
    echo 'An ApiException occurred.  Please review the following error:';
    var_dump($e);
    die(1);
}
