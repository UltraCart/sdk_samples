<?php

ini_set('display_errors', 1);

/*
 * updateAutoOrderProperties updates the properties (name/value pairs) on an auto order.
 * Auto order properties are custom data kept with the auto order, for example a reference from an
 * external system.  Returns the updated auto order, populated according to the expansion requested.
 *
 * This changes the auto order.  The SDK docs do not say whether properties left out of the request are kept,
 * so review the current properties with getAutoOrder first and send the complete list you want.
 */

use ultracart\v2\models\AutoOrderPropertiesUpdateRequest;
use ultracart\v2\models\AutoOrderProperty;

require_once '../vendor/autoload.php';
require_once '../samples.php';


$auto_order_api = Samples::getAutoOrderApi();

$_expand = "properties"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
$auto_order_oid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

$property = new AutoOrderProperty();
$property->setName("crm_customer_id");
$property->setValue("CRM-10001");

$properties_request = new AutoOrderPropertiesUpdateRequest();
$properties_request->setProperties([$property]);

$api_response = $auto_order_api->updateAutoOrderProperties($auto_order_oid, $properties_request, $_expand);
$updated_auto_order = $api_response->getAutoOrder();
var_dump($updated_auto_order);
