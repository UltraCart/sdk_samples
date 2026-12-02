import { orderApi } from '../api';
import {
    Order,
    OrderResponse
} from 'ultracart_rest_api_v2_typescript';

/**
 * heldOrderRelease releases an order from the Hold stage so it continues on (normally to the Shipping Department).
 * To add free items to the order at the same time, see HeldOrderAddItemsAndRelease.ts.
 *
 * Parameters:
 *   orderId  (required) an order currently in the Hold stage
 *   expand   (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
 *
 * Caveats:
 *   - This changes the order stage.  Once released the order is no longer held, so this only works once per order.
 *   - Requires the order_write scope.
 */
export class HeldOrderRelease {
    public static async execute(): Promise<void> {
        const orderId = "DEMO-0009105942"; // an order in the Hold stage

        try {
            const apiResponse: OrderResponse = await orderApi.heldOrderRelease({
                orderId: orderId,
                expand: "summary"
            });

            if (apiResponse.error) {
                console.error(apiResponse.error.developer_message);
                console.error(apiResponse.error.user_message);
                return;
            }

            const order: Order | undefined = apiResponse.order;
            console.log(`${order?.order_id} is now in stage: ${order?.current_stage}`);
        } catch (error) {
            console.error('Error releasing the order:', error);
        }
    }
}
