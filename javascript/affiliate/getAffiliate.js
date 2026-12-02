import {affiliateApi} from '../api.js';

/**
 * getAffiliate retrieves a single affiliate by its oid. Use the optional _expand value in the opts
 * object to control which child objects are returned.
 *
 * To stay self-contained this sample first queries for an affiliate, then re-reads it by oid. In
 * your own code you would already have the oid.
 * Requires the affiliate_read permission.
 */
export class GetAffiliate {
    static async execute() {
        console.log("--- getAffiliate ---");

        try {
            // Find an affiliate to read.
            const queryResponse = await new Promise((resolve, reject) => {
                affiliateApi.getAffiliatesByQuery({status: "Active"}, {_limit: 1, _offset: 0, _sort: "affiliate_oid"}, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            const affiliates = queryResponse.affiliates || [];
            if (affiliates.length === 0) {
                console.log("No affiliates found to retrieve. Run insertAffiliate.js first.");
                return;
            }

            const affiliateOid = affiliates[0].affiliate_oid;

            const apiResponse = await new Promise((resolve, reject) => {
                affiliateApi.getAffiliate(affiliateOid, {}, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });
            const affiliate = apiResponse.affiliate;

            console.log(`Affiliate oid ${affiliate.affiliate_oid}`);
            console.log(`  Name:   ${affiliate.first_name} ${affiliate.last_name}`);
            console.log(`  Email:  ${affiliate.email}`);
            console.log(`  Status: ${affiliate.status}`);
        } catch (error) {
            console.error("Error:", error);
        }
    }
}

// Optional: If you want to call the method
// GetAffiliate.execute().then(() => {}).catch(error => console.error(error));
