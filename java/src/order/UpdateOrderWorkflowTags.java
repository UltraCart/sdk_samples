package order;

import com.ultracart.admin.v2.OrderApi;
import com.ultracart.admin.v2.models.Order;
import com.ultracart.admin.v2.models.OrderResponse;
import com.ultracart.admin.v2.models.OrderTag;
import com.ultracart.admin.v2.models.OrderWorkflowTags;
import com.ultracart.admin.v2.util.ApiException;

import java.util.ArrayList;
import java.util.Arrays;

/*
    Assigns and removes an accounts receivable tag with order.workflow_tags.  See GetOrderWorkflowTags for the background.

    Update rules:
      - Leave an array null to leave that workflow's tag alone.
      - Send an empty array to remove the tag.
      - Send at most one tag that is not built-in.  It must be configured on that workflow's tags screen.
      - Built-in tags (Bad Transaction, High Fraud Score, Test Order, Capture Authorization) are ignored.
      - When workflow_tags is sent, it wins over the same values sent in order.properties.
 */
public class UpdateOrderWorkflowTags {

    public static void execute() throws ApiException {
        OrderApi orderApi = new OrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String expansion = "workflow_tags";
        String orderId = "DEMO-0009106326"; // an order in Accounts Receivable

        Order order = orderApi.getOrder(orderId, expansion).getOrder();
        System.out.println("Before: " + order.getWorkflowTags());

        // 1. Assign "Called Customer".  The built-in "Test Order" sent alongside it is ignored.
        OrderWorkflowTags workflowTags = new OrderWorkflowTags();
        workflowTags.setAccountsReceivableTags(Arrays.asList(tag("Called Customer"), tag("Test Order")));
        order.setWorkflowTags(workflowTags);

        OrderResponse apiResponse = orderApi.updateOrder(orderId, order, expansion);
        order = apiResponse.getOrder();
        System.out.println("After assigning: " + order.getWorkflowTags());

        // 2. A tag that is not configured for the merchant is refused with a 400.
        workflowTags = new OrderWorkflowTags();
        workflowTags.setAccountsReceivableTags(Arrays.asList(tag("Not A Configured Tag")));
        order.setWorkflowTags(workflowTags);
        try {
            orderApi.updateOrder(orderId, order, expansion);
            System.out.println("Unexpected: the unknown tag was accepted.");
        } catch (ApiException e) {
            System.out.println("Unknown tag refused: HTTP " + e.getCode() + " " + e.getResponseBody());
        }

        // 3. An empty array removes the tag.
        workflowTags = new OrderWorkflowTags();
        workflowTags.setAccountsReceivableTags(new ArrayList<>());
        order.setWorkflowTags(workflowTags);

        apiResponse = orderApi.updateOrder(orderId, order, expansion);
        System.out.println("After removing: " + apiResponse.getOrder().getWorkflowTags());
    }

    private static OrderTag tag(String value) {
        OrderTag tag = new OrderTag();
        tag.setTagValue(value);
        return tag;
    }
}
