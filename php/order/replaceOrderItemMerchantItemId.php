<?php

ini_set('display_errors', 1);

/*
 * OrderApi.replaceOrderItemMerchantItemId() swaps the item id on one order item for another merchant_item_id,
 * leaving every other attribute and property of that item unchanged.
 * It is a custom method created for a merchant who needed to correct item ids after shipping errors.
 * It is doubtful you will ever need this method.
 *
 * Parameters:
 *   order_id                       (required) the order to change
 *   replace_order_item_id_request  (required):
 *       order_id                       the same order id
 *       item_index                     which order item to change.  Must match order.items[].item_index
 *       merchant_item_id               the item id currently on that order item
 *       replacement_merchant_item_id   the item id to put in its place
 *   _expand                        (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
 *
 * Caveats:
 *   - This changes the order.
 *   - Requires the order_write scope.
 */

use ultracart\v2\ApiException;
use ultracart\v2\models\ReplaceOrderItemIdRequest;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$order_api = Samples::getOrderApi();

$order_id = 'DEMO-0009106442';
$expansion = 'item';

$replace_request = new ReplaceOrderItemIdRequest();
$replace_request->setOrderId($order_id);
$replace_request->setItemIndex(1);
$replace_request->setMerchantItemId('BONE');
$replace_request->setReplacementMerchantItemId('SHIRT');

try {
    $api_response = $order_api->replaceOrderItemMerchantItemId($order_id, $replace_request, $expansion);
} catch (ApiException $e) {
    echo 'An ApiException occurred.  Please review the following error:';
    var_dump($e); // <-- change_me: handle gracefully
    die(1);
}

if ($api_response->getError() != null) {
    error_log($api_response->getError()->getDeveloperMessage());
    error_log($api_response->getError()->getUserMessage());
    exit();
}

foreach ($api_response->getOrder()->getItems() as $item) {
    echo $item->getItemIndex() . ': ' . $item->getMerchantItemId() . PHP_EOL;
}
