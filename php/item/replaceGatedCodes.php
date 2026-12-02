<?php

ini_set('display_errors', 1);

/*
 * Replace the full list of gated access codes for an item.
 *
 * A gated item can only be purchased by a customer who enters a valid access code at checkout.
 * This call changes data:
 *   - existing codes that are not in the request are DELETED
 *   - new codes are inserted
 *   - unchanged codes keep their merchant_item_gated_code_oid and created_dts
 *
 * To add codes without losing the current ones, call getGatedCodes() first and include those codes
 * in the request.  To create random codes, see generateGatedCodes.php.
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call ItemApi.getItemByMerchantItemId() and read $item->getMerchantItemOid() from the result.
 */

use ultracart\v2\ApiException;
use ultracart\v2\models\ItemGatedCode;
use ultracart\v2\models\ItemGatedCodesRequest;

require_once '../vendor/autoload.php';
require_once '../samples.php';

try {
    $item_api = Samples::getItemApi();

    $merchant_item_oid = 794919; // Baseball1 on the DEMO account

    $code1 = new ItemGatedCode();
    $code1->setCode('SAMPLECODE123');

    $code2 = new ItemGatedCode();
    $code2->setCode('SAMPLECODE456');

    $gated_codes_request = new ItemGatedCodesRequest();
    $gated_codes_request->setGatedCodes([$code1, $code2]);

    $api_response = $item_api->replaceGatedCodes($merchant_item_oid, $gated_codes_request);

    foreach ($api_response->getGatedCodes() as $gated_code) {
        var_dump($gated_code);
    }

} catch (ApiException $e) {
    echo 'An ApiException occurred.  Please review the following error:';
    var_dump($e);
    die(1);
}
