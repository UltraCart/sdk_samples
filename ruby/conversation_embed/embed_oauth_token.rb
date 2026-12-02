require 'ultracart_api'
require_relative '../constants'

# embed_oauth_token exchanges a device_code (or a refresh_token) for an access token for the UltraCart
# conversation embed widget.  Call it after embed_oauth_device_authorize.  Poll it with the device_code
# until the user approves the request, then use the refresh_token to get new access tokens.
#
# Parameters:
# client_id -> the embed widget OAuth client_id.
# grant_type -> 'urn:ietf:params:oauth:grant-type:device_code' or 'refresh_token'.  Other grant types are rejected.
# device_code -> required when grant_type is the device_code grant.  Returned by embed_oauth_device_authorize.
# refresh_token -> required when grant_type is 'refresh_token'.
#
# Caveats:
# - This call issues tokens.  Access tokens issued here expire in 60 minutes.
# - While the user has not yet approved the request the server returns an error (authorization_pending).
#   Wait the polling interval returned by embed_oauth_device_authorize before trying again.
# - The SDK declares no response model for this call, so the method returns nil.  The token JSON
#   (access_token, refresh_token, expires_in) is only visible in the raw HTTP response.

client_id = 'your_embed_widget_client_id' # the OAuth client_id assigned to the embed widget
grant_type = 'urn:ietf:params:oauth:grant-type:device_code'
device_code = '123456789012345678901234567890' # returned by embed_oauth_device_authorize

conversation_embed_api = UltracartClient::ConversationEmbedApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

# exchange the device code for an access token
conversation_embed_api.embed_oauth_token(client_id, grant_type, { device_code: device_code })

# later, when the access token expires, use the refresh token instead:
# conversation_embed_api.embed_oauth_token(client_id, 'refresh_token', { refresh_token: 'your_refresh_token' })

puts 'Token request submitted.'
