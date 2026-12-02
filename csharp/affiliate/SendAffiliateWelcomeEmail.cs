using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.affiliate
{
    public class SendAffiliateWelcomeEmail
    {
        /*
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
        public static void Execute()
        {
            Console.WriteLine("--- " + typeof(SendAffiliateWelcomeEmail).Name + " ---");

            try
            {
                AffiliateApi affiliateApi = new AffiliateApi(Constants.ApiKey);

                int affiliateOid = 94822;

                affiliateApi.SendAffiliateWelcomeEmail(affiliateOid);
                Console.WriteLine($"Welcome email sent to affiliate oid = {affiliateOid}");
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error: " + ex.Message);
                Console.WriteLine(ex.StackTrace);
            }
        }
    }
}
