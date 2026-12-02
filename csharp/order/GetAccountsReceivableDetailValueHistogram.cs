using System;
using com.ultracart.admin.v2.Api;

namespace SdkSample.order
{
    /*
        OrderApi.GetAccountsReceivableDetailValueHistogram() looks at the merchant's orders in the Accounts Receivable
        stage and counts how many times each value of one payment transaction detail appears.  For example, the detail
        "ucTransactionType" might produce {"Sale": 12, "Auth": 3}.

        This is primarily an internal API call.  It drives the autocomplete on the detail value input of the
        Accounts Receivable filter screen.  It is doubtful you would ever need to use it.

        Parameters:
          detail   (required) the name of a payment transaction detail, as found in order.payment.transactions[].details[].name
          gateway  (optional) limit the histogram to transactions on this gateway.  Valid gateway and detail names are
                   returned by GetAccountsReceivableGatewayDetailNames().

        Caveats:
          - Read only.  Requires the order_read scope.
          - The SDK does not define a response model for this call, so the method returns void.  A successful call
            (no ApiException) is all the SDK reports back.
     */
    public class GetAccountsReceivableDetailValueHistogram
    {
        public static void Execute()
        {
            OrderApi orderApi = new OrderApi(Constants.ApiKey);

            string detail = "ucTransactionType";
            string gateway = null; // optional, set to a gateway name to limit the histogram to that gateway

            try
            {
                orderApi.GetAccountsReceivableDetailValueHistogram(detail, gateway);
                Console.WriteLine("Histogram for transaction detail '" + detail + "' retrieved successfully.");
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error retrieving the detail value histogram: " + ex.Message);
            }
        }
    }
}
