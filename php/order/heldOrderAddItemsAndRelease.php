<?php

ini_set('display_errors', 1);

/*
 * OrderApi.heldOrderAddItemsAndRelease() adds items to an order that is in the Hold stage and then releases the
 * order from Hold so it continues on (normally to the Shipping Department).
 *
 * Parameters:
 *   order_id                       (required) an order currently in the Hold stage
 *   add_items_and_release_request  (required) items to add.  Each needs at least merchant_item_id and quantity.
 *   _expand                        (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
 *
 * Caveats:
 *   - This changes the order.  The added items are FREE items, because payment has already been taken.
 *   - The order must be in the Hold stage.  Once released it is no longer held, so this only works once per order.
 *   - Requires the order_write scope.
 */

use ultracart\v2\ApiException;
use ultracart\v2\models\OrderAddItemsAndReleaseRequest;
use ultracart\v2\models\OrderItem;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$order_api = Samples::getOrderApi();

$order_id = 'DEMO-0009105942'; // an order in the Hold stage
$expansion = 'item';

$item = new OrderItem();
$item->setMerchantItemId('PDF');
$item->setQuantity(1);

$add_items_and_release_request = new OrderAddItemsAndReleaseRequest();
$add_items_and_release_request->setItems([$item]);

try {
    $api_response = $order_api->heldOrderAddItemsAndRelease($order_id, $add_items_and_release_request, $expansion);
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

$order = $api_response->getOrder();
echo $order->getOrderId() . ' is now in stage: ' . $order->getCurrentStage() . PHP_EOL;
foreach ($order->getItems() as $order_item) {
    echo '  ' . $order_item->getItemIndex() . ': ' . $order_item->getMerchantItemId() . ' x ' . $order_item->getQuantity() . PHP_EOL;
}
