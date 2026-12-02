import {autoOrderApi} from '../api.js';

/**
 * updateAutoOrderItemFrequency changes the rebill frequency of a single auto order item.
 *
 * frequency: the same values accepted by updateAutoOrder.  Use "Every..." with arbitrary_schedule_days
 *            for a custom number of days (for example every 60 days).
 * fire_flow_trigger: true fires the auto order frequency change flow trigger (StoreFront Communications),
 *            which can send the customer a frequency change email.  It only fires if the frequency changed.
 *
 * The item's auto order schedule must repeat forever (the last step is an item step with no repeat count).
 * Otherwise a 400 is returned.  Sending the current frequency is a no-op and fires nothing.
 */
export class UpdateAutoOrderItemFrequency {
    static async execute() {
        // see https://www.ultracart.com/api/#resource_auto_order.html for list
        const expand = "items";

        // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        const autoOrderOid = 8864708;
        // the auto_order_item_oid of the item within that auto order
        const autoOrderItemOid = 136401110;

        const frequencyRequest = {
            frequency: "Every...",
            arbitrary_schedule_days: 60,
            fire_flow_trigger: true
        };

        const apiResponse = await new Promise((resolve, reject) => {
            autoOrderApi.updateAutoOrderItemFrequency(autoOrderOid, autoOrderItemOid, frequencyRequest, {_expand: expand}, function (error, data, response) {
                if (error) {
                    reject(error);
                } else {
                    resolve(data);
                }
            });
        });

        const updatedAutoOrder = apiResponse.auto_order;
        console.log(updatedAutoOrder);
    }
}

// Optional: If you want to call the method
// UpdateAutoOrderItemFrequency.execute().then(() => {}).catch(error => console.error(error));
