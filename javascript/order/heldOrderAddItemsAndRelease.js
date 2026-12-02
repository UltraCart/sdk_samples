import { orderApi } from '../api.js';

/**
 * OrderApi.heldOrderAddItemsAndRelease() adds items to an order that is in the Hold stage and then releases the
 * order from Hold so it continues on (normally to the Shipping Department).
 *
 * Parameters:
 *   order_id                       (required) an order currently in the Hold stage
 *   add_items_and_release_request  (required) items to add.  Each needs at least merchant_item_id and quantity.
 *   _expand                        (optional, in opts) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
 *
 * Caveats:
 *   - This changes the order.  The added items are FREE items, because payment has already been taken.
 *   - The order must be in the Hold stage.  Once released it is no longer held, so this only works once per order.
 *   - Requires the order_write scope.
 */
export class HeldOrderAddItemsAndRelease {
    static async execute() {
        const orderId = 'DEMO-0009105942'; // an order in the Hold stage

        const addItemsAndReleaseRequest = {
            items: [{ merchant_item_id: 'PDF', quantity: 1 }]
        };

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                orderApi.heldOrderAddItemsAndRelease(orderId, addItemsAndReleaseRequest, { _expand: 'item' }, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            if (apiResponse.error) {
                console.error(apiResponse.error.developer_message);
                console.error(apiResponse.error.user_message);
                return;
            }

            const order = apiResponse.order;
            console.log(`${order.order_id} is now in stage: ${order.current_stage}`);
            for (const item of order.items) {
                console.log(`  ${item.item_index}: ${item.merchant_item_id} x ${item.quantity}`);
            }
        } catch (error) {
            console.error('Error adding items and releasing the order:', error);
        }
    }
}

// Optional: If you want to call the method
// HeldOrderAddItemsAndRelease.execute().then(() => {}).catch(error => console.error(error));
