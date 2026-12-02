import { orderApi } from '../api.js';

/**
 * OrderApi.getOrderUpsellCart() creates a new shopping cart using cloned information from an existing order, but
 * with the items and coupons you specify.  Use it to build a post-purchase upsell offer for a customer.
 *
 * Parameters:
 *   order_id             (required) the order to clone the cart information from
 *   upsell_cart_request  (required) the cart contents:
 *       items          the items (item_id and quantity) to put in the new cart
 *       coupon_codes   coupons to apply to the new cart
 *       checkout_url   (optional) a checkout URL to return the customer to
 *   _expand              (optional, in opts) the expansion to apply to the returned object.  See https://www.ultracart.com/api/
 *
 * Caveats:
 *   - Despite the "get" in the name, this is a PUT that creates a new cart every time it is called.
 *   - Requires the order_read scope.
 */
export class GetOrderUpsellCart {
    static async execute() {
        const orderId = 'DEMO-0009106442';

        const upsellCartRequest = {
            items: [{ item_id: 'SHIRT', quantity: 1 }],
            coupon_codes: ['10POFF']
        };

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                orderApi.getOrderUpsellCart(orderId, upsellCartRequest, {}, function (error, data, response) {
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

            console.log(JSON.stringify(apiResponse, null, 2));
        } catch (error) {
            console.error('Error creating the upsell cart:', error);
        }
    }
}

// Optional: If you want to call the method
// GetOrderUpsellCart.execute().then(() => {}).catch(error => console.error(error));
