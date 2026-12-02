<?php

ini_set('display_errors', 1);

/*
 * updateAutoOrderItemAddOns updates the add on items attached to a single item of an auto order.
 * Add ons are additional items that ship along with the auto order item on upcoming rebills.
 * Returns the updated auto order, populated according to the expansion requested.
 *
 * Each add on item (AutoOrderAddonItem) has:
 *   item_id: the merchant item id of the add on item
 *   quantity: how many to include
 *   next_x_orders: how many upcoming rebills the add on is included in
 *   free_shipping: true to ship the add on for free
 *   arbitrary_unit_cost: optional unit cost override
 *   options: optional item options as label/value pairs (AutoOrderAddonItemOption)
 *
 * This changes the auto order.  The SDK docs do not say whether add ons left out of the request are kept,
 * so review the item's current add_ons with getAutoOrder first and send the complete list you want.
 */

use ultracart\v2\models\AutoOrderAddonItem;
use ultracart\v2\models\AutoOrderAddonItemsUpdateRequest;

require_once '../vendor/autoload.php';
require_once '../samples.php';


$auto_order_api = Samples::getAutoOrderApi();

$_expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
$auto_order_oid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
$auto_order_item_oid = 136401110; // the auto_order_item_oid of the item within that auto order

$add_on_item = new AutoOrderAddonItem();
$add_on_item->setItemId("Bone");
$add_on_item->setQuantity(1);
$add_on_item->setNextXOrders(3);
$add_on_item->setFreeShipping(false);

$add_ons_request = new AutoOrderAddonItemsUpdateRequest();
$add_ons_request->setAddOnItems([$add_on_item]);

$api_response = $auto_order_api->updateAutoOrderItemAddOns($auto_order_oid, $auto_order_item_oid, $add_ons_request, $_expand);
$updated_auto_order = $api_response->getAutoOrder();
var_dump($updated_auto_order);
