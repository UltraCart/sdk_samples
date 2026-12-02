import {oauthApi} from '../api';
import {OauthDeviceAuthorizationResponse} from 'ultracart_rest_api_v2_typescript';

/*
 * oauthDeviceAuthorize starts an RFC 8628 device authorization flow for your UltraCart Developer
 * Application.  Use it for devices or tools that cannot host a browser redirect (command line tools,
 * desktop apps, hardware).
 *
 * 1. oauthDeviceAuthorize -> returns a device_code and a user_code.
 * 2. Display the user_code to the merchant, who visits verification_uri (or verification_uri_complete)
 *    and approves the request.
 * 3. Poll oauthAccessToken with grantType 'urn:ietf:params:oauth:grant-type:device_code' and the
 *    deviceCode, waiting 'interval' seconds between attempts, until an access token is issued.
 *
 * Parameters:
 * clientId -> your OAuth application client_id (see the doc link below).
 * scope -> the application-level scope, for example 'crm' or 'ultraship'.
 *
 * Caveats:
 * - This call creates a pending device authorization on the server.  The device_code and user_code
 *   expire after expires_in seconds.
 *
 * The first step in implementing an OAuth authorization to your UltraCart Developer Application is
 * creating a Client ID and Secret. See the following doc for instructions on doing so:
 * https://ultracart.atlassian.net/wiki/spaces/ucdoc/pages/3488907265/Developer+Applications+-+Creating+a+Client+ID+and+Secret+for+an+OAuth+Application
 */
export class OauthDeviceAuthorize {
    public static async execute(): Promise<void> {
        const clientId: string = '5e31ce86e17f02015a35257c47151544'; // this is given to you when you create your application (see the doc link above)
        const scope: string = 'crm';

        try {
            const apiResponse: OauthDeviceAuthorizationResponse = await oauthApi.oauthDeviceAuthorize({
                clientId: clientId,
                scope: scope
            });

            const deviceCode = apiResponse.device_code; // keep this private, you poll oauthAccessToken with it
            const userCode = apiResponse.user_code; // show this to the merchant
            const verificationUri = apiResponse.verification_uri;
            const verificationUriComplete = apiResponse.verification_uri_complete; // the uri with the user code pre-filled
            const expiresIn = apiResponse.expires_in; // seconds until the codes expire
            const interval = apiResponse.interval; // minimum seconds to wait between polling requests

            console.log(`Visit ${verificationUri} and enter the code ${userCode}`);
            console.log(`Or visit ${verificationUriComplete}`);
        } catch (ex) {
            console.log(`Error: ${(ex as Error).message}`);
            console.log((ex as Error).stack);
        }
    }
}

// Optional: If you want to call the method
// OauthDeviceAuthorize.execute().then(() => {}).catch(error => console.error(error));
