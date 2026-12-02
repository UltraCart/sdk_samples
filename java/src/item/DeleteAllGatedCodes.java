package item;

import com.ultracart.admin.v2.ItemApi;
import com.ultracart.admin.v2.models.BaseResponse;
import com.ultracart.admin.v2.util.ApiException;

public class DeleteAllGatedCodes {
    /*
     * Delete every gated access code configured for an item.
     *
     * This call changes data and cannot be undone: all of the item's codes are removed at once.
     * If you only want to remove some codes, use deleteGatedCode() or replaceGatedCodes() instead.
     *
     * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
     * call ItemApi.getItemByMerchantItemId() and read item.getMerchantItemOid() from the result.
     */
    public static void execute() {
        ItemApi itemApi = new ItemApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        int merchantItemOid = 794919; // Baseball1 on the DEMO account

        try {
            BaseResponse apiResponse = itemApi.deleteAllGatedCodes(merchantItemOid);
            System.out.println(apiResponse);
        } catch (ApiException e) {
            System.err.println("Exception when calling ItemApi#deleteAllGatedCodes");
            e.printStackTrace();
        }
    }
}
