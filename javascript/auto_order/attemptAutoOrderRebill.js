import {autoOrderApi} from '../api.js';

/**
 * attemptAutoOrderRebill attempts to rebill an auto order right now, using the payment information already
 * on the original order.  This is typically used after a rebill failed (for example a declined card) and the
 * customer has since resolved the problem.
 *
 * WARNING: this charges the customer.  It creates a rebill order when the charge succeeds.
 *
 * The attempt is refused if the auto order is scheduled to charge within the next five minutes, or if it was
 * already billed within the last 24 hours.  Both rules guard against double charging.
 * The call runs synchronously and may take some time while the payment gateway is contacted.
 * A declined card is NOT an API error.  Check rebill_attempted, rebill_success, rebill_order_id and
 * failure_reason on the response to learn what happened.
 *
 * If the card needs to be replaced first, see updateAutoOrderPayment (which can also attempt the rebill).
 */
export class AttemptAutoOrderRebill {
    static async execute() {
        // see https://www.ultracart.com/api/#resource_auto_order.html for list
        const expand = "items";

        // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        const autoOrderOid = 8864708;

        const apiResponse = await new Promise((resolve, reject) => {
            autoOrderApi.attemptAutoOrderRebill(autoOrderOid, {_expand: expand}, function (error, data, response) {
                if (error) {
                    reject(error);
                } else {
                    resolve(data);
                }
            });
        });

        console.log(`Rebill attempted: ${apiResponse.rebill_attempted}`);
        console.log(`Rebill success: ${apiResponse.rebill_success}`);
        if (apiResponse.rebill_success) {
            console.log(`Rebill order id: ${apiResponse.rebill_order_id}`);
        } else {
            console.log(`Failure reason: ${apiResponse.failure_reason}`);
        }
        console.log(apiResponse.auto_order);
    }
}

// Optional: If you want to call the method
// AttemptAutoOrderRebill.execute().then(() => {}).catch(error => console.error(error));
