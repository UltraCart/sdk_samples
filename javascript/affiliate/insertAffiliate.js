import {affiliateApi} from '../api.js';

/**
 * insertAffiliate creates a single affiliate within the merchant's active affiliate program. Only
 * a handful of fields are required to get started; the rest default sensibly (status defaults to
 * Active).
 *
 * This sample inserts a new affiliate and prints the oid assigned by the server.
 * This call changes data. Requires the affiliate_write permission.
 */
export class InsertAffiliate {
    static async execute() {
        console.log("--- insertAffiliate ---");

        const affiliate = {
            first_name: "Sample",
            last_name: "Affiliate",
            company_name: "Sample Affiliate LLC",
            email: "sample.affiliate@example.com",
            city: "Atlanta",
            state: "GA",
            postal_code: "30303",
            country_code: "US",
            status: "Active"
        };

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                affiliateApi.insertAffiliate(affiliate, {}, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });
            const created = apiResponse.affiliate;
            console.log(`Inserted affiliate, oid = ${created.affiliate_oid}`);
            console.log(`  ${created.first_name} ${created.last_name} <${created.email}>`);
        } catch (error) {
            console.error("Error:", error);
        }
    }
}

// Optional: If you want to call the method
// InsertAffiliate.execute().then(() => {}).catch(error => console.error(error));
