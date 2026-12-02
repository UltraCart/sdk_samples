using System;
using System.Collections.Generic;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.affiliate
{
    public class GetAffiliate
    {
        /*
         * getAffiliate retrieves a single affiliate by its oid. Use the optional expand parameter to
         * control which child objects are returned.
         *
         * To stay self-contained this sample first queries for an affiliate, then re-reads it by oid. In
         * your own code you would already have the oid.
         * Requires the affiliate_read permission.
         */
        public static void Execute()
        {
            Console.WriteLine("--- " + typeof(GetAffiliate).Name + " ---");

            try
            {
                AffiliateApi affiliateApi = new AffiliateApi(Constants.ApiKey);

                // Find an affiliate to read.
                AffiliateQuery query = new AffiliateQuery();
                query.Status = AffiliateQuery.StatusEnum.Active;
                AffiliatesResponse queryResponse = affiliateApi.GetAffiliatesByQuery(query, 1, 0, "affiliate_oid");

                List<Affiliate> affiliates = queryResponse.Affiliates ?? new List<Affiliate>();
                if (affiliates.Count == 0)
                {
                    Console.WriteLine("No affiliates found to retrieve. Run InsertAffiliate first.");
                    return;
                }

                int affiliateOid = affiliates[0].AffiliateOid;

                AffiliateResponse apiResponse = affiliateApi.GetAffiliate(affiliateOid, null);
                Affiliate affiliate = apiResponse.Affiliate;

                Console.WriteLine($"Affiliate oid {affiliate.AffiliateOid}");
                Console.WriteLine($"  Name:   {affiliate.FirstName} {affiliate.LastName}");
                Console.WriteLine($"  Email:  {affiliate.Email}");
                Console.WriteLine($"  Status: {affiliate.Status}");
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error: " + ex.Message);
                Console.WriteLine(ex.StackTrace);
            }
        }
    }
}
