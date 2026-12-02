using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.item
{
    public class DeleteGatedCode
    {
        /*
         * Delete a single gated access code from an item by its oid.
         *
         * This call changes data: the code is removed and customers can no longer use it at checkout.
         *
         * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
         * call ItemApi.GetItemByMerchantItemId() and read item.MerchantItemOid from the result.
         *
         * merchantItemGatedCodeOid identifies the code.  Call ItemApi.GetGatedCodes() to list the codes
         * for an item and read MerchantItemGatedCodeOid from the one you want to remove.
         */
        public static void Execute()
        {
            ItemApi itemApi = new ItemApi(Constants.ApiKey);

            int merchantItemOid = 794919; // Baseball1 on the DEMO account
            int merchantItemGatedCodeOid = 6; // from GetGatedCodes()

            try
            {
                BaseResponse apiResponse = itemApi.DeleteGatedCode(merchantItemOid, merchantItemGatedCodeOid);
                Console.WriteLine(apiResponse);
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
