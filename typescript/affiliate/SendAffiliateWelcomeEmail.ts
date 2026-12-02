import {affiliateApi} from '../api';

/**
 * sendAffiliateWelcomeEmail sends a welcome email to the specified affiliate using the welcome letter
 * configured on the merchant's active affiliate program. The only parameter is the affiliate oid.
 * Nothing is returned on success.
 *
 * Caveats:
 * - This sends a real email to the affiliate's email address every time it is called.
 * - Requires the affiliate_write permission.
 * - If you are creating a new affiliate, insertAffiliate accepts an optional sendWelcomeEmail flag
 *   that does the same thing as part of the insert.
 *
 * Replace the affiliate oid below with one of your own. To find one, call getAffiliatesByQuery.
 */
export class SendAffiliateWelcomeEmail {
    public static async execute(): Promise<void> {
        console.log("--- sendAffiliateWelcomeEmail ---");

        const affiliateOid: number = 94822;

        try {
            await affiliateApi.sendAffiliateWelcomeEmail({affiliateOid});
            console.log(`Welcome email sent to affiliate oid = ${affiliateOid}`);
        } catch (error) {
            console.error(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            console.error(error instanceof Error ? error.stack : error);
        }
    }
}

// Optional: If you want to call the method
// SendAffiliateWelcomeEmail.execute().then(() => {}).catch(error => console.error(error));
