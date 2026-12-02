package conversation_embed;

import com.ultracart.admin.v2.ConversationEmbedApi;
import com.ultracart.admin.v2.models.ConversationEmbedPbxAuthResponse;
import com.ultracart.admin.v2.util.ApiException;
import common.Constants;

public class GetEmbedPbxAuth {
    /*
     * getEmbedPbxAuth returns the PBX authorization the embedded softphone widget needs to connect to
     * the UltraCart PBX relay.  It returns a narrow subset of the agent auth fields: merchant_id, pbx_jwt,
     * pbx_voice_identity and the pbx_user, pbx_supervisor and pbx_admin flags.  Twilio tokens, conversation
     * JWTs and chat/customer permissions are intentionally excluded.
     *
     * This call takes no parameters.
     *
     * Caveats:
     * - This endpoint only accepts an OAuth access token with the conversation_write permission, such as
     *   the token issued to the embed widget by embedOauthToken.  A simple API key is not accepted, so
     *   configure your api client with the OAuth access token before calling it.
     * - The call is an HTTP PUT and issues a fresh pbx_jwt each time.  Treat the pbx_jwt as a secret.
     */
    public static void execute() {
        System.out.println("--- " + GetEmbedPbxAuth.class.getSimpleName() + " ---");

        try {
            ConversationEmbedApi conversationEmbedApi = new ConversationEmbedApi(Constants.API_KEY, Constants.VERIFY_SSL_FLAG, Constants.DEBUG_MODE);

            ConversationEmbedPbxAuthResponse apiResponse = conversationEmbedApi.getEmbedPbxAuth();

            String merchantId = apiResponse.getMerchantId();
            String pbxJwt = apiResponse.getPbxJwt(); // used by the softphone to authenticate to the PBX WebSocket relay
            String pbxVoiceIdentity = apiResponse.getPbxVoiceIdentity(); // for example client:user_123
            Boolean pbxUser = apiResponse.getPbxUser();
            Boolean pbxSupervisor = apiResponse.getPbxSupervisor();
            Boolean pbxAdmin = apiResponse.getPbxAdmin();

            System.out.println("merchant_id: " + merchantId);
            System.out.println("pbx_voice_identity: " + pbxVoiceIdentity);
            System.out.println("pbx_user: " + pbxUser + ", pbx_supervisor: " + pbxSupervisor + ", pbx_admin: " + pbxAdmin);
        } catch (ApiException ex) {
            System.out.println("Error: " + ex.getMessage());
            System.out.println(ex.getResponseBody());
            ex.printStackTrace();
        }
    }
}
