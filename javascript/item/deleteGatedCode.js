import {itemApi} from '../api.js';

/**
 * Delete a single gated access code from an item by its oid.
 *
 * This call changes data: the code is removed and customers can no longer use it at checkout.
 *
 * merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
 * call itemApi.getItemByMerchantItemId() and read item.merchant_item_oid from the result.
 *
 * merchant_item_gated_code_oid identifies the code.  Call itemApi.getGatedCodes() to list the codes
 * for an item and read merchant_item_gated_code_oid from the one you want to remove.
 */
export class DeleteGatedCode {
    static async execute() {
        const merchantItemOid = 794919; // Baseball1 on the DEMO account
        const merchantItemGatedCodeOid = 6; // from getGatedCodes()

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                itemApi.deleteGatedCode(merchantItemOid, merchantItemGatedCodeOid, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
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
// DeleteGatedCode.execute().then(() => {}).catch(error => console.error(error));
