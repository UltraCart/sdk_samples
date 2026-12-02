<?php

ini_set('display_errors', 1);

/*
 * updateAutoOrderItemProperties updates the properties (name/value pairs) on a single item of an auto order.
 * Item properties are custom data kept with the auto order item, for example a reference from an
 * external system.  Returns the updated auto order, populated according to the expansion requested.
 *
 * This changes the auto order.  The SDK docs do not say whether properties left out of the request are kept,
 * so review the item's current properties with getAutoOrder first and send the complete list you want.
 */

use ultracart\v2\models\AutoOrderPropertiesUpdateRequest;
use ultracart\v2\models\AutoOrderProperty;

require_once '../vendor/autoload.php';
require_once '../samples.php';


$auto_order_api = Samples::getAutoOrderApi();

$_expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
$auto_order_oid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
$auto_order_item_oid = 136401110; // the auto_order_item_oid of the item within that auto order

$property = new AutoOrderProperty();
$property->setName("engraving");
$property->setValue("Happy Birthday");

$properties_request = new AutoOrderPropertiesUpdateRequest();
$properties_request->setProperties([$property]);

$api_response = $auto_order_api->updateAutoOrderItemProperties($auto_order_oid, $auto_order_item_oid, $properties_request, $_expand);
$updated_auto_order = $api_response->getAutoOrder();
var_dump($updated_auto_order);
