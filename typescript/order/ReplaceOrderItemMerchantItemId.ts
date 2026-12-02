import { orderApi } from '../api';
import {
    OrderResponse,
    ReplaceOrderItemIdRequest
} from 'ultracart_rest_api_v2_typescript';

/**
 * replaceOrderItemMerchantItemId swaps the item id on one order item for another merchant_item_id, leaving every
 * other attribute and property of that item unchanged.
 * It is a custom method created for a merchant who needed to correct item ids after shipping errors.
 * It is doubtful you will ever need this method.
 *
 * Parameters:
 *   orderId                     (required) the order to change
 *   replaceOrderItemIdRequest   (required):
 *       order_id                       the same order id
 *       item_index                     which order item to change.  Must match order.items[].item_index
 *       merchant_item_id               the item id currently on that order item
 *       replacement_merchant_item_id   the item id to put in its place
 *   expand                      (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
 *
 * Caveats:
 *   - This changes the order.
 *   - Requires the order_write scope.
 */
export class ReplaceOrderItemMerchantItemId {
    public static async execute(): Promise<void> {
        const orderId = "DEMO-0009106442";

        const replaceRequest: ReplaceOrderItemIdRequest = {
            order_id: orderId,
            item_index: 1,
            merchant_item_id: "BONE",
            replacement_merchant_item_id: "SHIRT"
        };

        try {
            const apiResponse: OrderResponse = await orderApi.replaceOrderItemMerchantItemId({
                orderId: orderId,
                replaceOrderItemIdRequest: replaceRequest,
                expand: "item"
            });

            if (apiResponse.error) {
                console.error(apiResponse.error.developer_message);
                console.error(apiResponse.error.user_message);
                return;
            }

            for (const item of apiResponse.order?.items ?? []) {
                console.log(`${item.item_index}: ${item.merchant_item_id}`);
            }
        } catch (error) {
            console.error('Error replacing the order item id:', error);
        }
    }
}
