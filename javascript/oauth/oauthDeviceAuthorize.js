import {oauthApi} from '../api.js';

/*
 * oauthDeviceAuthorize starts an RFC 8628 device authorization flow for your UltraCart Developer
 * Application.  Use it for devices or tools that cannot host a browser redirect (command line tools,
 * desktop apps, hardware).
 *
 * 1. oauthDeviceAuthorize -> returns a device_code and a user_code.
 * 2. Display the user_code to the merchant, who visits verification_uri (or verification_uri_complete)
 *    and approves the request.
 * 3. Poll oauthAccessToken with grant_type 'urn:ietf:params:oauth:grant-type:device_code' and the
 *    device_code, waiting 'interval' seconds between attempts, until an access token is issued.
 *
 * Parameters:
 * client_id -> your OAuth application client_id (see the doc link below).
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
    static async execute() {
        const clientId = '5e31ce86e17f02015a35257c47151544'; // this is given to you when you create your application (see the doc link above)
        const scope = 'crm';

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                oauthApi.oauthDeviceAuthorize(clientId, scope, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            // apiResponse is an OauthDeviceAuthorizationResponse object.
            const deviceCode = apiResponse.device_code; // keep this private, you poll oauthAccessToken with it
            const userCode = apiResponse.user_code; // show this to the merchant
            const verificationUri = apiResponse.verification_uri;
            const verificationUriComplete = apiResponse.verification_uri_complete; // the uri with the user code pre-filled
            const expiresIn = apiResponse.expires_in; // seconds until the codes expire
            const interval = apiResponse.interval; // minimum seconds to wait between polling requests

            console.log(`Visit ${verificationUri} and enter the code ${userCode}`);
            console.log(`Or visit ${verificationUriComplete}`);
        } catch (ex) {
            console.log(`Error: ${ex.message}`);
            console.log(ex.stack);
        }
    }
}

// Optional: If you want to call the method
// OauthDeviceAuthorize.execute().then(() => {}).catch(error => console.error(error));
