using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.affiliate
{
    public class UpdateAffiliate
    {
        /*
         * updateAffiliate replaces an existing affiliate. This is a full replacement (PUT): any field you
         * omit is reset to its default, with the single exception of password, which is left unchanged when
         * not supplied. The safe pattern is therefore get -> modify -> update.
         *
         * To stay self-contained this sample first inserts an affiliate, then updates its company name.
         * This call changes data. Requires the affiliate_write permission.
         */
        public static void Execute()
        {
            Console.WriteLine("--- " + typeof(UpdateAffiliate).Name + " ---");

            try
            {
                AffiliateApi affiliateApi = new AffiliateApi(Constants.ApiKey);

                // Insert one so we have something to update.
                Affiliate newAffiliate = new Affiliate();
                newAffiliate.FirstName = "Update";
                newAffiliate.LastName = "Sample";
                newAffiliate.Email = "update.sample@example.com";
                newAffiliate.Status = Affiliate.StatusEnum.Active;

                AffiliateResponse insertResponse = affiliateApi.InsertAffiliate(newAffiliate, null, null);
                int affiliateOid = insertResponse.Affiliate.AffiliateOid;
                Console.WriteLine($"Inserted affiliate oid = {affiliateOid}");

                // Re-read it, change a field, and write the whole object back.
                Affiliate existing = affiliateApi.GetAffiliate(affiliateOid, null).Affiliate;
                existing.CompanyName = "Updated Company Name LLC";

                Affiliate updated = affiliateApi.UpdateAffiliate(affiliateOid, existing, null).Affiliate;
                Console.WriteLine($"Updated affiliate oid = {updated.AffiliateOid}");
                Console.WriteLine($"  Company is now: {updated.CompanyName}");
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error: " + ex.Message);
                Console.WriteLine(ex.StackTrace);
            }
        }
    }
}
