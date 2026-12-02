import {affiliateApi} from '../api.js';

/**
 * sendAffiliateWelcomeEmail sends a welcome email to the specified affiliate using the welcome letter
 * configured on the merchant's active affiliate program. The only parameter is the affiliate oid.
 * Nothing is returned on success.
 *
 * Caveats:
 * - This sends a real email to the affiliate's email address every time it is called.
 * - Requires the affiliate_write permission.
 * - If you are creating a new affiliate, insertAffiliate accepts an optional send_welcome_email flag
 *   that does the same thing as part of the insert.
 *
 * Replace the affiliate oid below with one of your own. To find one, call getAffiliatesByQuery.
 */
export class SendAffiliateWelcomeEmail {
    static async execute() {
        console.log("--- sendAffiliateWelcomeEmail ---");

        const affiliateOid = 94822;

        try {
            await new Promise((resolve, reject) => {
                affiliateApi.sendAffiliateWelcomeEmail(affiliateOid, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });
            console.log(`Welcome email sent to affiliate oid = ${affiliateOid}`);
        } catch (error) {
            console.error("Error:", error);
        }
    }
}

// Optional: If you want to call the method
// SendAffiliateWelcomeEmail.execute().then(() => {}).catch(error => console.error(error));
