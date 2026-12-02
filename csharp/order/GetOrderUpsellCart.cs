using System;
using System.Collections.Generic;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;
using Newtonsoft.Json;

namespace SdkSample.order
{
    /*
        OrderApi.GetOrderUpsellCart() creates a new shopping cart using cloned information from an existing order, but
        with the items and coupons you specify.  Use it to build a post-purchase upsell offer for a customer.

        Parameters:
          orderId             (required) the order to clone the cart information from
          upsellCartRequest   (required) the cart contents:
              Items          the items (ItemId and Quantity) to put in the new cart
              CouponCodes    coupons to apply to the new cart
              CheckoutUrl    (optional) a checkout URL to return the customer to
          expand              (optional) the expansion to apply to the returned object.  See https://www.ultracart.com/api/

        Caveats:
          - Despite the "Get" in the name, this is a PUT that creates a new cart every time it is called.
          - Requires the order_read scope.
     */
    public class GetOrderUpsellCart
    {
        public static void Execute()
        {
            OrderApi orderApi = new OrderApi(Constants.ApiKey);

            string orderId = "DEMO-0009106442";

            OrderUpsellCartRequest upsellCartRequest = new OrderUpsellCartRequest
            {
                Items = new List<CartItem> { new CartItem { ItemId = "SHIRT", Quantity = 1 } },
                CouponCodes = new List<string> { "10POFF" }
            };

            OrderResponse apiResponse = orderApi.GetOrderUpsellCart(orderId, upsellCartRequest);

            if (apiResponse.Error != null)
            {
                Console.Error.WriteLine(apiResponse.Error.DeveloperMessage);
                Console.Error.WriteLine(apiResponse.Error.UserMessage);
                return;
            }

            Console.WriteLine(JsonConvert.SerializeObject(apiResponse, Formatting.Indented));
        }
    }
}
