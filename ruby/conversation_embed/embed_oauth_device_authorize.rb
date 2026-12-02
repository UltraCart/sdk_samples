require 'ultracart_api'
require_relative '../constants'

# embed_oauth_device_authorize starts an RFC 8628 device authorization flow for the UltraCart
# conversation embed widget (the embeddable CRM / softphone widget).  This is step one of the
# embed widget login:
#
# 1. embed_oauth_device_authorize -> the server creates a device_code and a user_code.
# 2. The user visits the verification uri and approves the user_code.
# 3. embed_oauth_token is polled with the device_code until an access token is issued.
# 4. embed_oauth_revoke is called when the widget logs out.
#
# Parameters:
# client_id -> the embed widget OAuth client_id.  Only the embed widget's client_id is accepted.
# scope -> the application-level scope.  It must be 'crm_embed'.
#
# Caveats:
# - This call creates a pending device authorization on the server.  Do not call it in a loop.
# - The SDK declares no response model for this call, so the method returns nil.  The JSON body
#   (device_code, user_code, verification_uri, expires_in, interval) is only visible in the raw HTTP response.

client_id = 'your_embed_widget_client_id' # the OAuth client_id assigned to the embed widget
scope = 'crm_embed' # the only scope accepted by this endpoint

conversation_embed_api = UltracartClient::ConversationEmbedApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

conversation_embed_api.embed_oauth_device_authorize(client_id, scope)

puts 'Device authorization started.  Show the user_code to the user and poll embed_oauth_token with the device_code.'
