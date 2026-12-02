<?php

ini_set('display_errors', 1);

/*
 * OrderApi.getOrderUpsellCart() creates a new shopping cart using cloned information from an existing order, but
 * with the items and coupons you specify.  Use it to build a post-purchase upsell offer for a customer.
 *
 * Parameters:
 *   order_id             (required) the order to clone the cart information from
 *   upsell_cart_request  (required) the cart contents:
 *       items          the items (item_id and quantity) to put in the new cart
 *       coupon_codes   coupons to apply to the new cart
 *       checkout_url   (optional) a checkout URL to return the customer to
 *   _expand              (optional) the expansion to apply to the returned object.  See https://www.ultracart.com/api/
 *
 * Caveats:
 *   - Despite the "get" in the name, this is a PUT that creates a new cart every time it is called.
 *   - Requires the order_read scope.
 */

use ultracart\v2\ApiException;
use ultracart\v2\models\CartItem;
use ultracart\v2\models\OrderUpsellCartRequest;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$order_api = Samples::getOrderApi();

$order_id = 'DEMO-0009106442';

$cart_item = new CartItem();
$cart_item->setItemId('SHIRT');
$cart_item->setQuantity(1);

$upsell_cart_request = new OrderUpsellCartRequest();
$upsell_cart_request->setItems([$cart_item]);
$upsell_cart_request->setCouponCodes(['10POFF']);

try {
    $api_response = $order_api->getOrderUpsellCart($order_id, $upsell_cart_request);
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

echo '<html lang="en"><body><pre>';
var_dump($api_response);
echo '</pre></body></html>';
