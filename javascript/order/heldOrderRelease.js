import { orderApi } from '../api.js';

/**
 * OrderApi.heldOrderRelease() releases an order from the Hold stage so it continues on (normally to the
 * Shipping Department).  To add free items to the order at the same time, see heldOrderAddItemsAndRelease.js.
 *
 * Parameters:
 *   order_id  (required) an order currently in the Hold stage
 *   _expand   (optional, in opts) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
 *
 * Caveats:
 *   - This changes the order stage.  Once released the order is no longer held, so this only works once per order.
 *   - Requires the order_write scope.
 */
export class HeldOrderRelease {
    static async execute() {
        const orderId = 'DEMO-0009105942'; // an order in the Hold stage

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                orderApi.heldOrderRelease(orderId, { _expand: 'summary' }, function (error, data, response) {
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
        } catch (error) {
            console.error('Error releasing the order:', error);
        }
    }
}

// Optional: If you want to call the method
// HeldOrderRelease.execute().then(() => {}).catch(error => console.error(error));
