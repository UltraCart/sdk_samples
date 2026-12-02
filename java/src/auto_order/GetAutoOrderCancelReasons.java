package auto_order;

import com.ultracart.admin.v2.AutoOrderApi;
import com.ultracart.admin.v2.models.AutoOrderCancelReason;
import com.ultracart.admin.v2.models.AutoOrderCancelReasonsResponse;
import com.ultracart.admin.v2.util.ApiException;
import common.Constants;

public class GetAutoOrderCancelReasons {
    /*
     * Retrieves the list of cancel reasons that can be presented to customers when
     * cancelling an auto order (e.g., in MyAccount). Each reason includes the reason
     * text, an optional MyAccount alternate description, and whether the reason is
     * visible in MyAccount.
     *
     * This call takes no parameters and is read-only.
     */
    public static void execute() {
        System.out.println("--- " + GetAutoOrderCancelReasons.class.getSimpleName() + " ---");

        try {
            AutoOrderApi autoOrderApi = new AutoOrderApi(Constants.API_KEY, Constants.VERIFY_SSL_FLAG, Constants.DEBUG_MODE);

            AutoOrderCancelReasonsResponse response = autoOrderApi.getAutoOrderCancelReasons();

            for (AutoOrderCancelReason cancelReason : response.getCancelReasons()) {
                System.out.println(cancelReason);
            }
        } catch (ApiException ex) {
            System.out.println("Error: " + ex.getMessage());
            System.out.println(ex.getResponseBody());
            ex.printStackTrace();
        }
    }
}
