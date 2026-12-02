package oauth;

import com.ultracart.admin.v2.OauthApi;
import com.ultracart.admin.v2.util.ApiException;
import common.Constants;

public class OauthMe {
    /*
     * oauthMe identifies the UltraCart merchant account that authorized your Developer Application, along
     * with the permissions that were granted.  Call it right after exchanging your authorization code (see
     * OauthAccessToken.java) so you can show the connected account to your user and map it in your system.
     *
     * This call takes no parameters and is read-only.
     *
     * Caveats:
     * - This endpoint requires an OAuth access token.  Any OAuth access token may call it regardless of the
     *   permissions it holds.  A simple API key is not accepted, so configure your api client with the
     *   access token returned by oauthAccessToken before calling it.
     * - The granted permissions are the ones the merchant approved when they authorized your application.
     *   They may be narrower than what your application requests today, so read this list rather than
     *   assuming your configured permissions.
     * - The SDK declares no response model for this call, so the method returns void.  The JSON body is
     *   only visible in the raw HTTP response.
     *
     * The first step in implementing an OAuth authorization to your UltraCart Developer Application is
     * creating a Client ID and Secret. See the following doc for instructions on doing so:
     * https://ultracart.atlassian.net/wiki/spaces/ucdoc/pages/3488907265/Developer+Applications+-+Creating+a+Client+ID+and+Secret+for+an+OAuth+Application
     */
    public static void execute() {
        System.out.println("--- " + OauthMe.class.getSimpleName() + " ---");

        try {
            OauthApi oauthApi = new OauthApi(Constants.API_KEY, Constants.VERIFY_SSL_FLAG, Constants.DEBUG_MODE);

            oauthApi.oauthMe();

            System.out.println("oauthMe call succeeded.");
        } catch (ApiException ex) {
            System.out.println("Error: " + ex.getMessage());
            System.out.println(ex.getResponseBody());
            ex.printStackTrace();
        }
    }
}
