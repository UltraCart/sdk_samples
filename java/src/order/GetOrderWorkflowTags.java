package order;

import com.ultracart.admin.v2.OrderApi;
import com.ultracart.admin.v2.models.Order;
import com.ultracart.admin.v2.models.OrderWorkflowTags;
import com.ultracart.admin.v2.util.ApiException;

/*
    order.workflow_tags holds the tags used by three order management workflows:

        accounts_receivable_tags   Order Management > Accounts Receivable
        hold_tags                  Order Management > Hold
        preorder_tags              Order Management > Pre-orders

    Each workflow stores at most one tag that you assign.  The tag must be configured on that workflow's tags screen.

    Accounts receivable and hold also return built-in tags that UltraCart calculates while the order is in that stage:
        Bad Transaction, High Fraud Score, Test Order, Capture Authorization
    Built-in tags are read only.  They are ignored if you send them on an update.

    workflow_tags is only returned when you ask for it with the "workflow_tags" expansion (or "all").
 */
public class GetOrderWorkflowTags {

    public static void execute() throws ApiException {
        OrderApi orderApi = new OrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String expansion = "workflow_tags";

        String[] orderIds = {
                "DEMO-0009106000", // Accounts Receivable test order: built-in "Test Order" in accounts_receivable_tags
                "DEMO-0009105942", // Hold test order: built-in "Test Order" in hold_tags
                "DEMO-0009104474", // Pre-ordered: assigned tag in preorder_tags
                "DEMO-0009103747"  // Rejected: still has its assigned accounts receivable tag, but no built-in tags
        };

        for (String orderId : orderIds) {
            Order order = orderApi.getOrder(orderId, expansion).getOrder();
            OrderWorkflowTags workflowTags = order.getWorkflowTags();

            System.out.println(orderId + " (" + order.getCurrentStage() + ")");
            System.out.println(workflowTags == null ? "  no workflow tags" : workflowTags.toString());
        }
    }
}
