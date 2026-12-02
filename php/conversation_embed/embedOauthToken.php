<?php

ini_set('display_errors', 1);

/*
 * embedOauthToken exchanges a device_code (or a refresh_token) for an access token for the UltraCart
 * conversation embed widget.  Call it after embedOauthDeviceAuthorize.  Poll it with the device_code
 * until the user approves the request, then use the refresh_token to get new access tokens.
 *
 * Parameters:
 * client_id -> the embed widget OAuth client_id.
 * grant_type -> 'urn:ietf:params:oauth:grant-type:device_code' or 'refresh_token'.  Other grant types are rejected.
 * device_code -> required when grant_type is the device_code grant.  Returned by embedOauthDeviceAuthorize.
 * refresh_token -> required when grant_type is 'refresh_token'.
 *
 * Caveats:
 * - This call issues tokens.  Access tokens issued here expire in 60 minutes.
 * - While the user has not yet approved the request the server returns an error (authorization_pending).
 *   Wait the polling interval returned by embedOauthDeviceAuthorize before trying again.
 * - The SDK declares no response model for this call, so the method returns nothing.  The token JSON
 *   (access_token, refresh_token, expires_in) is only visible in the raw HTTP response.
 */

use ultracart\v2\api\ConversationEmbedApi;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$client_id = 'your_embed_widget_client_id'; // the OAuth client_id assigned to the embed widget
$grant_type = 'urn:ietf:params:oauth:grant-type:device_code';
$device_code = '123456789012345678901234567890'; // returned by embedOauthDeviceAuthorize
$refresh_token = null; // only used when grant_type is 'refresh_token'

$conversation_embed_api = ConversationEmbedApi::usingApiKey(Constants::API_KEY, Constants::MAX_RETRY_SECONDS, Constants::VERIFY_SSL, Constants::DEBUG);

// exchange the device code for an access token
$conversation_embed_api->embedOauthToken($client_id, $grant_type, $device_code, $refresh_token);

// later, when the access token expires, use the refresh token instead:
// $conversation_embed_api->embedOauthToken($client_id, 'refresh_token', null, 'your_refresh_token');

echo 'Token request submitted.';
