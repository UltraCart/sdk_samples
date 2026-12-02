using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.item
{
    public class DeleteAllGatedCodes
    {
        /*
         * Delete every gated access code configured for an item.
         *
         * This call changes data and cannot be undone: all of the item's codes are removed at once.
         * If you only want to remove some codes, use DeleteGatedCode() or ReplaceGatedCodes() instead.
         *
         * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
         * call ItemApi.GetItemByMerchantItemId() and read item.MerchantItemOid from the result.
         */
        public static void Execute()
        {
            ItemApi itemApi = new ItemApi(Constants.ApiKey);

            int merchantItemOid = 794919; // Baseball1 on the DEMO account

            try
            {
                BaseResponse apiResponse = itemApi.DeleteAllGatedCodes(merchantItemOid);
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
