package affiliate;

import com.ultracart.admin.v2.AffiliateApi;
import com.ultracart.admin.v2.models.Affiliate;
import com.ultracart.admin.v2.models.AffiliateResponse;
import com.ultracart.admin.v2.util.ApiException;

public class InsertAffiliate {
    /*
     * insertAffiliate creates a single affiliate within the merchant's active affiliate program. Only
     * a handful of fields are required to get started; the rest default sensibly (status defaults to
     * Active).
     *
     * This sample inserts a new affiliate and prints the oid assigned by the server.
     * This call changes data. Requires the affiliate_write permission.
     */
    public static void execute() {
        System.out.println("--- " + InsertAffiliate.class.getSimpleName() + " ---");

        Affiliate affiliate = new Affiliate();
        affiliate.setFirstName("Sample");
        affiliate.setLastName("Affiliate");
        affiliate.setCompanyName("Sample Affiliate LLC");
        affiliate.setEmail("sample.affiliate@example.com");
        affiliate.setCity("Atlanta");
        affiliate.setState("GA");
        affiliate.setPostalCode("30303");
        affiliate.setCountryCode("US");
        affiliate.setStatus(Affiliate.StatusEnum.ACTIVE);

        try {
            AffiliateApi affiliateApi = new AffiliateApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            AffiliateResponse apiResponse = affiliateApi.insertAffiliate(affiliate, null, null);
            Affiliate created = apiResponse.getAffiliate();
            System.out.println("Inserted affiliate, oid = " + created.getAffiliateOid());
            System.out.println("  " + created.getFirstName() + " " + created.getLastName() + " <" + created.getEmail() + ">");
        } catch (ApiException e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
