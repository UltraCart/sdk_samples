package auto_order;

import com.ultracart.admin.v2.AutoOrderApi;
import com.ultracart.admin.v2.models.*;
import com.ultracart.admin.v2.util.ApiException;

public class AttemptAutoOrderRebill {
    /*
     * attemptAutoOrderRebill attempts to rebill an auto order right now, using the payment information already
     * on the original order.  This is typically used after a rebill failed (for example a declined card) and the
     * customer has since resolved the problem.
     *
     * WARNING: this charges the customer.  It creates a rebill order when the charge succeeds.
     *
     * The attempt is refused if the auto order is scheduled to charge within the next five minutes, or if it was
     * already billed within the last 24 hours.  Both rules guard against double charging.
     * The call runs synchronously and may take some time while the payment gateway is contacted.
     * A declined card is NOT an API error.  Check rebill_attempted, rebill_success, rebill_order_id and
     * failure_reason on the response to learn what happened.
     *
     * If the card needs to be replaced first, see updateAutoOrderPayment (which can also attempt the rebill).
     */
    public static void execute() {
        AutoOrderApi autoOrderApi = new AutoOrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
        int autoOrderOid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

        try {
            AutoOrderRebillResponse apiResponse = autoOrderApi.attemptAutoOrderRebill(autoOrderOid, expand);

            System.out.println("Rebill attempted: " + apiResponse.getRebillAttempted());
            System.out.println("Rebill success: " + apiResponse.getRebillSuccess());
            if (Boolean.TRUE.equals(apiResponse.getRebillSuccess())) {
                System.out.println("Rebill order id: " + apiResponse.getRebillOrderId());
            } else {
                System.out.println("Failure reason: " + apiResponse.getFailureReason());
            }
            System.out.println(apiResponse.getAutoOrder());
        } catch (ApiException e) {
            System.err.println("Exception when calling AutoOrderApi#attemptAutoOrderRebill");
            e.printStackTrace();
        }
    }
}
