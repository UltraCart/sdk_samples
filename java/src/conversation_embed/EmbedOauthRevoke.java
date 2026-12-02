package conversation_embed;

import com.ultracart.admin.v2.ConversationEmbedApi;
import com.ultracart.admin.v2.util.ApiException;
import common.Constants;

public class EmbedOauthRevoke {
    /*
     * embedOauthRevoke revokes an access token or refresh token that was issued to the UltraCart
     * conversation embed widget.  Call it when the user logs out of the widget.  This is RFC 7009 style:
     * the token itself is the proof of possession.
     *
     * Parameters:
     * clientId -> the embed widget OAuth client_id.
     * token -> the access token or refresh token to revoke.
     *
     * Caveats:
     * - This call permanently invalidates the token.  The widget must run the device authorization flow
     *   again to get a new one.
     * - The SDK declares no response model for this call, so the method returns void.
     */
    public static void execute() {
        System.out.println("--- " + EmbedOauthRevoke.class.getSimpleName() + " ---");

        String clientId = "your_embed_widget_client_id"; // the OAuth client_id assigned to the embed widget
        String token = "123456789012345678901234567890"; // the access token or refresh token stored by the widget

        try {
            ConversationEmbedApi conversationEmbedApi = new ConversationEmbedApi(Constants.API_KEY, Constants.VERIFY_SSL_FLAG, Constants.DEBUG_MODE);

            conversationEmbedApi.embedOauthRevoke(clientId, token);

            System.out.println("Token revoked.");
        } catch (ApiException ex) {
            System.out.println("Error: " + ex.getMessage());
            System.out.println(ex.getResponseBody());
            ex.printStackTrace();
        }
    }
}
