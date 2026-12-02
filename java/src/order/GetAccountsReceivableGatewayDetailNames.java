package order;

import com.ultracart.admin.v2.OrderApi;
import com.ultracart.admin.v2.util.ApiException;

public class GetAccountsReceivableGatewayDetailNames {
   /*
       OrderApi.getAccountsReceivableGatewayDetailNames() looks at the merchant's orders in the Accounts Receivable
       stage and returns each payment gateway name found on their transactions, paired with the transaction detail
       names seen on that gateway.

       This is primarily an internal API call.  It drives the cascading gateway / detail name pickers on the
       Accounts Receivable filter screen.  The names it returns are the valid inputs for
       getAccountsReceivableDetailValueHistogram().  It is doubtful you would ever need to use it.

       Caveats:
         - Read only.  No parameters.  Requires the order_read scope.
         - The SDK does not define a response model for this call, so the method returns void.  A successful call
           (no ApiException) is all the SDK reports back.
    */
   public static void execute() {
       OrderApi orderApi = new OrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

       try {
           orderApi.getAccountsReceivableGatewayDetailNames();
           System.out.println("Accounts receivable gateway / detail names retrieved successfully.");
       } catch (ApiException e) {
           System.err.println("Error retrieving the gateway / detail names: " + e.getMessage());
           e.printStackTrace();
       }
   }
}
