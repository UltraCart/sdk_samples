<?php

use ultracart\v2\api\CouponApi;
use ultracart\v2\models\CouponDeletesRequest;

require_once '../vendor/autoload.php';
require_once '../constants.php';

// This method is useful if you have the coupons stored in your own system along with their coupon_oids.  If not,
// just use deleteCouponsByCode()

$coupon_api = CouponApi::usingApiKey(Constants::API_KEY, Constants::MAX_RETRY_SECONDS, Constants::VERIFY_SSL, Constants::DEBUG);
$deleteRequest = new CouponDeletesRequest();
$deleteRequest->setCouponOids([1234567, 2345678, 3456789]);

$coupon_api->deleteCouponsByOid($deleteRequest);