import {itemApi} from '../api.js';
import {ItemGenerateGatedCodesRequest} from 'ultra_cart_rest_api_v2';

/**
 * Generate a batch of random gated access codes for an item.
 *
 * A gated item can only be purchased by a customer who enters a valid access code at checkout.
 * The codes use a profanity-safe character set (no vowels, no 0 or 1).
 *
 * IMPORTANT: the generated codes are NOT saved.  To commit them, pass them to replaceGatedCodes()
 * (PUT, replaces the full list) or insertGatedCode() (POST, one code at a time).
 *
 * ItemGenerateGatedCodesRequest fields:
 *   count                   number of codes to generate (1-1000)
 *   length                  length of each code (8-32)
 *   additionalExistingCodes optional list of codes to also dedupe against (for example, an unsaved draft)
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call itemApi.getItemByMerchantItemId() and read item.merchant_item_oid from the result.
 */
export class GenerateGatedCodes {
    static async execute() {
        const merchantItemOid = 794919; // Baseball1 on the DEMO account

        const generateRequest = new ItemGenerateGatedCodesRequest();
        generateRequest.count = 10;
        generateRequest.length = 12;

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                itemApi.generateGatedCodes(merchantItemOid, generateRequest, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            const gatedCodes = apiResponse.gatedCodes || [];
            gatedCodes.forEach((gatedCode) => {
                console.log(gatedCode.code);
            });
        } catch (error) {
            console.error("An Exception occurred. Please review the following error:");
            console.error(error);
            process.exit(1);
        }
    }
}

// Optional: If you want to call the method
// GenerateGatedCodes.execute().then(() => {}).catch(error => console.error(error));
