import {itemApi} from '../api';
import {ItemGatedCode, ItemGatedCodesResponse} from 'ultracart_rest_api_v2_typescript';

/**
 * Retrieve all unredeemed gated access codes configured for an item.
 *
 * A gated item can only be purchased by a customer who enters a valid access code at checkout.
 * This call is read-only.
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call itemApi.getItemByMerchantItemId() and read item.merchant_item_oid from the result.
 *
 * Each ItemGatedCode contains: code, created_dts, merchant_item_gated_code_oid, merchant_item_oid
 */
export class GetGatedCodes {
    public static async execute(): Promise<void> {
        const merchantItemOid: number = 794919; // Baseball1 on the DEMO account

        try {
            const apiResponse: ItemGatedCodesResponse = await itemApi.getGatedCodes({
                merchantItemOid: merchantItemOid
            });

            const gatedCodes: ItemGatedCode[] = apiResponse.gatedCodes || [];
            gatedCodes.forEach((gatedCode: ItemGatedCode) => {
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
// GetGatedCodes.execute().then(() => {}).catch(error => console.error(error));
