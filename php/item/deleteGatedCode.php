<?php

ini_set('display_errors', 1);

/*
 * Delete a single gated access code from an item by its oid.
 *
 * This call changes data: the code is removed and customers can no longer use it at checkout.
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call ItemApi.getItemByMerchantItemId() and read $item->getMerchantItemOid() from the result.
 *
 * merchant_item_gated_code_oid identifies the code.  Call ItemApi.getGatedCodes() to list the codes
 * for an item and read getMerchantItemGatedCodeOid() from the one you want to remove.
 */

use ultracart\v2\ApiException;

require_once '../vendor/autoload.php';
require_once '../samples.php';

try {
    $item_api = Samples::getItemApi();

    $merchant_item_oid = 794919; // Baseball1 on the DEMO account
    $merchant_item_gated_code_oid = 6; // from getGatedCodes()

    $api_response = $item_api->deleteGatedCode($merchant_item_oid, $merchant_item_gated_code_oid);
    var_dump($api_response);

} catch (ApiException $e) {
    echo 'An ApiException occurred.  Please review the following error:';
    var_dump($e);
    die(1);
}
