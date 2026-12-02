<?php

ini_set('display_errors', 1);

/*
 * Add a single gated access code to an item.
 *
 * A gated item can only be purchased by a customer who enters a valid access code at checkout.
 * The server assigns merchant_item_gated_code_oid and created_dts, so only the code itself is needed.
 * This call changes data: the new code is saved on the item immediately.
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call ItemApi.getItemByMerchantItemId() and read $item->getMerchantItemOid() from the result.
 *
 * Need random codes?  See generateGatedCodes.php.
 */

use ultracart\v2\ApiException;
use ultracart\v2\models\ItemGatedCode;

require_once '../vendor/autoload.php';
require_once '../samples.php';

try {
    $item_api = Samples::getItemApi();

    $merchant_item_oid = 794919; // Baseball1 on the DEMO account

    $gated_code = new ItemGatedCode();
    $gated_code->setCode('SAMPLECODE123');

    $api_response = $item_api->insertGatedCode($merchant_item_oid, $gated_code);
    var_dump($api_response->getGatedCode());

} catch (ApiException $e) {
    echo 'An ApiException occurred.  Please review the following error:';
    var_dump($e);
    die(1);
}
