using System;
using System.Reflection;
using com.ultracart.admin.v2.Api;

namespace SdkSample.conversation_embed
{
    public class EmbedOauthRevoke
    {
        /*
         * EmbedOauthRevoke revokes an access token or refresh token that was issued to the UltraCart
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
        public static void Execute()
        {
            Console.WriteLine("--- " + MethodBase.GetCurrentMethod()?.DeclaringType?.Name + " ---");

            string clientId = "your_embed_widget_client_id"; // the OAuth client_id assigned to the embed widget
            string token = "123456789012345678901234567890"; // the access token or refresh token stored by the widget

            try
            {
                ConversationEmbedApi conversationEmbedApi = new ConversationEmbedApi(Constants.ApiKey);

                conversationEmbedApi.EmbedOauthRevoke(clientId, token);

                Console.WriteLine("Token revoked.");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
                Console.WriteLine(ex.StackTrace);
            }
        }
    }
}
