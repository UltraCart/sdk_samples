<?php

use ultracart\v2\api\CouponApi;

require_once '../vendor/autoload.php';
require_once '../constants.php';

$coupon_api = CouponApi::usingApiKey(Constants::API_KEY, Constants::MAX_RETRY_SECONDS, Constants::VERIFY_SSL, Constants::DEBUG);
$coupon_oid = 123456789;

$coupon_api->deleteCoupon($coupon_oid);