using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.order
{
    public class AssignToAffiliate
    {
        /*
         * OrderApi.AssignToAffiliate() will assign an affiliate and (optionally) affiliate sub_id to an order.
         * You may do this manually in the backend here:
         * At https://secure.ultracart.com/merchant/orderprocessing/util/reviewOrdersLoad.do
         * click on a single order, then from the left menu, choose Tools -> Assign to Affiliate
         *
         * This will only work if you have affiliates turned on for your merchant account.  Affiliates are not
         * active by default because they require setup and configuration.
         *
         * This call changes the order.  The affiliate may be identified by affiliate_id (the affiliate oid)
         * or by affiliate_email.
         */
        public static void Execute()
        {
            try
            {
                OrderApi orderApi = new OrderApi(Constants.ApiKey);

                string orderId = "DEMO-0009105981";
                string expand = "affiliate";

                OrderAssignToAffiliateRequest req = new OrderAssignToAffiliateRequest();
                req.AffiliateId = 94822;
                req.AffiliateSubId = "bobby";

                OrderResponse apiResponse = orderApi.AssignToAffiliate(orderId, req, expand);
                Console.WriteLine(apiResponse);

                // Check for errors
                if (apiResponse.Error != null)
                {
                    Console.Error.WriteLine(apiResponse.Error.DeveloperMessage);
                    Console.Error.WriteLine(apiResponse.Error.UserMessage);
                    Console.WriteLine("Assignment could not be made. See error log.");
                    return;
                }

                // Check success
                if (apiResponse.Success == true)
                {
                    Console.WriteLine("Order was assigned successfully.");
                }
            }
            catch (Exception e)
            {
                Console.Error.WriteLine("API Exception: " + e.Message);
                Console.WriteLine("Order could not be assigned due to an API error.");
            }
        }
    }
}
