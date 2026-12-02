package affiliate;

import com.ultracart.admin.v2.AffiliateApi;
import com.ultracart.admin.v2.models.Affiliate;
import com.ultracart.admin.v2.models.AffiliateQuery;
import com.ultracart.admin.v2.models.AffiliateResponse;
import com.ultracart.admin.v2.models.AffiliatesResponse;
import com.ultracart.admin.v2.util.ApiException;

import java.util.List;

public class GetAffiliate {
    /*
     * getAffiliate retrieves a single affiliate by its oid. Use the optional expand parameter to
     * control which child objects are returned.
     *
     * To stay self-contained this sample first queries for an affiliate, then re-reads it by oid. In
     * your own code you would already have the oid.
     * Requires the affiliate_read permission.
     */
    public static void execute() {
        System.out.println("--- " + GetAffiliate.class.getSimpleName() + " ---");

        try {
            AffiliateApi affiliateApi = new AffiliateApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            // Find an affiliate to read.
            AffiliateQuery query = new AffiliateQuery();
            query.setStatus(AffiliateQuery.StatusEnum.ACTIVE);
            AffiliatesResponse queryResponse = affiliateApi.getAffiliatesByQuery(query, 1, 0, "affiliate_oid");

            List<Affiliate> affiliates = queryResponse.getAffiliates();
            if (affiliates == null || affiliates.isEmpty()) {
                System.out.println("No affiliates found to retrieve. Run InsertAffiliate first.");
                return;
            }

            Integer affiliateOid = affiliates.get(0).getAffiliateOid();

            AffiliateResponse apiResponse = affiliateApi.getAffiliate(affiliateOid, null);
            Affiliate affiliate = apiResponse.getAffiliate();

            System.out.println("Affiliate oid " + affiliate.getAffiliateOid());
            System.out.println("  Name:   " + affiliate.getFirstName() + " " + affiliate.getLastName());
            System.out.println("  Email:  " + affiliate.getEmail());
            System.out.println("  Status: " + affiliate.getStatus());
        } catch (ApiException e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
