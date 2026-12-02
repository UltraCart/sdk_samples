<?php

ini_set('display_errors', 1);

/*
 * updateAutoOrderPayment updates the credit card on the original order behind an auto order, along with any
 * rebills sitting in accounts receivable, and reactivates the auto order.
 *
 * Card data is accepted as hosted field tokens only.  Raw card numbers and card verification numbers are rejected.
 * Create the tokens with UltraCart Hosted Fields in the customer's browser.  Tokens are valid for two hours.
 *
 *   card_number_token: hosted field token for the credit card number
 *   card_verification_number_token: hosted field token for the CVV.  Required when the order has a vaulted
 *                                   card that must be re-vaulted.
 *   card_expiration_month: 1-12
 *   card_expiration_year: four digit year
 *   card_type: optional.  When the hosted field token carries the card type, the token wins.
 *   attempt_rebill: true to also attempt the rebill immediately.  Defaults to false.
 *
 * WARNING: this changes payment data, and with attempt_rebill=true it also charges the customer.
 * The rebill attempt runs synchronously and may take some time while the gateway is contacted.
 * A declined card is NOT an API error.  Check rebill_attempted, rebill_success, rebill_order_id and
 * failure_reason on the response.
 */

use ultracart\v2\models\AutoOrderPaymentUpdateRequest;

require_once '../vendor/autoload.php';
require_once '../samples.php';


$auto_order_api = Samples::getAutoOrderApi();

$_expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
$auto_order_oid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

$payment_request = new AutoOrderPaymentUpdateRequest();
$payment_request->setCardNumberToken("replace_with_hosted_fields_card_number_token");
$payment_request->setCardVerificationNumberToken("replace_with_hosted_fields_cvv_token");
$payment_request->setCardExpirationMonth(12);
$payment_request->setCardExpirationYear(2030);
$payment_request->setCardType(AutoOrderPaymentUpdateRequest::CARD_TYPE_VISA);
$payment_request->setAttemptRebill(false);

$api_response = $auto_order_api->updateAutoOrderPayment($auto_order_oid, $payment_request, $_expand);

echo 'Rebill attempted: ' . var_export($api_response->getRebillAttempted(), true) . "\n";
if ($api_response->getRebillAttempted()) {
    echo 'Rebill success: ' . var_export($api_response->getRebillSuccess(), true) . "\n";
    echo 'Rebill order id: ' . $api_response->getRebillOrderId() . "\n";
    echo 'Failure reason: ' . $api_response->getFailureReason() . "\n";
}
var_dump($api_response->getAutoOrder());
