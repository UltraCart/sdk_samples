import {autoOrderApi} from '../api';
import { AutoOrderEmail } from 'ultracart_rest_api_v2_typescript';

/**
 * getAutoOrderEmails retrieves the email delivery records associated with an auto order.
 * Each record describes one email sent for the auto order: the recipient, subject, send date and
 * delivery details (delivered, opened, clicked, bounced or skipped, with the reason when available).
 *
 * This call is read-only.
 *
 * auto_order_oid: the unique identifier of the auto order.  Use getAutoOrdersByQuery or getAutoOrder to find it.
 */
export class GetAutoOrderEmails {
    public static async execute(): Promise<void> {
        // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        const autoOrderOid: number = 8516476;

        const apiResponse = await autoOrderApi.getAutoOrderEmails({
            autoOrderOid: autoOrderOid
        });

        const emails: AutoOrderEmail[] = apiResponse.emails || [];
        for (const email of emails) {
            console.log(email);
        }
    }
}

// Optional: If you want to call the method
// GetAutoOrderEmails.execute().then(() => {}).catch(error => console.error(error));
