using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.affiliate
{
    public class InsertAffiliate
    {
        /*
         * insertAffiliate creates a single affiliate within the merchant's active affiliate program. Only
         * a handful of fields are required to get started; the rest default sensibly (status defaults to
         * Active).
         *
         * This sample inserts a new affiliate and prints the oid assigned by the server.
         * This call changes data. Requires the affiliate_write permission.
         */
        public static void Execute()
        {
            Console.WriteLine("--- " + typeof(InsertAffiliate).Name + " ---");

            Affiliate affiliate = new Affiliate();
            affiliate.FirstName = "Sample";
            affiliate.LastName = "Affiliate";
            affiliate.CompanyName = "Sample Affiliate LLC";
            affiliate.Email = "sample.affiliate@example.com";
            affiliate.City = "Atlanta";
            affiliate.State = "GA";
            affiliate.PostalCode = "30303";
            affiliate.CountryCode = "US";
            affiliate.Status = Affiliate.StatusEnum.Active;

            try
            {
                AffiliateApi affiliateApi = new AffiliateApi(Constants.ApiKey);

                AffiliateResponse apiResponse = affiliateApi.InsertAffiliate(affiliate, null, null);
                Affiliate created = apiResponse.Affiliate;
                Console.WriteLine($"Inserted affiliate, oid = {created.AffiliateOid}");
                Console.WriteLine($"  {created.FirstName} {created.LastName} <{created.Email}>");
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error: " + ex.Message);
                Console.WriteLine(ex.StackTrace);
            }
        }
    }
}
