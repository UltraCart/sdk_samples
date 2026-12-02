import {affiliateApi} from '../api.js';

/**
 * updateAffiliate replaces an existing affiliate. This is a full replacement (PUT): any field you
 * omit is reset to its default, with the single exception of password, which is left unchanged when
 * not supplied. The safe pattern is therefore get -> modify -> update.
 *
 * To stay self-contained this sample first inserts an affiliate, then updates its company name.
 * This call changes data. Requires the affiliate_write permission.
 */
export class UpdateAffiliate {
    static async execute() {
        console.log("--- updateAffiliate ---");

        try {
            // Insert one so we have something to update.
            const newAffiliate = {
                first_name: "Update",
                last_name: "Sample",
                email: "update.sample@example.com",
                status: "Active"
            };
            const insertResponse = await new Promise((resolve, reject) => {
                affiliateApi.insertAffiliate(newAffiliate, {}, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });
            const affiliateOid = insertResponse.affiliate.affiliate_oid;
            console.log(`Inserted affiliate oid = ${affiliateOid}`);

            // Re-read it, change a field, and write the whole object back.
            const getResponse = await new Promise((resolve, reject) => {
                affiliateApi.getAffiliate(affiliateOid, {}, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });
            const existing = getResponse.affiliate;
            existing.company_name = "Updated Company Name LLC";

            const updateResponse = await new Promise((resolve, reject) => {
                affiliateApi.updateAffiliate(affiliateOid, existing, {}, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });
            const updated = updateResponse.affiliate;
            console.log(`Updated affiliate oid = ${updated.affiliate_oid}`);
            console.log(`  Company is now: ${updated.company_name}`);
        } catch (error) {
            console.error("Error:", error);
        }
    }
}

// Optional: If you want to call the method
// UpdateAffiliate.execute().then(() => {}).catch(error => console.error(error));
