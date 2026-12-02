import {itemApi} from '../api.js';
import {ItemGatedCode, ItemGatedCodesRequest} from 'ultra_cart_rest_api_v2';

/**
 * Replace the full list of gated access codes for an item.
 *
 * A gated item can only be purchased by a customer who enters a valid access code at checkout.
 * This call changes data:
 *   - existing codes that are not in the request are DELETED
 *   - new codes are inserted
 *   - unchanged codes keep their merchant_item_gated_code_oid and created_dts
 *
 * To add codes without losing the current ones, call getGatedCodes() first and include those codes
 * in the request.  To create random codes, see generateGatedCodes.js.
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call itemApi.getItemByMerchantItemId() and read item.merchant_item_oid from the result.
 */
export class ReplaceGatedCodes {
    static async execute() {
        const merchantItemOid = 794919; // Baseball1 on the DEMO account

        const code1 = new ItemGatedCode();
        code1.code = 'SAMPLECODE123';

        const code2 = new ItemGatedCode();
        code2.code = 'SAMPLECODE456';

        const gatedCodesRequest = new ItemGatedCodesRequest();
        gatedCodesRequest.gatedCodes = [code1, code2];

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                itemApi.replaceGatedCodes(merchantItemOid, gatedCodesRequest, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            const gatedCodes = apiResponse.gatedCodes || [];
            gatedCodes.forEach((gatedCode) => {
                console.log(JSON.stringify(gatedCode, null, 2));
            });
        } catch (error) {
            console.error("An Exception occurred. Please review the following error:");
            console.error(error);
            process.exit(1);
        }
    }
}

// Optional: If you want to call the method
// ReplaceGatedCodes.execute().then(() => {}).catch(error => console.error(error));
