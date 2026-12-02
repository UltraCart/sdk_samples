<?php

ini_set('display_errors', 1);

/*
 * Generate a batch of random gated access codes for an item.
 *
 * A gated item can only be purchased by a customer who enters a valid access code at checkout.
 * The codes use a profanity-safe character set (no vowels, no 0 or 1).
 *
 * IMPORTANT: the generated codes are NOT saved.  To commit them, pass them to replaceGatedCodes()
 * (PUT, replaces the full list) or insertGatedCode() (POST, one code at a time).
 *
 * ItemGenerateGatedCodesRequest fields:
 *   count                     number of codes to generate (1-1000)
 *   length                    length of each code (8-32)
 *   additional_existing_codes optional list of codes to also dedupe against (for example, an unsaved draft)
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call ItemApi.getItemByMerchantItemId() and read $item->getMerchantItemOid() from the result.
 */

use ultracart\v2\ApiException;
use ultracart\v2\models\ItemGenerateGatedCodesRequest;

require_once '../vendor/autoload.php';
require_once '../samples.php';

try {
    $item_api = Samples::getItemApi();

    $merchant_item_oid = 794919; // Baseball1 on the DEMO account

    $generate_request = new ItemGenerateGatedCodesRequest();
    $generate_request->setCount(10);
    $generate_request->setLength(12);

    $api_response = $item_api->generateGatedCodes($merchant_item_oid, $generate_request);

    foreach ($api_response->getGatedCodes() as $gated_code) {
        echo $gated_code->getCode() . PHP_EOL;
    }

} catch (ApiException $e) {
    echo 'An ApiException occurred.  Please review the following error:';
    var_dump($e);
    die(1);
}
