import {itemApi} from '../api.js';
import {ItemGatedCode} from 'ultra_cart_rest_api_v2';

/**
 * Add a single gated access code to an item.
 *
 * A gated item can only be purchased by a customer who enters a valid access code at checkout.
 * The server assigns merchant_item_gated_code_oid and created_dts, so only the code itself is needed.
 * This call changes data: the new code is saved on the item immediately.
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call itemApi.getItemByMerchantItemId() and read item.merchant_item_oid from the result.
 *
 * Need random codes?  See generateGatedCodes.js.
 */
export class InsertGatedCode {
    static async execute() {
        const merchantItemOid = 794919; // Baseball1 on the DEMO account

        const gatedCode = new ItemGatedCode();
        gatedCode.code = 'SAMPLECODE123';

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                itemApi.insertGatedCode(merchantItemOid, gatedCode, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            console.log(JSON.stringify(apiResponse.gatedCode, null, 2));
        } catch (error) {
            console.error("An Exception occurred. Please review the following error:");
            console.error(error);
            process.exit(1);
        }
    }
}

// Optional: If you want to call the method
// InsertGatedCode.execute().then(() => {}).catch(error => console.error(error));
