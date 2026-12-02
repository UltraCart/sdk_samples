package item;

import com.ultracart.admin.v2.ItemApi;
import com.ultracart.admin.v2.models.ItemGatedCode;
import com.ultracart.admin.v2.models.ItemGatedCodesRequest;
import com.ultracart.admin.v2.models.ItemGatedCodesResponse;
import com.ultracart.admin.v2.util.ApiException;

public class ReplaceGatedCodes {
    /*
     * Replace the full list of gated access codes for an item.
     *
     * A gated item can only be purchased by a customer who enters a valid access code at checkout.
     * This call changes data:
     *   - existing codes that are not in the request are DELETED
     *   - new codes are inserted
     *   - unchanged codes keep their merchant_item_gated_code_oid and created_dts
     *
     * To add codes without losing the current ones, call getGatedCodes() first and include those codes
     * in the request.  To create random codes, see GenerateGatedCodes.java.
     *
     * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
     * call ItemApi.getItemByMerchantItemId() and read item.getMerchantItemOid() from the result.
     */
    public static void execute() {
        ItemApi itemApi = new ItemApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        int merchantItemOid = 794919; // Baseball1 on the DEMO account

        ItemGatedCodesRequest gatedCodesRequest = new ItemGatedCodesRequest();
        gatedCodesRequest.addGatedCodesItem(new ItemGatedCode().code("SAMPLECODE123"));
        gatedCodesRequest.addGatedCodesItem(new ItemGatedCode().code("SAMPLECODE456"));

        try {
            ItemGatedCodesResponse apiResponse = itemApi.replaceGatedCodes(merchantItemOid, gatedCodesRequest);

            for (ItemGatedCode gatedCode : apiResponse.getGatedCodes()) {
                System.out.println(gatedCode);
            }
        } catch (ApiException e) {
            System.err.println("Exception when calling ItemApi#replaceGatedCodes");
            e.printStackTrace();
        }
    }
}
