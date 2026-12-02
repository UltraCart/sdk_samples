"""
embed_oauth_revoke revokes an access token or refresh token that was issued to the UltraCart
conversation embed widget.  Call it when the user logs out of the widget.  This is RFC 7009 style:
the token itself is the proof of possession.

Parameters:
client_id -> the embed widget OAuth client_id.
token -> the access token or refresh token to revoke.

Caveats:
- This call permanently invalidates the token.  The widget must run the device authorization flow
  again to get a new one.
- The SDK declares no response model for this call, so the method returns None.
"""

from ultracart.apis import ConversationEmbedApi
from samples import api_client

client_id = "your_embed_widget_client_id"  # the OAuth client_id assigned to the embed widget
token = "123456789012345678901234567890"  # the access token or refresh token stored by the widget

conversation_embed_api = ConversationEmbedApi(api_client())

conversation_embed_api.embed_oauth_revoke(client_id, token)

print("Token revoked.")
