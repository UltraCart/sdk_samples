package item;

import com.ultracart.admin.v2.ItemApi;
import com.ultracart.admin.v2.models.BaseResponse;
import com.ultracart.admin.v2.util.ApiException;

public class DeleteGatedCode {
    /*
     * Delete a single gated access code from an item by its oid.
     *
     * This call changes data: the code is removed and customers can no longer use it at checkout.
     *
     * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
     * call ItemApi.getItemByMerchantItemId() and read item.getMerchantItemOid() from the result.
     *
     * merchantItemGatedCodeOid identifies the code.  Call ItemApi.getGatedCodes() to list the codes
     * for an item and read getMerchantItemGatedCodeOid() from the one you want to remove.
     */
    public static void execute() {
        ItemApi itemApi = new ItemApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        int merchantItemOid = 794919; // Baseball1 on the DEMO account
        int merchantItemGatedCodeOid = 6; // from getGatedCodes()

        try {
            BaseResponse apiResponse = itemApi.deleteGatedCode(merchantItemOid, merchantItemGatedCodeOid);
            System.out.println(apiResponse);
        } catch (ApiException e) {
            System.err.println("Exception when calling ItemApi#deleteGatedCode");
            e.printStackTrace();
        }
    }
}
