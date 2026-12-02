package affiliate;

import com.ultracart.admin.v2.AffiliateApi;
import com.ultracart.admin.v2.util.ApiException;

public class SendAffiliateWelcomeEmail {
    /*
     * sendAffiliateWelcomeEmail sends a welcome email to the specified affiliate using the welcome letter
     * configured on the merchant's active affiliate program. The only parameter is the affiliate oid.
     * Nothing is returned on success.
     *
     * Caveats:
     * - This sends a real email to the affiliate's email address every time it is called.
     * - Requires the affiliate_write permission.
     * - If you are creating a new affiliate, insertAffiliate accepts an optional send_welcome_email flag
     *   that does the same thing as part of the insert.
     *
     * Replace the affiliate oid below with one of your own. To find one, call getAffiliatesByQuery.
     */
    public static void execute() {
        System.out.println("--- " + SendAffiliateWelcomeEmail.class.getSimpleName() + " ---");

        try {
            AffiliateApi affiliateApi = new AffiliateApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            int affiliateOid = 94822;

            affiliateApi.sendAffiliateWelcomeEmail(affiliateOid);
            System.out.println("Welcome email sent to affiliate oid = " + affiliateOid);
        } catch (ApiException e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
