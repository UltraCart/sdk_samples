using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.affiliate
{
    public class DeleteAffiliate
    {
        /*
         * deleteAffiliate disables an affiliate within the active affiliate program (a soft delete). The
         * affiliate's click and ledger history is preserved; they simply stop appearing in the default
         * active-only listings.
         *
         * To stay self-contained this sample first inserts a throwaway affiliate, then deletes it using the
         * oid returned from the insert. In your own code you would already have the oid.
         * This call changes data. Requires the affiliate_write permission.
         */
        public static void Execute()
        {
            Console.WriteLine("--- " + typeof(DeleteAffiliate).Name + " ---");

            try
            {
                AffiliateApi affiliateApi = new AffiliateApi(Constants.ApiKey);

                // Insert an affiliate so we have something to delete.
                Affiliate affiliate = new Affiliate();
                affiliate.FirstName = "Delete";
                affiliate.LastName = "Sample";
                affiliate.Email = "delete.sample@example.com";
                affiliate.Status = Affiliate.StatusEnum.Active;

                AffiliateResponse insertResponse = affiliateApi.InsertAffiliate(affiliate, null, null);
                int affiliateOid = insertResponse.Affiliate.AffiliateOid;
                Console.WriteLine($"Inserted temporary affiliate, oid = {affiliateOid}");

                // Now disable (soft delete) it.
                affiliateApi.DeleteAffiliate(affiliateOid);
                Console.WriteLine($"Deleted (disabled) affiliate oid = {affiliateOid}");
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error: " + ex.Message);
                Console.WriteLine(ex.StackTrace);
            }
        }
    }
}
