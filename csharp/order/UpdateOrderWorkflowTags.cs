using System;
using System.Collections.Generic;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;
using Newtonsoft.Json;

namespace SdkSample.order
{
    /*
        Assigns and removes an accounts receivable tag with order.WorkflowTags.  See GetOrderWorkflowTags for the background.

        Update rules:
          - Leave a list null to leave that workflow's tag alone.
          - Send an empty list to remove the tag.
          - Send at most one tag that is not built-in.  It must be configured on that workflow's tags screen.
          - Built-in tags (Bad Transaction, High Fraud Score, Test Order, Capture Authorization) are ignored.
          - When workflow_tags is sent, it wins over the same values sent in order.Properties.
     */
    public class UpdateOrderWorkflowTags
    {
        public static void Execute()
        {
            OrderApi orderApi = new OrderApi(Constants.ApiKey);

            string expansion = "workflow_tags";
            string orderId = "DEMO-0009106326"; // an order in Accounts Receivable

            Order order = orderApi.GetOrder(orderId, expansion).Order;
            Console.WriteLine("Before: " + JsonConvert.SerializeObject(order.WorkflowTags));

            // 1. Assign "Called Customer".  The built-in "Test Order" sent alongside it is ignored.
            order.WorkflowTags = new OrderWorkflowTags
            {
                AccountsReceivableTags = new List<OrderTag>
                {
                    new OrderTag { TagValue = "Called Customer" },
                    new OrderTag { TagValue = "Test Order" }
                }
            };
            order = orderApi.UpdateOrder(orderId, order, expansion).Order;
            Console.WriteLine("After assigning: " + JsonConvert.SerializeObject(order.WorkflowTags));

            // 2. A tag that is not configured for the merchant is refused with a 400.
            order.WorkflowTags = new OrderWorkflowTags
            {
                AccountsReceivableTags = new List<OrderTag> { new OrderTag { TagValue = "Not A Configured Tag" } }
            };
            try
            {
                orderApi.UpdateOrder(orderId, order, expansion);
                Console.WriteLine("Unexpected: the unknown tag was accepted.");
            }
            catch (Exception ex)
            {
                Console.WriteLine("Unknown tag refused: " + ex.Message);
            }

            // 3. An empty list removes the tag.
            order.WorkflowTags = new OrderWorkflowTags { AccountsReceivableTags = new List<OrderTag>() };
            order = orderApi.UpdateOrder(orderId, order, expansion).Order;
            Console.WriteLine("After removing: " + JsonConvert.SerializeObject(order.WorkflowTags));
        }
    }
}
