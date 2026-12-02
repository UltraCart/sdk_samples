using System;
using System.Reflection;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.oauth
{
    public class OauthDeviceAuthorize
    {
        /*
         * OauthDeviceAuthorize starts an RFC 8628 device authorization flow for your UltraCart Developer
         * Application.  Use it for devices or tools that cannot host a browser redirect (command line tools,
         * desktop apps, hardware).
         *
         * 1. OauthDeviceAuthorize -> returns a device_code and a user_code.
         * 2. Display the user_code to the merchant, who visits verification_uri (or verification_uri_complete)
         *    and approves the request.
         * 3. Poll OauthAccessToken with grant_type 'urn:ietf:params:oauth:grant-type:device_code' and the
         *    device_code, waiting 'interval' seconds between attempts, until an access token is issued.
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
        public static void Execute()
        {
            Console.WriteLine("--- " + MethodBase.GetCurrentMethod()?.DeclaringType?.Name + " ---");

            string clientId = "5e31ce86e17f02015a35257c47151544"; // this is given to you when you create your application (see the doc link above)
            string scope = "crm";

            try
            {
                OauthApi oauthApi = new OauthApi(Constants.ApiKey);

                OauthDeviceAuthorizationResponse apiResponse = oauthApi.OauthDeviceAuthorize(clientId, scope);

                string deviceCode = apiResponse.DeviceCode; // keep this private, you poll OauthAccessToken with it
                string userCode = apiResponse.UserCode; // show this to the merchant
                string verificationUri = apiResponse.VerificationUri;
                string verificationUriComplete = apiResponse.VerificationUriComplete; // the uri with the user code pre-filled
                int expiresIn = apiResponse.ExpiresIn; // seconds until the codes expire
                int interval = apiResponse.Interval; // minimum seconds to wait between polling requests

                Console.WriteLine($"Visit {verificationUri} and enter the code {userCode}");
                Console.WriteLine($"Or visit {verificationUriComplete}");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
                Console.WriteLine(ex.StackTrace);
            }
        }
    }
}
