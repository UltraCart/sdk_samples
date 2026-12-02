package item;

import com.ultracart.admin.v2.ItemApi;
import com.ultracart.admin.v2.models.ItemGatedCode;
import com.ultracart.admin.v2.models.ItemGatedCodeResponse;
import com.ultracart.admin.v2.util.ApiException;

public class InsertGatedCode {
    /*
     * Add a single gated access code to an item.
     *
     * A gated item can only be purchased by a customer who enters a valid access code at checkout.
     * The server assigns merchant_item_gated_code_oid and created_dts, so only the code itself is needed.
     * This call changes data: the new code is saved on the item immediately.
     *
     * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
     * call ItemApi.getItemByMerchantItemId() and read item.getMerchantItemOid() from the result.
     *
     * Need random codes?  See GenerateGatedCodes.java.
     */
    public static void execute() {
        ItemApi itemApi = new ItemApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        int merchantItemOid = 794919; // Baseball1 on the DEMO account

        ItemGatedCode gatedCode = new ItemGatedCode();
        gatedCode.setCode("SAMPLECODE123");

        try {
            ItemGatedCodeResponse apiResponse = itemApi.insertGatedCode(merchantItemOid, gatedCode);
            System.out.println(apiResponse.getGatedCode());
        } catch (ApiException e) {
            System.err.println("Exception when calling ItemApi#insertGatedCode");
            e.printStackTrace();
        }
    }
}
