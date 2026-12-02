import { orderApi } from '../api';
import {
    Order,
    OrderAddItemsAndReleaseRequest,
    OrderResponse
} from 'ultracart_rest_api_v2_typescript';

/**
 * heldOrderAddItemsAndRelease adds items to an order that is in the Hold stage and then releases the order from
 * Hold so it continues on (normally to the Shipping Department).
 *
 * Parameters:
 *   orderId                     (required) an order currently in the Hold stage
 *   addItemsAndReleaseRequest   (required) items to add.  Each needs at least merchant_item_id and quantity.
 *   expand                      (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
 *
 * Caveats:
 *   - This changes the order.  The added items are FREE items, because payment has already been taken.
 *   - The order must be in the Hold stage.  Once released it is no longer held, so this only works once per order.
 *   - Requires the order_write scope.
 */
export class HeldOrderAddItemsAndRelease {
    public static async execute(): Promise<void> {
        const orderId = "DEMO-0009105942"; // an order in the Hold stage

        const addItemsAndReleaseRequest: OrderAddItemsAndReleaseRequest = {
            items: [{ merchant_item_id: "PDF", quantity: 1 }]
        };

        try {
            const apiResponse: OrderResponse = await orderApi.heldOrderAddItemsAndRelease({
                orderId: orderId,
                addItemsAndReleaseRequest: addItemsAndReleaseRequest,
                expand: "item"
            });

            if (apiResponse.error) {
                console.error(apiResponse.error.developer_message);
                console.error(apiResponse.error.user_message);
                return;
            }

            const order: Order | undefined = apiResponse.order;
            console.log(`${order?.order_id} is now in stage: ${order?.current_stage}`);
            for (const item of order?.items ?? []) {
                console.log(`  ${item.item_index}: ${item.merchant_item_id} x ${item.quantity}`);
            }
        } catch (error) {
            console.error('Error adding items and releasing the order:', error);
        }
    }
}
