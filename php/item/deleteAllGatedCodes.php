<?php

ini_set('display_errors', 1);

/*
 * Delete every gated access code configured for an item.
 *
 * This call changes data and cannot be undone: all of the item's codes are removed at once.
 * If you only want to remove some codes, use deleteGatedCode() or replaceGatedCodes() instead.
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call ItemApi.getItemByMerchantItemId() and read $item->getMerchantItemOid() from the result.
 */

use ultracart\v2\ApiException;

require_once '../vendor/autoload.php';
require_once '../samples.php';

try {
    $item_api = Samples::getItemApi();

    $merchant_item_oid = 794919; // Baseball1 on the DEMO account

    $api_response = $item_api->deleteAllGatedCodes($merchant_item_oid);
    var_dump($api_response);

} catch (ApiException $e) {
    echo 'An ApiException occurred.  Please review the following error:';
    var_dump($e);
    die(1);
}
