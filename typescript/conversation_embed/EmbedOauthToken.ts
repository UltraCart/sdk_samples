import {conversationEmbedApi} from '../api';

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
 * - The SDK declares no response model for this call, so the method resolves to void.  The token JSON
 *   (access_token, refresh_token, expires_in) is only visible through embedOauthTokenRaw.
 */
export class EmbedOauthToken {
    public static async execute(): Promise<void> {
        const clientId: string = 'your_embed_widget_client_id'; // the OAuth client_id assigned to the embed widget
        const grantType: string = 'urn:ietf:params:oauth:grant-type:device_code';
        const deviceCode: string = '123456789012345678901234567890'; // returned by embedOauthDeviceAuthorize

        try {
            // exchange the device code for an access token
            await conversationEmbedApi.embedOauthToken({
                clientId: clientId,
                grantType: grantType,
                deviceCode: deviceCode
            });

            // later, when the access token expires, use the refresh token instead:
            // await conversationEmbedApi.embedOauthToken({ clientId: clientId, grantType: 'refresh_token', refreshToken: 'your_refresh_token' });

            console.log('Token request submitted.');
        } catch (ex) {
            console.log(`Error: ${(ex as Error).message}`);
            console.log((ex as Error).stack);
        }
    }
}

// Optional: If you want to call the method
// EmbedOauthToken.execute().then(() => {}).catch(error => console.error(error));
