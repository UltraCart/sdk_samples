<?php

ini_set('display_errors', 1);

/*
    getQuickBooksOnlineCustomers is a typeahead search of your QuickBooks Online customers by display name.
    UltraCart uses it in the customer profile editor to link a customer profile 1:1 with a QuickBooks Online customer.

    q - text matched against the QuickBooks Online customer display name.  Optional.

    Returns up to 100 matches.  Each match has customer_id (the QuickBooks Online internal id), display_name and email.
    If your account is not connected to QuickBooks Online, the list is empty.  That is a successful response, not an error.
    This method is read only.
 */

require_once '../vendor/autoload.php';
require_once '../samples.php';

$customer_api = Samples::getCustomerApi();

$api_response = $customer_api->getQuickBooksOnlineCustomers('smith');
$qbo_customers = $api_response->getQuickbooksOnlineCustomers() ?? [];

echo '<html lang="en"><body><pre>';
if (count($qbo_customers) == 0) {
    echo "No QuickBooks Online customers matched.  Is QuickBooks Online connected to this account?\n";
}
foreach ($qbo_customers as $qbo_customer) {
    echo $qbo_customer->getCustomerId() . '  ' . $qbo_customer->getDisplayName() . '  ' . $qbo_customer->getEmail() . "\n";
}
echo '</pre></body></html>';
