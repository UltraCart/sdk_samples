import {orderApi} from '../api.js';

/*
    Assigns and removes an accounts receivable tag with order.workflow_tags.  See getOrderWorkflowTags for the background.

    Update rules:
      - Leave an array undefined to leave that workflow's tag alone.
      - Send an empty array to remove the tag.
      - Send at most one tag that is not built-in.  It must be configured on that workflow's tags screen.
      - Built-in tags (Bad Transaction, High Fraud Score, Test Order, Capture Authorization) are ignored.
      - When workflow_tags is sent, it wins over the same values sent in order.properties.
 */
export class UpdateOrderWorkflowTags {
    static async execute() {
        const expansion = "workflow_tags";
        const orderId = "DEMO-0009106326"; // an order in Accounts Receivable

        let order = (await getOrder(orderId, expansion)).order;
        console.log("Before:", JSON.stringify(order.workflow_tags));

        // 1. Assign "Called Customer".  The built-in "Test Order" sent alongside it is ignored.
        order.workflow_tags = {
            accounts_receivable_tags: [{tag_value: "Called Customer"}, {tag_value: "Test Order"}]
        };
        order = (await updateOrder(orderId, order, expansion)).order;
        console.log("After assigning:", JSON.stringify(order.workflow_tags));

        // 2. A tag that is not configured for the merchant is refused with a 400.
        order.workflow_tags = {accounts_receivable_tags: [{tag_value: "Not A Configured Tag"}]};
        try {
            await updateOrder(orderId, order, expansion);
            console.log("Unexpected: the unknown tag was accepted.");
        } catch (error) {
            console.log("Unknown tag refused:", error.status, error.response ? error.response.text : error.message);
        }

        // 3. An empty array removes the tag.
        order.workflow_tags = {accounts_receivable_tags: []};
        order = (await updateOrder(orderId, order, expansion)).order;
        console.log("After removing:", JSON.stringify(order.workflow_tags));
    }
}

function getOrder(orderId, expansion) {
    return new Promise((resolve, reject) => {
        orderApi.getOrder(orderId, {_expand: expansion}, function (error, data, response) {
            if (error) {
                reject(error);
            } else {
                resolve(data);
            }
        });
    });
}

function updateOrder(orderId, order, expansion) {
    return new Promise((resolve, reject) => {
        orderApi.updateOrder(orderId, order, {_expand: expansion}, function (error, data, response) {
            if (error) {
                reject(error);
            } else {
                resolve(data);
            }
        });
    });
}
