import {affiliateApi} from '../api';

/**
 * getAffiliate retrieves a single affiliate by its oid. Use the optional expand parameter to
 * control which child objects are returned.
 *
 * To stay self-contained this sample first queries for an affiliate, then re-reads it by oid. In
 * your own code you would already have the oid.
 */
export class GetAffiliate {
    public static async execute(): Promise<void> {
        console.log("--- getAffiliate ---");

        try {
            const queryResponse = await affiliateApi.getAffiliatesByQuery({
                affiliateQuery: {status: "Active"},
                limit: 1,
                offset: 0,
                sort: "affiliate_oid",
            });

            const affiliates = queryResponse.affiliates || [];
            if (affiliates.length === 0) {
                console.log("No affiliates found to retrieve. Run InsertAffiliate.ts first.");
                return;
            }

            const affiliateOid = affiliates[0].affiliate_oid!;
            const apiResponse = await affiliateApi.getAffiliate({affiliateOid});
            const affiliate = apiResponse.affiliate;

            console.log(`Affiliate oid ${affiliate?.affiliate_oid}`);
            console.log(`  Name:   ${affiliate?.first_name} ${affiliate?.last_name}`);
            console.log(`  Email:  ${affiliate?.email}`);
            console.log(`  Status: ${affiliate?.status}`);
        } catch (error) {
            console.error(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            console.error(error instanceof Error ? error.stack : error);
        }
    }
}

// Optional: If you want to call the method
// GetAffiliate.execute().then(() => {}).catch(error => console.error(error));
