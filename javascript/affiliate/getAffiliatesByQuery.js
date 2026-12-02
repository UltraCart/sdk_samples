import {affiliateApi} from '../api.js';

/**
 * getAffiliatesByQuery returns the affiliates that match the supplied criteria. Every field on the
 * affiliate query is optional, but you must supply at least one; an empty query returns a 400 bad
 * request. Pagination and sort are passed in the opts object as _limit, _offset, and _sort.
 *
 * This sample searches for active affiliates and prints the first page of results.
 * Requires the affiliate_read permission.
 */
export class GetAffiliatesByQuery {
    static async execute() {
        console.log("--- getAffiliatesByQuery ---");

        const affiliateQuery = {status: "Active"};
        const opts = {
            _limit: 100,
            _offset: 0,
            _sort: "affiliate_oid"
        };

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                affiliateApi.getAffiliatesByQuery(affiliateQuery, opts, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            const affiliates = apiResponse.affiliates || [];
            console.log(`Found ${affiliates.length} active affiliate(s)`);
            affiliates.forEach((affiliate) => {
                console.log(`  oid ${affiliate.affiliate_oid} - ${affiliate.first_name} ${affiliate.last_name} <${affiliate.email}>`);
            });
        } catch (error) {
            console.error("Error:", error);
        }
    }
}

// Optional: If you want to call the method
// GetAffiliatesByQuery.execute().then(() => {}).catch(error => console.error(error));
