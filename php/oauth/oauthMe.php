<?php

ini_set('display_errors', 1);

/*

oauthMe identifies the UltraCart merchant account that authorized your Developer Application, along
with the permissions that were granted.  Call it right after exchanging your authorization code (see
oauthAccessToken.php) so you can show the connected account to your user and map it in your system.

This call takes no parameters and is read-only.

Caveats:
- This endpoint requires an OAuth access token.  Any OAuth access token may call it regardless of the
  permissions it holds.  A simple API key is not accepted, so configure your api client with the
  access token returned by oauthAccessToken before calling it.
- The granted permissions are the ones the merchant approved when they authorized your application.
  They may be narrower than what your application requests today, so read this list rather than
  assuming your configured permissions.
- The SDK declares no response model for this call, so the method returns nothing.  The JSON body is
  only visible in the raw HTTP response.

The first step in implementing an OAuth authorization to your UltraCart Developer Application is
creating a Client ID and Secret.  See the following doc for instructions on doing so:
https://ultracart.atlassian.net/wiki/spaces/ucdoc/pages/3488907265/Developer+Applications+-+Creating+a+Client+ID+and+Secret+for+an+OAuth+Application

 */

use ultracart\v2\api\OauthApi;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$oauth_api = OauthApi::usingApiKey(Constants::API_KEY, Constants::MAX_RETRY_SECONDS, Constants::VERIFY_SSL, Constants::DEBUG);

$oauth_api->oauthMe();

echo 'oauthMe call succeeded.';
