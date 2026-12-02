import {affiliateApi} from '../api';
import {Affiliate} from 'ultracart_rest_api_v2_typescript';

/**
 * updateAffiliate replaces an existing affiliate. This is a full replacement (PUT): any field you
 * omit is reset to its default, with the single exception of password, which is left unchanged when
 * not supplied. The safe pattern is therefore get -> modify -> update.
 *
 * To stay self-contained this sample first inserts an affiliate, then updates its company name.
 */
export class UpdateAffiliate {
    public static async execute(): Promise<void> {
        console.log("--- updateAffiliate ---");

        try {
            // Insert one so we have something to update.
            const newAffiliate: Affiliate = {
                first_name: "Update",
                last_name: "Sample",
                email: "update.sample@example.com",
                status: "Active",
            };
            const insertResponse = await affiliateApi.insertAffiliate({affiliate: newAffiliate});
            const affiliateOid = insertResponse.affiliate?.affiliate_oid;
            console.log(`Inserted affiliate oid = ${affiliateOid}`);

            if (affiliateOid === undefined) {
                return;
            }

            // Re-read it, change a field, and write the whole object back.
            const existing = (await affiliateApi.getAffiliate({affiliateOid})).affiliate!;
            existing.company_name = "Updated Company Name LLC";

            const updated = (await affiliateApi.updateAffiliate({affiliateOid, affiliate: existing})).affiliate;
            console.log(`Updated affiliate oid = ${updated?.affiliate_oid}`);
            console.log(`  Company is now: ${updated?.company_name}`);
        } catch (error) {
            console.error(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            console.error(error instanceof Error ? error.stack : error);
        }
    }
}

// Optional: If you want to call the method
// UpdateAffiliate.execute().then(() => {}).catch(error => console.error(error));
