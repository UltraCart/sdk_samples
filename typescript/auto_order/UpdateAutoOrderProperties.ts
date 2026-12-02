import {autoOrderApi} from '../api';
import { AutoOrderPropertiesUpdateRequest } from 'ultracart_rest_api_v2_typescript';

/**
 * updateAutoOrderProperties updates the properties (name/value pairs) on an auto order.
 * Auto order properties are custom data kept with the auto order, for example a reference from an
 * external system.  Returns the updated auto order, populated according to the expansion requested.
 *
 * This changes the auto order.  The SDK docs do not say whether properties left out of the request are kept,
 * so review the current properties with getAutoOrder first and send the complete list you want.
 */
export class UpdateAutoOrderProperties {
    public static async execute(): Promise<void> {
        // see https://www.ultracart.com/api/#resource_auto_order.html for list
        const expand = "properties";

        // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        const autoOrderOid: number = 8864708;

        const propertiesRequest: AutoOrderPropertiesUpdateRequest = {
            properties: [
                {name: "crm_customer_id", value: "CRM-10001"}
            ]
        };

        const apiResponse = await autoOrderApi.updateAutoOrderProperties({
            autoOrderOid: autoOrderOid,
            autoOrderPropertiesUpdateRequest: propertiesRequest,
            expand: expand
        });

        const updatedAutoOrder = apiResponse.auto_order;
        console.log(updatedAutoOrder);
    }
}

// Optional: If you want to call the method
// UpdateAutoOrderProperties.execute().then(() => {}).catch(error => console.error(error));
