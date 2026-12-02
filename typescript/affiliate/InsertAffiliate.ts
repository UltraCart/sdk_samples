import {affiliateApi} from '../api';
import {Affiliate} from 'ultracart_rest_api_v2_typescript';

/**
 * insertAffiliate creates a single affiliate within the merchant's active affiliate program. Only
 * a handful of fields are required to get started; the rest default sensibly (status defaults to
 * Active).
 *
 * This sample inserts a new affiliate and prints the oid assigned by the server.
 */
export class InsertAffiliate {
    public static async execute(): Promise<void> {
        console.log("--- insertAffiliate ---");

        const affiliate: Affiliate = {
            first_name: "Sample",
            last_name: "Affiliate",
            company_name: "Sample Affiliate LLC",
            email: "sample.affiliate@example.com",
            city: "Atlanta",
            state: "GA",
            postal_code: "30303",
            country_code: "US",
            status: "Active",
        };

        try {
            const apiResponse = await affiliateApi.insertAffiliate({affiliate});
            const created = apiResponse.affiliate;
            console.log(`Inserted affiliate, oid = ${created?.affiliate_oid}`);
            console.log(`  ${created?.first_name} ${created?.last_name} <${created?.email}>`);
        } catch (error) {
            console.error(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            console.error(error instanceof Error ? error.stack : error);
        }
    }
}

// Optional: If you want to call the method
// InsertAffiliate.execute().then(() => {}).catch(error => console.error(error));
