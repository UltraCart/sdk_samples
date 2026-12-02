package item;

import com.ultracart.admin.v2.ItemApi;
import com.ultracart.admin.v2.models.ItemInventorySnapshot;
import com.ultracart.admin.v2.models.ItemInventorySnapshotResponse;
import com.ultracart.admin.v2.util.ApiException;
import common.Constants;

public class GetInventorySnapshot {
    /*
     * Retrieves a snapshot of inventory levels for all items in the account.
     * Each entry contains the merchant item id and its inventory level per distribution center.
     *
     * Caveat: this method may be called once every 15 minutes. Calling it more often
     * than that will result in a 429 (Too Many Requests) response.
     *
     * This call takes no parameters and is read-only.
     */
    public static void execute() {
        System.out.println("--- " + GetInventorySnapshot.class.getSimpleName() + " ---");

        try {
            ItemApi itemApi = new ItemApi(Constants.API_KEY, Constants.VERIFY_SSL_FLAG, Constants.DEBUG_MODE);

            ItemInventorySnapshotResponse snapshotResponse = itemApi.getInventorySnapshot();

            for (ItemInventorySnapshot inventory : snapshotResponse.getInventories()) {
                System.out.println(inventory);
            }
        } catch (ApiException ex) {
            System.out.println("An ApiException occurred. Please review the following error:");
            System.out.println(ex.getMessage());
            System.out.println(ex.getResponseBody());
            ex.printStackTrace();
        }
    }
}
