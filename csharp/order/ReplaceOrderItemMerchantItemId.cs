using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.order
{
    /*
        OrderApi.ReplaceOrderItemMerchantItemId() swaps the item id on one order item for another merchant item id,
        leaving every other attribute and property of that item unchanged.
        It is a custom method created for a merchant who needed to correct item ids after shipping errors.
        It is doubtful you will ever need this method.

        Parameters:
          orderId                     (required) the order to change
          replaceOrderItemIdRequest   (required):
              OrderId                      the same order id
              ItemIndex                    which order item to change.  Must match order.Items[].ItemIndex
              MerchantItemId               the item id currently on that order item
              ReplacementMerchantItemId    the item id to put in its place
          expand                      (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/

        Caveats:
          - This changes the order.
          - Requires the order_write scope.
     */
    public class ReplaceOrderItemMerchantItemId
    {
        public static void Execute()
        {
            OrderApi orderApi = new OrderApi(Constants.ApiKey);

            string orderId = "DEMO-0009106442";
            string expansion = "item";

            ReplaceOrderItemIdRequest replaceRequest = new ReplaceOrderItemIdRequest
            {
                OrderId = orderId,
                ItemIndex = 1,
                MerchantItemId = "BONE",
                ReplacementMerchantItemId = "SHIRT"
            };

            OrderResponse apiResponse = orderApi.ReplaceOrderItemMerchantItemId(orderId, replaceRequest, expansion);

            if (apiResponse.Error != null)
            {
                Console.Error.WriteLine(apiResponse.Error.DeveloperMessage);
                Console.Error.WriteLine(apiResponse.Error.UserMessage);
                return;
            }

            foreach (OrderItem item in apiResponse.Order.Items)
            {
                Console.WriteLine(item.ItemIndex + ": " + item.MerchantItemId);
            }
        }
    }
}
