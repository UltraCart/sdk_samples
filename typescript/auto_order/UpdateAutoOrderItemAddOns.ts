import {autoOrderApi} from '../api';
import { AutoOrderAddonItemsUpdateRequest } from 'ultracart_rest_api_v2_typescript';

/**
 * updateAutoOrderItemAddOns updates the add on items attached to a single item of an auto order.
 * Add ons are additional items that ship along with the auto order item on upcoming rebills.
 * Returns the updated auto order, populated according to the expansion requested.
 *
 * Each add on item (AutoOrderAddonItem) has:
 *   item_id: the merchant item id of the add on item
 *   quantity: how many to include
 *   next_x_orders: how many upcoming rebills the add on is included in
 *   free_shipping: true to ship the add on for free
 *   arbitrary_unit_cost: optional unit cost override
 *   options: optional item options as label/value pairs (AutoOrderAddonItemOption)
 *
 * This changes the auto order.  The SDK docs do not say whether add ons left out of the request are kept,
 * so review the item's current add_ons with getAutoOrder first and send the complete list you want.
 */
export class UpdateAutoOrderItemAddOns {
    public static async execute(): Promise<void> {
        // see https://www.ultracart.com/api/#resource_auto_order.html for list
        const expand = "items";

        // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        const autoOrderOid: number = 8864708;
        // the auto_order_item_oid of the item within that auto order
        const autoOrderItemOid: number = 136401110;

        const addOnsRequest: AutoOrderAddonItemsUpdateRequest = {
            add_on_items: [
                {
                    item_id: "Bone",
                    quantity: 1,
                    next_x_orders: 3,
                    free_shipping: false
                }
            ]
        };

        const apiResponse = await autoOrderApi.updateAutoOrderItemAddOns({
            autoOrderOid: autoOrderOid,
            autoOrderItemOid: autoOrderItemOid,
            autoOrderAddOnsUpdateRequest: addOnsRequest,
            expand: expand
        });

        const updatedAutoOrder = apiResponse.auto_order;
        console.log(updatedAutoOrder);
    }
}

// Optional: If you want to call the method
// UpdateAutoOrderItemAddOns.execute().then(() => {}).catch(error => console.error(error));
