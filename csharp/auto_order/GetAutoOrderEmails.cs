using System.Collections.Generic;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.auto_order
{
    public class GetAutoOrderEmails
    {
        /*
         * getAutoOrderEmails retrieves the email delivery records associated with an auto order.
         * Each record describes one email sent for the auto order: the recipient, subject, send date and
         * delivery details (delivered, opened, clicked, bounced or skipped, with the reason when available).
         *
         * This call is read-only.
         *
         * auto_order_oid: the unique identifier of the auto order.  Use getAutoOrdersByQuery or getAutoOrder to find it.
         */
        public static void Execute()
        {
            AutoOrderApi autoOrderApi = new AutoOrderApi(Constants.ApiKey);

            int autoOrderOid = 8516476; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

            AutoOrderEmailsResponse apiResponse = autoOrderApi.GetAutoOrderEmails(autoOrderOid);
            List<AutoOrderEmail> emails = apiResponse.Emails;

            foreach (AutoOrderEmail email in emails)
            {
                System.Console.WriteLine(email);
            }
        }
    }
}
