using System;
using System.Collections.Generic;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.item
{
    public class ReplaceGatedCodes
    {
        /*
         * Replace the full list of gated access codes for an item.
         *
         * A gated item can only be purchased by a customer who enters a valid access code at checkout.
         * This call changes data:
         *   - existing codes that are not in the request are DELETED
         *   - new codes are inserted
         *   - unchanged codes keep their MerchantItemGatedCodeOid and CreatedDts
         *
         * To add codes without losing the current ones, call GetGatedCodes() first and include those codes
         * in the request.  To create random codes, see GenerateGatedCodes.cs.
         *
         * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
         * call ItemApi.GetItemByMerchantItemId() and read item.MerchantItemOid from the result.
         */
        public static void Execute()
        {
            ItemApi itemApi = new ItemApi(Constants.ApiKey);

            int merchantItemOid = 794919; // Baseball1 on the DEMO account

            ItemGatedCodesRequest gatedCodesRequest = new ItemGatedCodesRequest();
            gatedCodesRequest.GatedCodes = new List<ItemGatedCode>
            {
                new ItemGatedCode { Code = "SAMPLECODE123" },
                new ItemGatedCode { Code = "SAMPLECODE456" }
            };

            try
            {
                ItemGatedCodesResponse apiResponse = itemApi.ReplaceGatedCodes(merchantItemOid, gatedCodesRequest);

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
