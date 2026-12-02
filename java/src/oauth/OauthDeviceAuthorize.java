package oauth;

import com.ultracart.admin.v2.OauthApi;
import com.ultracart.admin.v2.models.OauthDeviceAuthorizationResponse;
import com.ultracart.admin.v2.util.ApiException;
import common.Constants;

public class OauthDeviceAuthorize {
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
    public static void execute() {
        System.out.println("--- " + OauthDeviceAuthorize.class.getSimpleName() + " ---");

        String clientId = "5e31ce86e17f02015a35257c47151544"; // this is given to you when you create your application (see the doc link above)
        String scope = "crm";

        try {
            OauthApi oauthApi = new OauthApi(Constants.API_KEY, Constants.VERIFY_SSL_FLAG, Constants.DEBUG_MODE);

            OauthDeviceAuthorizationResponse apiResponse = oauthApi.oauthDeviceAuthorize(clientId, scope);

            String deviceCode = apiResponse.getDeviceCode(); // keep this private, you poll oauthAccessToken with it
            String userCode = apiResponse.getUserCode(); // show this to the merchant
            String verificationUri = apiResponse.getVerificationUri();
            String verificationUriComplete = apiResponse.getVerificationUriComplete(); // the uri with the user code pre-filled
            Integer expiresIn = apiResponse.getExpiresIn(); // seconds until the codes expire
            Integer interval = apiResponse.getInterval(); // minimum seconds to wait between polling requests

            System.out.println("Visit " + verificationUri + " and enter the code " + userCode);
            System.out.println("Or visit " + verificationUriComplete);
        } catch (ApiException ex) {
            System.out.println("Error: " + ex.getMessage());
            System.out.println(ex.getResponseBody());
            ex.printStackTrace();
        }
    }
}
