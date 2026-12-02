package affiliate;

import com.ultracart.admin.v2.AffiliateApi;
import com.ultracart.admin.v2.models.Affiliate;
import com.ultracart.admin.v2.models.AffiliateResponse;
import com.ultracart.admin.v2.util.ApiException;

public class DeleteAffiliate {
    /*
     * deleteAffiliate disables an affiliate within the active affiliate program (a soft delete). The
     * affiliate's click and ledger history is preserved; they simply stop appearing in the default
     * active-only listings.
     *
     * To stay self-contained this sample first inserts a throwaway affiliate, then deletes it using the
     * oid returned from the insert. In your own code you would already have the oid.
     * This call changes data. Requires the affiliate_write permission.
     */
    public static void execute() {
        System.out.println("--- " + DeleteAffiliate.class.getSimpleName() + " ---");

        try {
            AffiliateApi affiliateApi = new AffiliateApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            // Insert an affiliate so we have something to delete.
            Affiliate affiliate = new Affiliate();
            affiliate.setFirstName("Delete");
            affiliate.setLastName("Sample");
            affiliate.setEmail("delete.sample@example.com");
            affiliate.setStatus(Affiliate.StatusEnum.ACTIVE);

            AffiliateResponse insertResponse = affiliateApi.insertAffiliate(affiliate, null, null);
            Integer affiliateOid = insertResponse.getAffiliate().getAffiliateOid();
            System.out.println("Inserted temporary affiliate, oid = " + affiliateOid);

            // Now disable (soft delete) it.
            affiliateApi.deleteAffiliate(affiliateOid);
            System.out.println("Deleted (disabled) affiliate oid = " + affiliateOid);
        } catch (ApiException e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
