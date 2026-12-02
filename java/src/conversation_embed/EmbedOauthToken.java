package conversation_embed;

import com.ultracart.admin.v2.ConversationEmbedApi;
import com.ultracart.admin.v2.util.ApiException;
import common.Constants;

public class EmbedOauthToken {
    /*
     * embedOauthToken exchanges a device_code (or a refresh_token) for an access token for the UltraCart
     * conversation embed widget.  Call it after embedOauthDeviceAuthorize.  Poll it with the device_code
     * until the user approves the request, then use the refresh_token to get new access tokens.
     *
     * Parameters:
     * clientId -> the embed widget OAuth client_id.
     * grantType -> 'urn:ietf:params:oauth:grant-type:device_code' or 'refresh_token'.  Other grant types are rejected.
     * deviceCode -> required when grantType is the device_code grant.  Returned by embedOauthDeviceAuthorize.
     * refreshToken -> required when grantType is 'refresh_token'.
     *
     * Caveats:
     * - This call issues tokens.  Access tokens issued here expire in 60 minutes.
     * - While the user has not yet approved the request the server returns an error (authorization_pending).
     *   Wait the polling interval returned by embedOauthDeviceAuthorize before trying again.
     * - The SDK declares no response model for this call, so the method returns void.  The token JSON
     *   (access_token, refresh_token, expires_in) is only visible in the raw HTTP response.
     */
    public static void execute() {
        System.out.println("--- " + EmbedOauthToken.class.getSimpleName() + " ---");

        String clientId = "your_embed_widget_client_id"; // the OAuth client_id assigned to the embed widget
        String grantType = "urn:ietf:params:oauth:grant-type:device_code";
        String deviceCode = "123456789012345678901234567890"; // returned by embedOauthDeviceAuthorize
        String refreshToken = null; // only used when grantType is 'refresh_token'

        try {
            ConversationEmbedApi conversationEmbedApi = new ConversationEmbedApi(Constants.API_KEY, Constants.VERIFY_SSL_FLAG, Constants.DEBUG_MODE);

            // exchange the device code for an access token
            conversationEmbedApi.embedOauthToken(clientId, grantType, deviceCode, refreshToken);

            // later, when the access token expires, use the refresh token instead:
            // conversationEmbedApi.embedOauthToken(clientId, "refresh_token", null, "your_refresh_token");

            System.out.println("Token request submitted.");
        } catch (ApiException ex) {
            System.out.println("Error: " + ex.getMessage());
            System.out.println(ex.getResponseBody());
            ex.printStackTrace();
        }
    }
}
