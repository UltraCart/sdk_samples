package affiliate;

import com.ultracart.admin.v2.AffiliateApi;
import com.ultracart.admin.v2.models.Affiliate;
import com.ultracart.admin.v2.models.AffiliateResponse;
import com.ultracart.admin.v2.util.ApiException;

public class UpdateAffiliate {
    /*
     * updateAffiliate replaces an existing affiliate. This is a full replacement (PUT): any field you
     * omit is reset to its default, with the single exception of password, which is left unchanged when
     * not supplied. The safe pattern is therefore get -> modify -> update.
     *
     * To stay self-contained this sample first inserts an affiliate, then updates its company name.
     * This call changes data. Requires the affiliate_write permission.
     */
    public static void execute() {
        System.out.println("--- " + UpdateAffiliate.class.getSimpleName() + " ---");

        try {
            AffiliateApi affiliateApi = new AffiliateApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            // Insert one so we have something to update.
            Affiliate newAffiliate = new Affiliate();
            newAffiliate.setFirstName("Update");
            newAffiliate.setLastName("Sample");
            newAffiliate.setEmail("update.sample@example.com");
            newAffiliate.setStatus(Affiliate.StatusEnum.ACTIVE);

            AffiliateResponse insertResponse = affiliateApi.insertAffiliate(newAffiliate, null, null);
            Integer affiliateOid = insertResponse.getAffiliate().getAffiliateOid();
            System.out.println("Inserted affiliate oid = " + affiliateOid);

            // Re-read it, change a field, and write the whole object back.
            Affiliate existing = affiliateApi.getAffiliate(affiliateOid, null).getAffiliate();
            existing.setCompanyName("Updated Company Name LLC");

            Affiliate updated = affiliateApi.updateAffiliate(affiliateOid, existing, null).getAffiliate();
            System.out.println("Updated affiliate oid = " + updated.getAffiliateOid());
            System.out.println("  Company is now: " + updated.getCompanyName());
        } catch (ApiException e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
