using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.item
{
    public class GetGatedCodes
    {
        /*
         * Retrieve all unredeemed gated access codes configured for an item.
         *
         * A gated item can only be purchased by a customer who enters a valid access code at checkout.
         * This call is read-only.
         *
         * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
         * call ItemApi.GetItemByMerchantItemId() and read item.MerchantItemOid from the result.
         *
         * Each ItemGatedCode contains: Code, CreatedDts, MerchantItemGatedCodeOid, MerchantItemOid
         */
        public static void Execute()
        {
            ItemApi itemApi = new ItemApi(Constants.ApiKey);

            int merchantItemOid = 794919; // Baseball1 on the DEMO account

            try
            {
                ItemGatedCodesResponse apiResponse = itemApi.GetGatedCodes(merchantItemOid);

                foreach (ItemGatedCode gatedCode in apiResponse.GatedCodes)
                {
                    Console.WriteLine(gatedCode);
                }
            }
            catch (Exception e)
            {
                Console.WriteLine("An Exception occurred. Please review the following error:");
                Console.WriteLine(e);
                Environment.Exit(1);
            }
        }
    }
}
