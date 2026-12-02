using System;
using System.Reflection;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.conversation_embed
{
    public class GetEmbedPbxAuth
    {
        /*
         * GetEmbedPbxAuth returns the PBX authorization the embedded softphone widget needs to connect to
         * the UltraCart PBX relay.  It returns a narrow subset of the agent auth fields: merchant_id, pbx_jwt,
         * pbx_voice_identity and the pbx_user, pbx_supervisor and pbx_admin flags.  Twilio tokens, conversation
         * JWTs and chat/customer permissions are intentionally excluded.
         *
         * This call takes no parameters.
         *
         * Caveats:
         * - This endpoint only accepts an OAuth access token with the conversation_write permission, such as
         *   the token issued to the embed widget by EmbedOauthToken.  A simple API key is not accepted, so
         *   configure your api client with the OAuth access token before calling it.
         * - The call is an HTTP PUT and issues a fresh pbx_jwt each time.  Treat the pbx_jwt as a secret.
         */
        public static void Execute()
        {
            Console.WriteLine("--- " + MethodBase.GetCurrentMethod()?.DeclaringType?.Name + " ---");

            try
            {
                ConversationEmbedApi conversationEmbedApi = new ConversationEmbedApi(Constants.ApiKey);

                ConversationEmbedPbxAuthResponse apiResponse = conversationEmbedApi.GetEmbedPbxAuth();

                string merchantId = apiResponse.MerchantId;
                string pbxJwt = apiResponse.PbxJwt; // used by the softphone to authenticate to the PBX WebSocket relay
                string pbxVoiceIdentity = apiResponse.PbxVoiceIdentity; // for example client:user_123
                bool pbxUser = apiResponse.PbxUser;
                bool pbxSupervisor = apiResponse.PbxSupervisor;
                bool pbxAdmin = apiResponse.PbxAdmin;

                Console.WriteLine($"merchant_id: {merchantId}");
                Console.WriteLine($"pbx_voice_identity: {pbxVoiceIdentity}");
                Console.WriteLine($"pbx_user: {pbxUser}, pbx_supervisor: {pbxSupervisor}, pbx_admin: {pbxAdmin}");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
                Console.WriteLine(ex.StackTrace);
            }
        }
    }
}
