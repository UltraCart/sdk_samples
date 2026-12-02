import {affiliateApi} from '../api';

/**
 * getAffiliatesByQuery returns the affiliates that match the supplied criteria. Every field on the
 * AffiliateQuery is optional, but you must supply at least one; an empty query returns a 400 bad
 * request. Pagination and sort are passed as the limit, offset, and sort parameters.
 *
 * This sample searches for active affiliates and prints the first page of results.
 */
export class GetAffiliatesByQuery {
    public static async execute(): Promise<void> {
        console.log("--- getAffiliatesByQuery ---");

        try {
            const apiResponse = await affiliateApi.getAffiliatesByQuery({
                affiliateQuery: {status: "Active"},
                limit: 100,
                offset: 0,
                sort: "affiliate_oid",
            });

            const affiliates = apiResponse.affiliates || [];
            console.log(`Found ${affiliates.length} active affiliate(s)`);
            affiliates.forEach((affiliate) => {
                console.log(`  oid ${affiliate.affiliate_oid} - ${affiliate.first_name} ${affiliate.last_name} <${affiliate.email}>`);
            });
        } catch (error) {
            console.error(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            console.error(error instanceof Error ? error.stack : error);
        }
    }
}

// Optional: If you want to call the method
// GetAffiliatesByQuery.execute().then(() => {}).catch(error => console.error(error));
