<?php

ini_set('display_errors', 1);

/*
 * OrderApi.getAccountsReceivableGatewayDetailNames() looks at the merchant's orders in the Accounts Receivable
 * stage and returns each payment gateway name found on their transactions, paired with the transaction detail
 * names seen on that gateway.
 *
 * This is primarily an internal API call.  It drives the cascading gateway / detail name pickers on the
 * Accounts Receivable filter screen.  The names it returns are the valid inputs for
 * getAccountsReceivableDetailValueHistogram().  It is doubtful you would ever need to use it.
 *
 * Caveats:
 *   - Read only.  No parameters.  Requires the order_read scope.
 *   - The SDK does not define a response model for this call, so the method returns nothing.  A successful call
 *     (no ApiException) is all the SDK reports back.
 */

use ultracart\v2\ApiException;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$order_api = Samples::getOrderApi();

try {
    $order_api->getAccountsReceivableGatewayDetailNames();
    echo 'Accounts receivable gateway / detail names retrieved successfully.' . PHP_EOL;
} catch (ApiException $e) {
    echo 'An ApiException occurred.  Please review the following error:' . PHP_EOL;
    echo $e->getMessage() . PHP_EOL;
    die(1);
}
