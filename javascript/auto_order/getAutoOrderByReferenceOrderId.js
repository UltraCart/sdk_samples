import {autoOrderApi} from "../api.js";

/**
 * This example illustrates how to query an auto order when you know the original order id.
 * These are the possible expansion values for auto orders. This list is taken from www.ultracart.com/api/
 * and may become stale. Please review the master website when in doubt.
 *
 * Expansion values include (but are not limited to):
 * - items
 * - items.future_schedules
 * - items.sample_schedule
 * - original_order
 * - original_order.affiliate
 * - original_order.affiliate.ledger
 * ... (full list of expansions)
 * - rebill_orders.taxes
 */
export class GetAutoOrderByReferenceOrderId {
    static async execute() {
        console.log(`--- ${this.name} ---`);

        try {
            // Contact UltraCart if you're unsure what expansions you need
            const expand = 'items,items.future_schedules,original_order,rebill_orders';

            const originalOrderId = 'DEMO-12345678';
            const apiResponse = await new Promise((resolve, reject) => {
                autoOrderApi.getAutoOrderByReferenceOrderId(originalOrderId, {_expand: expand}, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });
            const autoOrder = apiResponse.auto_order;

            // This will be verbose...
            console.log(autoOrder);
        } catch (error) {
            // Error handling
            console.error(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            console.error(error instanceof Error ? error.stack : error);
        }
    }
}

// Optional: If you want to call the method
// GetAutoOrderByReferenceOrderId.execute().then(() => {}).catch(error => console.error(error));
