import {orderApi} from '../api.js';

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
export class GetOrderWorkflowTags {
    static async execute() {
        const expansion = "workflow_tags";

        const orderIds = [
            "DEMO-0009106000", // Accounts Receivable test order: built-in "Test Order" in accounts_receivable_tags
            "DEMO-0009105942", // Hold test order: built-in "Test Order" in hold_tags
            "DEMO-0009104474", // Pre-ordered: assigned tag in preorder_tags
            "DEMO-0009103747"  // Rejected: still has its assigned accounts receivable tag, but no built-in tags
        ];

        for (const orderId of orderIds) {
            const orderResponse = await new Promise((resolve, reject) => {
                orderApi.getOrder(orderId, {_expand: expansion}, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            const order = orderResponse.order;
            console.log(`${orderId} (${order.current_stage})`);
            console.log(order.workflow_tags === undefined ? "  no workflow tags" : JSON.stringify(order.workflow_tags, null, 2));
        }
    }
}
