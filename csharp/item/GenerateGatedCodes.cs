using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.item
{
    public class GenerateGatedCodes
    {
        /*
         * Generate a batch of random gated access codes for an item.
         *
         * A gated item can only be purchased by a customer who enters a valid access code at checkout.
         * The codes use a profanity-safe character set (no vowels, no 0 or 1).
         *
         * IMPORTANT: the generated codes are NOT saved.  To commit them, pass them to ReplaceGatedCodes()
         * (PUT, replaces the full list) or InsertGatedCode() (POST, one code at a time).
         *
         * ItemGenerateGatedCodesRequest fields:
         *   Count                   number of codes to generate (1-1000)
         *   Length                  length of each code (8-32)
         *   AdditionalExistingCodes optional list of codes to also dedupe against (for example, an unsaved draft)
         *
         * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
         * call ItemApi.GetItemByMerchantItemId() and read item.MerchantItemOid from the result.
         */
        public static void Execute()
        {
            ItemApi itemApi = new ItemApi(Constants.ApiKey);

            int merchantItemOid = 794919; // Baseball1 on the DEMO account

            ItemGenerateGatedCodesRequest generateRequest = new ItemGenerateGatedCodesRequest();
            generateRequest.Count = 10;
            generateRequest.Length = 12;

            try
            {
                ItemGatedCodesResponse apiResponse = itemApi.GenerateGatedCodes(merchantItemOid, generateRequest);

                foreach (ItemGatedCode gatedCode in apiResponse.GatedCodes)
                {
                    Console.WriteLine(gatedCode.Code);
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
