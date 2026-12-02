using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;
using Newtonsoft.Json;

namespace SdkSample.order
{
    /*
        order.workflow_tags holds the tags used by three order management workflows:

            accounts_receivable_tags   Order Management > Accounts Receivable
            hold_tags                  Order Management > Hold
            preorder_tags              Order Management > Pre-orders

        Each workflow stores at most one tag that you assign.  The tag must be configured on that workflow's tags screen.

        Accounts receivable and hold also return built-in tags that UltraCart calculates while the order is in that stage:
            Bad Transaction, High Fraud Score, Test Order, Capture Authorization
        Built-in tags are read only.  They are ignored if you send them on an update.

        WorkflowTags is only returned when you ask for it with the "workflow_tags" expansion (or "all").
     */
    public class GetOrderWorkflowTags
    {
        public static void Execute()
        {
            OrderApi orderApi = new OrderApi(Constants.ApiKey);

            string expansion = "workflow_tags";

            string[] orderIds =
            {
                "DEMO-0009106000", // Accounts Receivable test order: built-in "Test Order" in AccountsReceivableTags
                "DEMO-0009105942", // Hold test order: built-in "Test Order" in HoldTags
                "DEMO-0009104474", // Pre-ordered: assigned tag in PreorderTags
                "DEMO-0009103747"  // Rejected: still has its assigned accounts receivable tag, but no built-in tags
            };

            foreach (string orderId in orderIds)
            {
                Order order = orderApi.GetOrder(orderId, expansion).Order;

                Console.WriteLine(orderId + " (" + order.CurrentStage + ")");
                Console.WriteLine(order.WorkflowTags == null
                    ? "  no workflow tags"
                    : JsonConvert.SerializeObject(order.WorkflowTags, Formatting.Indented));
            }
        }
    }
}
