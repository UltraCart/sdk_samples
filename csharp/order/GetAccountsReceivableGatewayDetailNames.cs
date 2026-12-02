using System;
using com.ultracart.admin.v2.Api;

namespace SdkSample.order
{
    /*
        OrderApi.GetAccountsReceivableGatewayDetailNames() looks at the merchant's orders in the Accounts Receivable
        stage and returns each payment gateway name found on their transactions, paired with the transaction detail
        names seen on that gateway.

        This is primarily an internal API call.  It drives the cascading gateway / detail name pickers on the
        Accounts Receivable filter screen.  The names it returns are the valid inputs for
        GetAccountsReceivableDetailValueHistogram().  It is doubtful you would ever need to use it.

        Caveats:
          - Read only.  No parameters.  Requires the order_read scope.
          - The SDK does not define a response model for this call, so the method returns void.  A successful call
            (no ApiException) is all the SDK reports back.
     */
    public class GetAccountsReceivableGatewayDetailNames
    {
        public static void Execute()
        {
            OrderApi orderApi = new OrderApi(Constants.ApiKey);

            try
            {
                orderApi.GetAccountsReceivableGatewayDetailNames();
                Console.WriteLine("Accounts receivable gateway / detail names retrieved successfully.");
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error retrieving the gateway / detail names: " + ex.Message);
            }
        }
    }
}
