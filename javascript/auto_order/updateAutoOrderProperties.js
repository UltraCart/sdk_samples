import {autoOrderApi} from '../api.js';

/**
 * updateAutoOrderProperties updates the properties (name/value pairs) on an auto order.
 * Auto order properties are custom data kept with the auto order, for example a reference from an
 * external system.  Returns the updated auto order, populated according to the expansion requested.
 *
 * This changes the auto order.  The SDK docs do not say whether properties left out of the request are kept,
 * so review the current properties with getAutoOrder first and send the complete list you want.
 */
export class UpdateAutoOrderProperties {
    static async execute() {
        // see https://www.ultracart.com/api/#resource_auto_order.html for list
        const expand = "properties";

        // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        const autoOrderOid = 8864708;

        const propertiesRequest = {
            properties: [
                {name: "crm_customer_id", value: "CRM-10001"}
            ]
        };

        const apiResponse = await new Promise((resolve, reject) => {
            autoOrderApi.updateAutoOrderProperties(autoOrderOid, propertiesRequest, {_expand: expand}, function (error, data, response) {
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
// UpdateAutoOrderProperties.execute().then(() => {}).catch(error => console.error(error));
