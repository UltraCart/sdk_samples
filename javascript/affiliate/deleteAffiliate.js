import {affiliateApi} from '../api.js';

/**
 * deleteAffiliate disables an affiliate within the active affiliate program (a soft delete). The
 * affiliate's click and ledger history is preserved; they simply stop appearing in the default
 * active-only listings.
 *
 * To stay self-contained this sample first inserts a throwaway affiliate, then deletes it using the
 * oid returned from the insert. In your own code you would already have the oid.
 * This call changes data. Requires the affiliate_write permission.
 */
export class DeleteAffiliate {
    static async execute() {
        console.log("--- deleteAffiliate ---");

        try {
            // Insert an affiliate so we have something to delete.
            const affiliate = {
                first_name: "Delete",
                last_name: "Sample",
                email: "delete.sample@example.com",
                status: "Active"
            };
            const insertResponse = await new Promise((resolve, reject) => {
                affiliateApi.insertAffiliate(affiliate, {}, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });
            const affiliateOid = insertResponse.affiliate.affiliate_oid;
            console.log(`Inserted temporary affiliate, oid = ${affiliateOid}`);

            // Now disable (soft delete) it.
            await new Promise((resolve, reject) => {
                affiliateApi.deleteAffiliate(affiliateOid, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });
            console.log(`Deleted (disabled) affiliate oid = ${affiliateOid}`);
        } catch (error) {
            console.error("Error:", error);
        }
    }
}

// Optional: If you want to call the method
// DeleteAffiliate.execute().then(() => {}).catch(error => console.error(error));
