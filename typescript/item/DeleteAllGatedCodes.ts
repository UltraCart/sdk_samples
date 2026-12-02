import {itemApi} from '../api';
import {BaseResponse} from 'ultracart_rest_api_v2_typescript';

/**
 * Delete every gated access code configured for an item.
 *
 * This call changes data and cannot be undone: all of the item's codes are removed at once.
 * If you only want to remove some codes, use deleteGatedCode() or replaceGatedCodes() instead.
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call itemApi.getItemByMerchantItemId() and read item.merchant_item_oid from the result.
 */
export class DeleteAllGatedCodes {
    public static async execute(): Promise<void> {
        const merchantItemOid: number = 794919; // Baseball1 on the DEMO account

        try {
            const apiResponse: BaseResponse = await itemApi.deleteAllGatedCodes({
                merchantItemOid: merchantItemOid
            });

            console.log(JSON.stringify(apiResponse, null, 2));
        } catch (error) {
            console.error("An Exception occurred. Please review the following error:");
            console.error(error);
            process.exit(1);
        }
    }
}

// Optional: If you want to call the method
// DeleteAllGatedCodes.execute().then(() => {}).catch(error => console.error(error));
