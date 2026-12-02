package affiliate;

import com.ultracart.admin.v2.AffiliateApi;
import com.ultracart.admin.v2.models.Affiliate;
import com.ultracart.admin.v2.models.AffiliateQuery;
import com.ultracart.admin.v2.models.AffiliatesResponse;
import com.ultracart.admin.v2.util.ApiException;

import java.util.ArrayList;
import java.util.List;

public class GetAffiliatesByQuery {
    /*
     * getAffiliatesByQuery returns the affiliates that match the supplied criteria. Every field on the
     * AffiliateQuery is optional, but you must supply at least one; an empty query returns a 400 bad
     * request. Pagination and sort are passed as the limit, offset, and sort parameters.
     *
     * This sample searches for active affiliates and prints the first page of results.
     * Requires the affiliate_read permission.
     */
    public static void execute() {
        System.out.println("--- " + GetAffiliatesByQuery.class.getSimpleName() + " ---");

        try {
            AffiliateApi affiliateApi = new AffiliateApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            AffiliateQuery query = new AffiliateQuery();
            query.setStatus(AffiliateQuery.StatusEnum.ACTIVE);

            int limit = 100;
            int offset = 0;
            String sort = "affiliate_oid";

            AffiliatesResponse apiResponse = affiliateApi.getAffiliatesByQuery(query, limit, offset, sort);

            List<Affiliate> affiliates = apiResponse.getAffiliates() != null ? apiResponse.getAffiliates() : new ArrayList<>();
            System.out.println("Found " + affiliates.size() + " active affiliate(s)");
            for (Affiliate affiliate : affiliates) {
                System.out.println("  oid " + affiliate.getAffiliateOid() + " - " + affiliate.getFirstName() + " "
                        + affiliate.getLastName() + " <" + affiliate.getEmail() + ">");
            }
        } catch (ApiException e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
