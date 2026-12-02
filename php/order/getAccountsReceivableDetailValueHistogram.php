<?php

ini_set('display_errors', 1);

/*
 * OrderApi.getAccountsReceivableDetailValueHistogram() looks at the merchant's orders in the Accounts Receivable
 * stage and counts how many times each value of one payment transaction detail appears.  For example, the detail
 * "ucTransactionType" might produce {"Sale": 12, "Auth": 3}.
 *
 * This is primarily an internal API call.  It drives the autocomplete on the detail value input of the
 * Accounts Receivable filter screen.  It is doubtful you would ever need to use it.
 *
 * Parameters:
 *   detail   (required) the name of a payment transaction detail, as found in order.payment.transactions[].details[].name
 *   gateway  (optional) limit the histogram to transactions on this gateway.  Valid gateway and detail names are
 *            returned by getAccountsReceivableGatewayDetailNames().
 *
 * Caveats:
 *   - Read only.  Requires the order_read scope.
 *   - The SDK does not define a response model for this call, so the method returns nothing.  A successful call
 *     (no ApiException) is all the SDK reports back.
 */

use ultracart\v2\ApiException;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$order_api = Samples::getOrderApi();

$detail = 'ucTransactionType';
$gateway = null; // optional, set to a gateway name to limit the histogram to that gateway

try {
    $order_api->getAccountsReceivableDetailValueHistogram($detail, $gateway);
    echo "Histogram for transaction detail '" . $detail . "' retrieved successfully." . PHP_EOL;
} catch (ApiException $e) {
    echo 'An ApiException occurred.  Please review the following error:' . PHP_EOL;
    echo $e->getMessage() . PHP_EOL;
    die(1);
}
