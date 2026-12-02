using System;
using System.Collections.Generic;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.affiliate
{
    public class GetAffiliatesByQuery
    {
        /*
         * getAffiliatesByQuery returns the affiliates that match the supplied criteria. Every field on the
         * AffiliateQuery is optional, but you must supply at least one; an empty query returns a 400 bad
         * request. Pagination and sort are passed as the limit, offset, and sort parameters.
         *
         * This sample searches for active affiliates and prints the first page of results.
         * Requires the affiliate_read permission.
         */
        public static void Execute()
        {
            Console.WriteLine("--- " + typeof(GetAffiliatesByQuery).Name + " ---");

            try
            {
                AffiliateApi affiliateApi = new AffiliateApi(Constants.ApiKey);

                AffiliateQuery query = new AffiliateQuery();
                query.Status = AffiliateQuery.StatusEnum.Active;

                int limit = 100;
                int offset = 0;
                string sort = "affiliate_oid";

                AffiliatesResponse apiResponse = affiliateApi.GetAffiliatesByQuery(query, limit, offset, sort);

                List<Affiliate> affiliates = apiResponse.Affiliates ?? new List<Affiliate>();
                Console.WriteLine($"Found {affiliates.Count} active affiliate(s)");
                foreach (Affiliate affiliate in affiliates)
                {
                    Console.WriteLine($"  oid {affiliate.AffiliateOid} - {affiliate.FirstName} {affiliate.LastName} <{affiliate.Email}>");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error: " + ex.Message);
                Console.WriteLine(ex.StackTrace);
            }
        }
    }
}
