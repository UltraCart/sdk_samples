<?php

use ultracart\v2\api\CouponApi;

require_once '../vendor/autoload.php';
require_once '../constants.php';

$coupon_api = CouponApi::usingApiKey(Constants::API_KEY, Constants::MAX_RETRY_SECONDS, Constants::VERIFY_SSL, Constants::DEBUG);
$api_response = $coupon_api->getCouponByMerchantCode('10OFF');

echo '<html lang="en"><body><pre>';
var_dump($api_response);
echo '</pre></body></html>';


