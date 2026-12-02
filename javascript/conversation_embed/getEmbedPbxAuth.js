import {conversationEmbedApi} from '../api.js';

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
export class GetEmbedPbxAuth {
    static async execute() {
        try {
            const apiResponse = await new Promise((resolve, reject) => {
                conversationEmbedApi.getEmbedPbxAuth(function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            // apiResponse is a ConversationEmbedPbxAuthResponse object.
            const merchantId = apiResponse.merchant_id;
            const pbxJwt = apiResponse.pbx_jwt; // used by the softphone to authenticate to the PBX WebSocket relay
            const pbxVoiceIdentity = apiResponse.pbx_voice_identity; // for example client:user_123
            const pbxUser = apiResponse.pbx_user;
            const pbxSupervisor = apiResponse.pbx_supervisor;
            const pbxAdmin = apiResponse.pbx_admin;

            console.log(`merchant_id: ${merchantId}`);
            console.log(`pbx_voice_identity: ${pbxVoiceIdentity}`);
            console.log(`pbx_user: ${pbxUser}, pbx_supervisor: ${pbxSupervisor}, pbx_admin: ${pbxAdmin}`);
        } catch (ex) {
            console.log(`Error: ${ex.message}`);
            console.log(ex.stack);
        }
    }
}

// Optional: If you want to call the method
// GetEmbedPbxAuth.execute().then(() => {}).catch(error => console.error(error));
