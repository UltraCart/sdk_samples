<?php

ini_set('display_errors', 1);

/*
 * getEmbedPbxAuth returns the PBX authorization the embedded softphone widget needs to connect to
 * the UltraCart PBX relay.  It returns a narrow subset of the agent auth fields: merchant_id, pbx_jwt,
 * pbx_voice_identity and the pbx_user, pbx_supervisor and pbx_admin flags.  Twilio tokens, conversation
 * JWTs and chat/customer permissions are intentionally excluded.
 *
 * This call takes no parameters.
 *
 * Caveats:
 * - This endpoint only accepts an OAuth access token with the conversation_write permission, such as
 *   the token issued to the embed widget by embedOauthToken.  A simple API key is not accepted, so
 *   configure your api client with the OAuth access token before calling it.
 * - The call is an HTTP PUT and issues a fresh pbx_jwt each time.  Treat the pbx_jwt as a secret.
 */

use ultracart\v2\api\ConversationEmbedApi;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$conversation_embed_api = ConversationEmbedApi::usingApiKey(Constants::API_KEY, Constants::MAX_RETRY_SECONDS, Constants::VERIFY_SSL, Constants::DEBUG);

$api_response = $conversation_embed_api->getEmbedPbxAuth();

// $api_response is a ConversationEmbedPbxAuthResponse object.
$merchant_id = $api_response->getMerchantId();
$pbx_jwt = $api_response->getPbxJwt(); // used by the softphone to authenticate to the PBX WebSocket relay
$pbx_voice_identity = $api_response->getPbxVoiceIdentity(); // for example client:user_123
$pbx_user = $api_response->getPbxUser();
$pbx_supervisor = $api_response->getPbxSupervisor();
$pbx_admin = $api_response->getPbxAdmin();

echo "merchant_id: $merchant_id\n";
echo "pbx_voice_identity: $pbx_voice_identity\n";
var_dump($pbx_user, $pbx_supervisor, $pbx_admin);
