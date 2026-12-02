import {affiliateApi} from '../api';
import {Affiliate} from 'ultracart_rest_api_v2_typescript';

/**
 * deleteAffiliate disables an affiliate within the active affiliate program (a soft delete). The
 * affiliate's click and ledger history is preserved; they simply stop appearing in the default
 * active-only listings.
 *
 * To stay self-contained this sample first inserts a throwaway affiliate, then deletes it using the
 * oid returned from the insert. In your own code you would already have the oid.
 */
export class DeleteAffiliate {
    public static async execute(): Promise<void> {
        console.log("--- deleteAffiliate ---");

        try {
            // Insert an affiliate so we have something to delete.
            const affiliate: Affiliate = {
                first_name: "Delete",
                last_name: "Sample",
                email: "delete.sample@example.com",
                status: "Active",
            };
            const insertResponse = await affiliateApi.insertAffiliate({affiliate});
            const affiliateOid = insertResponse.affiliate?.affiliate_oid;
            console.log(`Inserted temporary affiliate, oid = ${affiliateOid}`);

            if (affiliateOid !== undefined) {
                // Now disable (soft delete) it.
                await affiliateApi.deleteAffiliate({affiliateOid});
                console.log(`Deleted (disabled) affiliate oid = ${affiliateOid}`);
            }
        } catch (error) {
            console.error(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            console.error(error instanceof Error ? error.stack : error);
        }
    }
}

// Optional: If you want to call the method
// DeleteAffiliate.execute().then(() => {}).catch(error => console.error(error));
