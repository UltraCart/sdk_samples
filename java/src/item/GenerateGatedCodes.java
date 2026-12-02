package item;

import com.ultracart.admin.v2.ItemApi;
import com.ultracart.admin.v2.models.ItemGatedCode;
import com.ultracart.admin.v2.models.ItemGatedCodesResponse;
import com.ultracart.admin.v2.models.ItemGenerateGatedCodesRequest;
import com.ultracart.admin.v2.util.ApiException;

public class GenerateGatedCodes {
    /*
     * Generate a batch of random gated access codes for an item.
     *
     * A gated item can only be purchased by a customer who enters a valid access code at checkout.
     * The codes use a profanity-safe character set (no vowels, no 0 or 1).
     *
     * IMPORTANT: the generated codes are NOT saved.  To commit them, pass them to replaceGatedCodes()
     * (PUT, replaces the full list) or insertGatedCode() (POST, one code at a time).
     *
     * ItemGenerateGatedCodesRequest fields:
     *   count                   number of codes to generate (1-1000)
     *   length                  length of each code (8-32)
     *   additionalExistingCodes optional list of codes to also dedupe against (for example, an unsaved draft)
     *
     * merchantItemOid is UltraCart's internal identifier for the item.  If you only know your item id,
     * call ItemApi.getItemByMerchantItemId() and read item.getMerchantItemOid() from the result.
     */
    public static void execute() {
        ItemApi itemApi = new ItemApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        int merchantItemOid = 794919; // Baseball1 on the DEMO account

        ItemGenerateGatedCodesRequest generateRequest = new ItemGenerateGatedCodesRequest();
        generateRequest.setCount(10);
        generateRequest.setLength(12);

        try {
            ItemGatedCodesResponse apiResponse = itemApi.generateGatedCodes(merchantItemOid, generateRequest);

            for (ItemGatedCode gatedCode : apiResponse.getGatedCodes()) {
                System.out.println(gatedCode.getCode());
            }
        } catch (ApiException e) {
            System.err.println("Exception when calling ItemApi#generateGatedCodes");
            e.printStackTrace();
        }
    }
}
