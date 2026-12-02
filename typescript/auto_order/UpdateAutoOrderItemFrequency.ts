import {autoOrderApi} from '../api';
import { AutoOrderItemFrequencyUpdateRequest, AutoOrderItemFrequencyUpdateRequestFrequencyEnum } from 'ultracart_rest_api_v2_typescript';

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
    public static async execute(): Promise<void> {
        // see https://www.ultracart.com/api/#resource_auto_order.html for list
        const expand = "items";

        // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        const autoOrderOid: number = 8864708;
        // the auto_order_item_oid of the item within that auto order
        const autoOrderItemOid: number = 136401110;

        const frequencyRequest: AutoOrderItemFrequencyUpdateRequest = {
            frequency: AutoOrderItemFrequencyUpdateRequestFrequencyEnum.Every,
            arbitrary_schedule_days: 60,
            fire_flow_trigger: true
        };

        const apiResponse = await autoOrderApi.updateAutoOrderItemFrequency({
            autoOrderOid: autoOrderOid,
            autoOrderItemOid: autoOrderItemOid,
            autoOrderItemFrequencyUpdateRequest: frequencyRequest,
            expand: expand
        });

        const updatedAutoOrder = apiResponse.auto_order;
        console.log(updatedAutoOrder);
    }
}

// Optional: If you want to call the method
// UpdateAutoOrderItemFrequency.execute().then(() => {}).catch(error => console.error(error));
