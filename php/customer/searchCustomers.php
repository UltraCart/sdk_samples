<?php

ini_set('display_errors', 1);

/*
    searchCustomers matches a single search value against most customer fields (email, name, company, phone, etc.).

    search_string     - the value to search for.  The server rejects the call with "search_string is required" if omitted.
    signup_dts_start  - optional, only return customers that signed up on or after this date
    signup_dts_end    - optional, only return customers that signed up on or before this date
    _limit / _offset  - pagination.  _limit defaults to 100 and may not exceed 200.  _offset is zero based.
    _since, _sort     - optional, see the UltraCart REST API documentation
    _expand           - optional, object expansion such as "billing,shipping"

    Results come from a cache, so do not update a customer using these objects.  Re-query the customer with
    getCustomer or getCustomerByEmail before making changes.

    For complex queries on specific fields, use getCustomersByQuery instead.
    This method is read only.
 */

require_once '../vendor/autoload.php';
require_once '../samples.php';

$customer_api = Samples::getCustomerApi();

$search_string = 'smith';
$limit = 50;
$offset = 0;
$more = true;

echo '<html lang="en"><body><pre>';
while ($more) {
    $api_response = $customer_api->searchCustomers($search_string, null, null, $limit, $offset, null, null, 'billing');

    foreach ($api_response->getCustomers() ?? [] as $customer) {
        echo $customer->getCustomerProfileOid() . '  ' . $customer->getEmail() . "\n";
    }

    $result_set = $api_response->getMetadata()->getResultSet();
    $more = $result_set->getMore() === true;
    $offset = $result_set->getNextOffset();
}
echo '</pre></body></html>';
