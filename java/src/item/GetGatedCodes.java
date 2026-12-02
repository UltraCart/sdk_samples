package item;

import com.ultracart.admin.v2.ItemApi;
import com.ultracart.admin.v2.models.ItemGatedCode;
import com.ultracart.admin.v2.models.ItemGatedCodesResponse;
import com.ultracart.admin.v2.util.ApiException;

public class GetGatedCodes {
    /*
     * Retrieve all unredeemed gated access codes configured for an item.
     *
     * A gated item can only be purchased by a customer who enters a valid access code at checkout.
     * This call is read-only.
     *
     * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
     * call ItemApi.getItemByMerchantItemId() and read item.getMerchantItemOid() from the result.
     *
     * Each ItemGatedCode contains: code, created_dts, merchant_item_gated_code_oid, merchant_item_oid
     */
    public static void execute() {
        ItemApi itemApi = new ItemApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        int merchantItemOid = 794919; // Baseball1 on the DEMO account

        try {
            ItemGatedCodesResponse apiResponse = itemApi.getGatedCodes(merchantItemOid);

            for (ItemGatedCode gatedCode : apiResponse.getGatedCodes()) {
                System.out.println(gatedCode);
            }
        } catch (ApiException e) {
            System.err.println("Exception when calling ItemApi#getGatedCodes");
            e.printStackTrace();
        }
    }
}
