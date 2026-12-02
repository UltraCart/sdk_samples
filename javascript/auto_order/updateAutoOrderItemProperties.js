import {autoOrderApi} from '../api.js';

/**
 * updateAutoOrderItemProperties updates the properties (name/value pairs) on a single item of an auto order.
 * Item properties are custom data kept with the auto order item, for example a reference from an
 * external system.  Returns the updated auto order, populated according to the expansion requested.
 *
 * This changes the auto order.  The SDK docs do not say whether properties left out of the request are kept,
 * so review the item's current properties with getAutoOrder first and send the complete list you want.
 */
export class UpdateAutoOrderItemProperties {
    static async execute() {
        // see https://www.ultracart.com/api/#resource_auto_order.html for list
        const expand = "items";

        // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        const autoOrderOid = 8864708;
        // the auto_order_item_oid of the item within that auto order
        const autoOrderItemOid = 136401110;

        const propertiesRequest = {
            properties: [
                {name: "engraving", value: "Happy Birthday"}
            ]
        };

        const apiResponse = await new Promise((resolve, reject) => {
            autoOrderApi.updateAutoOrderItemProperties(autoOrderOid, autoOrderItemOid, propertiesRequest, {_expand: expand}, function (error, data, response) {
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
// UpdateAutoOrderItemProperties.execute().then(() => {}).catch(error => console.error(error));
