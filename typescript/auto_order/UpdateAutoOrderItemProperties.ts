import {autoOrderApi} from '../api';
import { AutoOrderPropertiesUpdateRequest } from 'ultracart_rest_api_v2_typescript';

/**
 * updateAutoOrderItemProperties updates the properties (name/value pairs) on a single item of an auto order.
 * Item properties are custom data kept with the auto order item, for example a reference from an
 * external system.  Returns the updated auto order, populated according to the expansion requested.
 *
 * This changes the auto order.  The SDK docs do not say whether properties left out of the request are kept,
 * so review the item's current properties with getAutoOrder first and send the complete list you want.
 */
export class UpdateAutoOrderItemProperties {
    public static async execute(): Promise<void> {
        // see https://www.ultracart.com/api/#resource_auto_order.html for list
        const expand = "items";

        // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        const autoOrderOid: number = 8864708;
        // the auto_order_item_oid of the item within that auto order
        const autoOrderItemOid: number = 136401110;

        const propertiesRequest: AutoOrderPropertiesUpdateRequest = {
            properties: [
                {name: "engraving", value: "Happy Birthday"}
            ]
        };

        const apiResponse = await autoOrderApi.updateAutoOrderItemProperties({
            autoOrderOid: autoOrderOid,
            autoOrderItemOid: autoOrderItemOid,
            autoOrderPropertiesUpdateRequest: propertiesRequest,
            expand: expand
        });

        const updatedAutoOrder = apiResponse.auto_order;
        console.log(updatedAutoOrder);
    }
}

// Optional: If you want to call the method
// UpdateAutoOrderItemProperties.execute().then(() => {}).catch(error => console.error(error));
