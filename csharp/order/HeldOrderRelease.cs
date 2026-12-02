using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.order
{
    /*
        OrderApi.HeldOrderRelease() releases an order from the Hold stage so it continues on (normally to the
        Shipping Department).  To add free items to the order at the same time, see HeldOrderAddItemsAndRelease.

        Parameters:
          orderId  (required) an order currently in the Hold stage
          expand   (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/

        Caveats:
          - This changes the order stage.  Once released the order is no longer held, so this only works once per order.
          - Requires the order_write scope.
     */
    public class HeldOrderRelease
    {
        public static void Execute()
        {
            OrderApi orderApi = new OrderApi(Constants.ApiKey);

            string orderId = "DEMO-0009105942"; // an order in the Hold stage
            string expansion = "summary";

            OrderResponse apiResponse = orderApi.HeldOrderRelease(orderId, expansion);

            if (apiResponse.Error != null)
            {
                Console.Error.WriteLine(apiResponse.Error.DeveloperMessage);
                Console.Error.WriteLine(apiResponse.Error.UserMessage);
                return;
            }

            Order order = apiResponse.Order;
            Console.WriteLine(order.OrderId + " is now in stage: " + order.CurrentStage);
        }
    }
}
