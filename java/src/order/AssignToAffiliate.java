package order;

import com.ultracart.admin.v2.OrderApi;
import com.ultracart.admin.v2.models.OrderAssignToAffiliateRequest;
import com.ultracart.admin.v2.models.OrderResponse;
import com.ultracart.admin.v2.util.ApiException;

public class AssignToAffiliate {
    /*
     * OrderApi.assignToAffiliate() will assign an affiliate and (optionally) affiliate sub_id to an order.
     * You may do this manually in the backend here:
     * At https://secure.ultracart.com/merchant/orderprocessing/util/reviewOrdersLoad.do
     * click on a single order, then from the left menu, choose Tools -> Assign to Affiliate
     *
     * This will only work if you have affiliates turned on for your merchant account.  Affiliates are not
     * active by default because they require setup and configuration.
     *
     * This call changes the order.  The affiliate may be identified by affiliate_id (the affiliate oid)
     * or by affiliate_email.
     */
    public static void execute() {
        try {
            OrderApi orderApi = new OrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            String orderId = "DEMO-0009105981";
            String expand = "affiliate";

            OrderAssignToAffiliateRequest req = new OrderAssignToAffiliateRequest();
            req.setAffiliateId(94822);
            req.setAffiliateSubId("bobby");

            OrderResponse apiResponse = orderApi.assignToAffiliate(orderId, req, expand);
            System.out.println(apiResponse);

            // Check for errors
            if (apiResponse.getError() != null) {
                System.err.println(apiResponse.getError().getDeveloperMessage());
                System.err.println(apiResponse.getError().getUserMessage());
                System.out.println("Assignment could not be made. See error log.");
                return;
            }

            // Check success
            if (Boolean.TRUE.equals(apiResponse.getSuccess())) {
                System.out.println("Order was assigned successfully.");
            }

        } catch (ApiException e) {
            System.err.println("API Exception: " + e.getMessage());
            System.out.println("Order could not be assigned due to an API error.");
        }
    }
}
