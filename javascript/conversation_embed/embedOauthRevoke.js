import {conversationEmbedApi} from '../api.js';

/*
 * embedOauthRevoke revokes an access token or refresh token that was issued to the UltraCart
 * conversation embed widget.  Call it when the user logs out of the widget.  This is RFC 7009 style:
 * the token itself is the proof of possession.
 *
 * Parameters:
 * client_id -> the embed widget OAuth client_id.
 * token -> the access token or refresh token to revoke.
 *
 * Caveats:
 * - This call permanently invalidates the token.  The widget must run the device authorization flow
 *   again to get a new one.
 * - The SDK declares no response model for this call, so data is null.
 */
export class EmbedOauthRevoke {
    static async execute() {
        const clientId = 'your_embed_widget_client_id'; // the OAuth client_id assigned to the embed widget
        const token = '123456789012345678901234567890'; // the access token or refresh token stored by the widget

        try {
            await new Promise((resolve, reject) => {
                conversationEmbedApi.embedOauthRevoke(clientId, token, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            console.log('Token revoked.');
        } catch (ex) {
            console.log(`Error: ${ex.message}`);
            console.log(ex.stack);
        }
    }
}

// Optional: If you want to call the method
// EmbedOauthRevoke.execute().then(() => {}).catch(error => console.error(error));
