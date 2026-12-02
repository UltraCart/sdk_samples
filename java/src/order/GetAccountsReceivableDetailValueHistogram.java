package order;

import com.ultracart.admin.v2.OrderApi;
import com.ultracart.admin.v2.util.ApiException;

public class GetAccountsReceivableDetailValueHistogram {
   /*
       OrderApi.getAccountsReceivableDetailValueHistogram() looks at the merchant's orders in the Accounts Receivable
       stage and counts how many times each value of one payment transaction detail appears.  For example, the detail
       "ucTransactionType" might produce {"Sale": 12, "Auth": 3}.

       This is primarily an internal API call.  It drives the autocomplete on the detail value input of the
       Accounts Receivable filter screen.  It is doubtful you would ever need to use it.

       Parameters:
         detail   (required) the name of a payment transaction detail, as found in order.payment.transactions[].details[].name
         gateway  (optional) limit the histogram to transactions on this gateway.  Valid gateway and detail names are
                  returned by getAccountsReceivableGatewayDetailNames().

       Caveats:
         - Read only.  Requires the order_read scope.
         - The SDK does not define a response model for this call, so the method returns void.  A successful call
           (no ApiException) is all the SDK reports back.
    */
   public static void execute() {
       OrderApi orderApi = new OrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

       String detail = "ucTransactionType";
       String gateway = null; // optional, set to a gateway name to limit the histogram to that gateway

       try {
           orderApi.getAccountsReceivableDetailValueHistogram(detail, gateway);
           System.out.println("Histogram for transaction detail '" + detail + "' retrieved successfully.");
       } catch (ApiException e) {
           System.err.println("Error retrieving the detail value histogram: " + e.getMessage());
           e.printStackTrace();
       }
   }
}
