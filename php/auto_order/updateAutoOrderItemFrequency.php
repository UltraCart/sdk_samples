<?php

ini_set('display_errors', 1);

/*
 * updateAutoOrderItemFrequency changes the rebill frequency of a single auto order item.
 *
 * frequency: the same values accepted by updateAutoOrder.  Use "Every..." with arbitrary_schedule_days
 *            for a custom number of days (for example every 60 days).
 * fire_flow_trigger: true fires the auto order frequency change flow trigger (StoreFront Communications),
 *            which can send the customer a frequency change email.  It only fires if the frequency changed.
 *
 * The item's auto order schedule must repeat forever (the last step is an item step with no repeat count).
 * Otherwise a 400 is returned.  Sending the current frequency is a no-op and fires nothing.
 */

use ultracart\v2\models\AutoOrderItemFrequencyUpdateRequest;

require_once '../vendor/autoload.php';
require_once '../samples.php';


$auto_order_api = Samples::getAutoOrderApi();

$_expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
$auto_order_oid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
$auto_order_item_oid = 136401110; // the auto_order_item_oid of the item within that auto order

$frequency_request = new AutoOrderItemFrequencyUpdateRequest();
$frequency_request->setFrequency(AutoOrderItemFrequencyUpdateRequest::FREQUENCY_EVERY__);
$frequency_request->setArbitraryScheduleDays(60);
$frequency_request->setFireFlowTrigger(true);

$api_response = $auto_order_api->updateAutoOrderItemFrequency($auto_order_oid, $auto_order_item_oid, $frequency_request, $_expand);
$updated_auto_order = $api_response->getAutoOrder();
var_dump($updated_auto_order);
