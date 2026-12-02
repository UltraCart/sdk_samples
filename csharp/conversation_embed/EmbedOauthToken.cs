using System;
using System.Reflection;
using com.ultracart.admin.v2.Api;

namespace SdkSample.conversation_embed
{
    public class EmbedOauthToken
    {
        /*
         * EmbedOauthToken exchanges a device_code (or a refresh_token) for an access token for the UltraCart
         * conversation embed widget.  Call it after EmbedOauthDeviceAuthorize.  Poll it with the device_code
         * until the user approves the request, then use the refresh_token to get new access tokens.
         *
         * Parameters:
         * clientId -> the embed widget OAuth client_id.
         * grantType -> 'urn:ietf:params:oauth:grant-type:device_code' or 'refresh_token'.  Other grant types are rejected.
         * deviceCode -> required when grantType is the device_code grant.  Returned by EmbedOauthDeviceAuthorize.
         * refreshToken -> required when grantType is 'refresh_token'.
         *
         * Caveats:
         * - This call issues tokens.  Access tokens issued here expire in 60 minutes.
         * - While the user has not yet approved the request the server returns an error (authorization_pending).
         *   Wait the polling interval returned by EmbedOauthDeviceAuthorize before trying again.
         * - The SDK declares no response model for this call, so the method returns void.  The token JSON
         *   (access_token, refresh_token, expires_in) is only visible in the raw HTTP response.
         */
        public static void Execute()
        {
            Console.WriteLine("--- " + MethodBase.GetCurrentMethod()?.DeclaringType?.Name + " ---");

            string clientId = "your_embed_widget_client_id"; // the OAuth client_id assigned to the embed widget
            string grantType = "urn:ietf:params:oauth:grant-type:device_code";
            string deviceCode = "123456789012345678901234567890"; // returned by EmbedOauthDeviceAuthorize
            string refreshToken = null; // only used when grantType is 'refresh_token'

            try
            {
                ConversationEmbedApi conversationEmbedApi = new ConversationEmbedApi(Constants.ApiKey);

                // exchange the device code for an access token
                conversationEmbedApi.EmbedOauthToken(clientId, grantType, deviceCode, refreshToken);

                // later, when the access token expires, use the refresh token instead:
                // conversationEmbedApi.EmbedOauthToken(clientId, "refresh_token", null, "your_refresh_token");

                Console.WriteLine("Token request submitted.");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
                Console.WriteLine(ex.StackTrace);
            }
        }
    }
}
