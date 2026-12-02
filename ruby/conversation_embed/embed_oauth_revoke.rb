require 'ultracart_api'
require_relative '../constants'

# embed_oauth_revoke revokes an access token or refresh token that was issued to the UltraCart
# conversation embed widget.  Call it when the user logs out of the widget.  This is RFC 7009 style:
# the token itself is the proof of possession.
#
# Parameters:
# client_id -> the embed widget OAuth client_id.
# token -> the access token or refresh token to revoke.
#
# Caveats:
# - This call permanently invalidates the token.  The widget must run the device authorization flow
#   again to get a new one.
# - The SDK declares no response model for this call, so the method returns nil.

client_id = 'your_embed_widget_client_id' # the OAuth client_id assigned to the embed widget
token = '123456789012345678901234567890' # the access token or refresh token stored by the widget

conversation_embed_api = UltracartClient::ConversationEmbedApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

conversation_embed_api.embed_oauth_revoke(client_id, token)

puts 'Token revoked.'
