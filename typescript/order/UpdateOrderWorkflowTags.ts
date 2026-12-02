import {orderApi} from '../api';
import {Order, ResponseError} from 'ultracart_rest_api_v2_typescript';

/*
    Assigns and removes an accounts receivable tag with order.workflow_tags.  See GetOrderWorkflowTags for the background.

    Update rules:
      - Leave an array undefined to leave that workflow's tag alone.
      - Send an empty array to remove the tag.
      - Send at most one tag that is not built-in.  It must be configured on that workflow's tags screen.
      - Built-in tags (Bad Transaction, High Fraud Score, Test Order, Capture Authorization) are ignored.
      - When workflow_tags is sent, it wins over the same values sent in order.properties.
 */
export class UpdateOrderWorkflowTags {
    public static async execute(): Promise<void> {
        const expansion: string = "workflow_tags";
        const orderId: string = "DEMO-0009106326"; // an order in Accounts Receivable

        let order: Order | undefined = (await orderApi.getOrder({orderId, expand: expansion})).order;
        if (order === undefined) {
            console.log(`${orderId} not found`);
            return;
        }
        console.log("Before:", JSON.stringify(order.workflow_tags));

        // 1. Assign "Called Customer".  The built-in "Test Order" sent alongside it is ignored.
        order.workflow_tags = {
            accounts_receivable_tags: [{tag_value: "Called Customer"}, {tag_value: "Test Order"}]
        };
        order = (await orderApi.updateOrder({orderId, order, expand: expansion})).order as Order;
        console.log("After assigning:", JSON.stringify(order.workflow_tags));

        // 2. A tag that is not configured for the merchant is refused with a 400.
        order.workflow_tags = {accounts_receivable_tags: [{tag_value: "Not A Configured Tag"}]};
        try {
            await orderApi.updateOrder({orderId, order, expand: expansion});
            console.log("Unexpected: the unknown tag was accepted.");
        } catch (error) {
            // The SDK is compiled to ES5, so "instanceof ResponseError" does not work.  Check for the response instead.
            const responseError = error as ResponseError;
            if (responseError.response === undefined) {
                throw error;
            }
            console.log("Unknown tag refused:", responseError.response.status, await responseError.response.text());
        }

        // 3. An empty array removes the tag.
        order.workflow_tags = {accounts_receivable_tags: []};
        order = (await orderApi.updateOrder({orderId, order, expand: expansion})).order as Order;
        console.log("After removing:", JSON.stringify(order.workflow_tags));
    }
}
