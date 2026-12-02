using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.item
{
    public class InsertGatedCode
    {
        /*
         * Add a single gated access code to an item.
         *
         * A gated item can only be purchased by a customer who enters a valid access code at checkout.
         * The server assigns MerchantItemGatedCodeOid and CreatedDts, so only the code itself is needed.
         * This call changes data: the new code is saved on the item immediately.
         *
         * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
         * call ItemApi.GetItemByMerchantItemId() and read item.MerchantItemOid from the result.
         *
         * Need random codes?  See GenerateGatedCodes.cs.
         */
        public static void Execute()
        {
            ItemApi itemApi = new ItemApi(Constants.ApiKey);

            int merchantItemOid = 794919; // Baseball1 on the DEMO account

            ItemGatedCode gatedCode = new ItemGatedCode();
            gatedCode.Code = "SAMPLECODE123";

            try
            {
                ItemGatedCodeResponse apiResponse = itemApi.InsertGatedCode(merchantItemOid, gatedCode);
                Console.WriteLine(apiResponse.GatedCode);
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
