import {itemApi} from '../api';
import {
    ItemGatedCode,
    ItemGatedCodesRequest,
    ItemGatedCodesResponse
} from 'ultracart_rest_api_v2_typescript';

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
 * in the request.  To create random codes, see GenerateGatedCodes.ts.
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call itemApi.getItemByMerchantItemId() and read item.merchant_item_oid from the result.
 */
export class ReplaceGatedCodes {
    public static async execute(): Promise<void> {
        const merchantItemOid: number = 794919; // Baseball1 on the DEMO account

        const gatedCodesRequest: ItemGatedCodesRequest = {
            gatedCodes: [
                {code: 'SAMPLECODE123'},
                {code: 'SAMPLECODE456'}
            ]
        };

        try {
            const apiResponse: ItemGatedCodesResponse = await itemApi.replaceGatedCodes({
                merchantItemOid: merchantItemOid,
                gatedCodesRequest: gatedCodesRequest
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
// ReplaceGatedCodes.execute().then(() => {}).catch(error => console.error(error));
