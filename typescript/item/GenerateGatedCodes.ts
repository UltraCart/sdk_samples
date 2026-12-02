import {itemApi} from '../api';
import {
    ItemGatedCode,
    ItemGatedCodesResponse,
    ItemGenerateGatedCodesRequest
} from 'ultracart_rest_api_v2_typescript';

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
    public static async execute(): Promise<void> {
        const merchantItemOid: number = 794919; // Baseball1 on the DEMO account

        const generateRequest: ItemGenerateGatedCodesRequest = {
            count: 10,
            length: 12
        };

        try {
            const apiResponse: ItemGatedCodesResponse = await itemApi.generateGatedCodes({
                merchantItemOid: merchantItemOid,
                generateRequest: generateRequest
            });

            const gatedCodes: ItemGatedCode[] = apiResponse.gatedCodes || [];
            gatedCodes.forEach((gatedCode: ItemGatedCode) => {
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
