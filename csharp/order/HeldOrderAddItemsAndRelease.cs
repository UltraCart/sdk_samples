using System;
using System.Collections.Generic;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.order
{
    /*
        OrderApi.HeldOrderAddItemsAndRelease() adds items to an order that is in the Hold stage and then releases the
        order from Hold so it continues on (normally to the Shipping Department).

        Parameters:
          orderId                     (required) an order currently in the Hold stage
          addItemsAndReleaseRequest   (required) items to add.  Each needs at least MerchantItemId and Quantity.
          expand                      (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/

        Caveats:
          - This changes the order.  The added items are FREE items, because payment has already been taken.
          - The order must be in the Hold stage.  Once released it is no longer held, so this only works once per order.
          - Requires the order_write scope.
     */
    public class HeldOrderAddItemsAndRelease
    {
        public static void Execute()
        {
            OrderApi orderApi = new OrderApi(Constants.ApiKey);

            string orderId = "DEMO-0009105942"; // an order in the Hold stage
            string expansion = "item";

            OrderAddItemsAndReleaseRequest addItemsAndReleaseRequest = new OrderAddItemsAndReleaseRequest
            {
                Items = new List<OrderItem> { new OrderItem { MerchantItemId = "PDF", Quantity = 1 } }
            };

            OrderResponse apiResponse = orderApi.HeldOrderAddItemsAndRelease(orderId, addItemsAndReleaseRequest, expansion);

            if (apiResponse.Error != null)
            {
                Console.Error.WriteLine(apiResponse.Error.DeveloperMessage);
                Console.Error.WriteLine(apiResponse.Error.UserMessage);
                return;
            }

            Order order = apiResponse.Order;
            Console.WriteLine(order.OrderId + " is now in stage: " + order.CurrentStage);
            foreach (OrderItem item in order.Items)
            {
                Console.WriteLine("  " + item.ItemIndex + ": " + item.MerchantItemId + " x " + item.Quantity);
            }
        }
    }
}
