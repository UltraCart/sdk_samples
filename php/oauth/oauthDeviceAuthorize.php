<?php

ini_set('display_errors', 1);

/*

oauthDeviceAuthorize starts an RFC 8628 device authorization flow for your UltraCart Developer
Application.  Use it for devices or tools that cannot host a browser redirect (command line tools,
desktop apps, hardware).

1. oauthDeviceAuthorize -> returns a device_code and a user_code.
2. Display the user_code to the merchant, who visits verification_uri (or verification_uri_complete)
   and approves the request.
3. Poll oauthAccessToken with grant_type 'urn:ietf:params:oauth:grant-type:device_code' and the
   device_code, waiting 'interval' seconds between attempts, until an access token is issued.

Parameters:
client_id -> your OAuth application client_id (see the doc link below).
scope -> the application-level scope, for example 'crm' or 'ultraship'.

Caveats:
- This call creates a pending device authorization on the server.  The device_code and user_code
  expire after expires_in seconds.

The first step in implementing an OAuth authorization to your UltraCart Developer Application is
creating a Client ID and Secret.  See the following doc for instructions on doing so:
https://ultracart.atlassian.net/wiki/spaces/ucdoc/pages/3488907265/Developer+Applications+-+Creating+a+Client+ID+and+Secret+for+an+OAuth+Application

 */

use ultracart\v2\api\OauthApi;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$client_id = '5e31ce86e17f02015a35257c47151544'; // this is given to you when you create your application (see the doc link above)
$scope = 'crm';

$oauth_api = OauthApi::usingApiKey(Constants::API_KEY, Constants::MAX_RETRY_SECONDS, Constants::VERIFY_SSL, Constants::DEBUG);

$api_response = $oauth_api->oauthDeviceAuthorize($client_id, $scope);

// $api_response is an OauthDeviceAuthorizationResponse object.
$device_code = $api_response->getDeviceCode(); // keep this private, you poll oauthAccessToken with it
$user_code = $api_response->getUserCode(); // show this to the merchant
$verification_uri = $api_response->getVerificationUri();
$verification_uri_complete = $api_response->getVerificationUriComplete(); // the uri with the user code pre-filled
$expires_in = $api_response->getExpiresIn(); // seconds until the codes expire
$interval = $api_response->getInterval(); // minimum seconds to wait between polling requests

echo "Visit $verification_uri and enter the code $user_code\n";
echo "Or visit $verification_uri_complete\n";
