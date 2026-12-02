<?php

ini_set('display_errors', 1);

/*
 * attemptAutoOrderRebill attempts to rebill an auto order right now, using the payment information already
 * on the original order.  This is typically used after a rebill failed (for example a declined card) and the
 * customer has since resolved the problem.
 *
 * WARNING: this charges the customer.  It creates a rebill order when the charge succeeds.
 *
 * The attempt is refused if the auto order is scheduled to charge within the next five minutes, or if it was
 * already billed within the last 24 hours.  Both rules guard against double charging.
 * The call runs synchronously and may take some time while the payment gateway is contacted.
 * A declined card is NOT an API error.  Check rebill_attempted, rebill_success, rebill_order_id and
 * failure_reason on the response to learn what happened.
 *
 * If the card needs to be replaced first, see updateAutoOrderPayment (which can also attempt the rebill).
 */

require_once '../vendor/autoload.php';
require_once '../samples.php';


$auto_order_api = Samples::getAutoOrderApi();

$_expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
$auto_order_oid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

$api_response = $auto_order_api->attemptAutoOrderRebill($auto_order_oid, $_expand);

echo 'Rebill attempted: ' . var_export($api_response->getRebillAttempted(), true) . "\n";
echo 'Rebill success: ' . var_export($api_response->getRebillSuccess(), true) . "\n";
if ($api_response->getRebillSuccess()) {
    echo 'Rebill order id: ' . $api_response->getRebillOrderId() . "\n";
} else {
    echo 'Failure reason: ' . $api_response->getFailureReason() . "\n";
}
var_dump($api_response->getAutoOrder());
