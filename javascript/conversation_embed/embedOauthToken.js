import {conversationEmbedApi} from '../api.js';

/*
 * embedOauthToken exchanges a device_code (or a refresh_token) for an access token for the UltraCart
 * conversation embed widget.  Call it after embedOauthDeviceAuthorize.  Poll it with the device_code
 * until the user approves the request, then use the refresh_token to get new access tokens.
 *
 * Parameters:
 * client_id -> the embed widget OAuth client_id.
 * grant_type -> 'urn:ietf:params:oauth:grant-type:device_code' or 'refresh_token'.  Other grant types are rejected.
 * device_code -> required when grant_type is the device_code grant.  Returned by embedOauthDeviceAuthorize.
 * refresh_token -> required when grant_type is 'refresh_token'.
 *
 * Caveats:
 * - This call issues tokens.  Access tokens issued here expire in 60 minutes.
 * - While the user has not yet approved the request the server returns an error (authorization_pending).
 *   Wait the polling interval returned by embedOauthDeviceAuthorize before trying again.
 * - The SDK declares no response model for this call, so data is null.  The token JSON
 *   (access_token, refresh_token, expires_in) is only visible in the raw HTTP response.
 */
export class EmbedOauthToken {
    static async execute() {
        const clientId = 'your_embed_widget_client_id'; // the OAuth client_id assigned to the embed widget
        const grantType = 'urn:ietf:params:oauth:grant-type:device_code';
        const opts = {
            device_code: '123456789012345678901234567890' // returned by embedOauthDeviceAuthorize
        };
        // later, when the access token expires, use grantType 'refresh_token' and opts = { refresh_token: 'your_refresh_token' }

        try {
            await new Promise((resolve, reject) => {
                conversationEmbedApi.embedOauthToken(clientId, grantType, opts, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            console.log('Token request submitted.');
        } catch (ex) {
            console.log(`Error: ${ex.message}`);
            console.log(ex.stack);
        }
    }
}

// Optional: If you want to call the method
// EmbedOauthToken.execute().then(() => {}).catch(error => console.error(error));
