require 'ultracart_api'
require_relative '../constants'

# get_embed_pbx_auth returns the PBX authorization the embedded softphone widget needs to connect to
# the UltraCart PBX relay.  It returns a narrow subset of the agent auth fields: merchant_id, pbx_jwt,
# pbx_voice_identity and the pbx_user, pbx_supervisor and pbx_admin flags.  Twilio tokens, conversation
# JWTs and chat/customer permissions are intentionally excluded.
#
# This call takes no parameters.
#
# Caveats:
# - This endpoint only accepts an OAuth access token with the conversation_write permission, such as
#   the token issued to the embed widget by embed_oauth_token.  A simple API key is not accepted, so
#   configure your api client with the OAuth access token before calling it.
# - The call is an HTTP PUT and issues a fresh pbx_jwt each time.  Treat the pbx_jwt as a secret.

conversation_embed_api = UltracartClient::ConversationEmbedApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

api_response = conversation_embed_api.get_embed_pbx_auth

# api_response is a ConversationEmbedPbxAuthResponse object.
merchant_id = api_response.merchant_id
pbx_jwt = api_response.pbx_jwt # used by the softphone to authenticate to the PBX WebSocket relay
pbx_voice_identity = api_response.pbx_voice_identity # for example client:user_123
pbx_user = api_response.pbx_user
pbx_supervisor = api_response.pbx_supervisor
pbx_admin = api_response.pbx_admin

puts "merchant_id: #{merchant_id}"
puts "pbx_voice_identity: #{pbx_voice_identity}"
puts "pbx_user: #{pbx_user}, pbx_supervisor: #{pbx_supervisor}, pbx_admin: #{pbx_admin}"
