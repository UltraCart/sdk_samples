<?php

ini_set('display_errors', 1);

/*
 * OrderApi.heldOrderRelease() releases an order from the Hold stage so it continues on (normally to the
 * Shipping Department).  To add free items to the order at the same time, see heldOrderAddItemsAndRelease.php.
 *
 * Parameters:
 *   order_id  (required) an order currently in the Hold stage
 *   _expand   (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
 *
 * Caveats:
 *   - This changes the order stage.  Once released the order is no longer held, so this only works once per order.
 *   - Requires the order_write scope.
 */

use ultracart\v2\ApiException;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$order_api = Samples::getOrderApi();

$order_id = 'DEMO-0009105942'; // an order in the Hold stage
$expansion = 'summary';

try {
    $api_response = $order_api->heldOrderRelease($order_id, $expansion);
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
