using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.auto_order
{
    public class AttemptAutoOrderRebill
    {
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
        public static void Execute()
        {
            AutoOrderApi autoOrderApi = new AutoOrderApi(Constants.ApiKey);

            string expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
            int autoOrderOid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

            AutoOrderRebillResponse apiResponse = autoOrderApi.AttemptAutoOrderRebill(autoOrderOid, expand);

            System.Console.WriteLine("Rebill attempted: " + apiResponse.RebillAttempted);
            System.Console.WriteLine("Rebill success: " + apiResponse.RebillSuccess);
            if (apiResponse.RebillSuccess == true)
            {
                System.Console.WriteLine("Rebill order id: " + apiResponse.RebillOrderId);
            }
            else
            {
                System.Console.WriteLine("Failure reason: " + apiResponse.FailureReason);
            }
            System.Console.WriteLine(apiResponse.AutoOrder);
        }
    }
}
