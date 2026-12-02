<?php

ini_set('display_errors', 1);

/*
 * OrderApi.assignToAffiliate() will assign an affiliate and (optionally) affiliate sub_id to an order.
 * You may do this manually in the backend here:
 * At https://secure.ultracart.com/merchant/orderprocessing/util/reviewOrdersLoad.do
 * click on a single order, then from the left menu, choose Tools -> Assign to Affiliate
 *
 * This will only work if you have affiliates turned on for your merchant account.  Affiliates are not
 * active by default because they require setup and configuration.
 *
 * This call changes the order.  The affiliate may be identified by affiliate_id (the affiliate oid)
 * or by affiliate_email.
 */

use ultracart\v2\ApiException;
use ultracart\v2\models\OrderAssignToAffiliateRequest;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$order_api = Samples::getOrderApi();

$order_id = 'DEMO-0009105981';
$expand = 'affiliate';

$req = new OrderAssignToAffiliateRequest();
$req->setAffiliateId(94822);
$req->setAffiliateSubId('bobby');

try {
    $api_response = $order_api->assignToAffiliate($order_id, $req, $expand);
    var_dump($api_response);

    // Check for errors
    if ($api_response->getError() != null) {
        error_log($api_response->getError()->getDeveloperMessage());
        error_log($api_response->getError()->getUserMessage());
        echo "Assignment could not be made.  See error log.\n";
        exit();
    }

    // Check success
    if ($api_response->getSuccess()) {
        echo "Order was assigned successfully.\n";
    }

} catch (ApiException $e) {
    error_log('API Exception: ' . $e->getMessage());
    echo "Order could not be assigned due to an API error.\n";
}
