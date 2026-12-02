package auto_order;

import com.ultracart.admin.v2.AutoOrderApi;
import com.ultracart.admin.v2.models.*;
import com.ultracart.admin.v2.util.ApiException;

public class UpdateAutoOrderItemAddOns {
    /*
     * updateAutoOrderItemAddOns updates the add on items attached to a single item of an auto order.
     * Add ons are additional items that ship along with the auto order item on upcoming rebills.
     * Returns the updated auto order, populated according to the expansion requested.
     *
     * Each add on item (AutoOrderAddonItem) has:
     *   item_id: the merchant item id of the add on item
     *   quantity: how many to include
     *   next_x_orders: how many upcoming rebills the add on is included in
     *   free_shipping: true to ship the add on for free
     *   arbitrary_unit_cost: optional unit cost override
     *   options: optional item options as label/value pairs (AutoOrderAddonItemOption)
     *
     * This changes the auto order.  The SDK docs do not say whether add ons left out of the request are kept,
     * so review the item's current add_ons with getAutoOrder first and send the complete list you want.
     */
    public static void execute() {
        AutoOrderApi autoOrderApi = new AutoOrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
        int autoOrderOid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        int autoOrderItemOid = 136401110; // the auto_order_item_oid of the item within that auto order

        AutoOrderAddonItem addOnItem = new AutoOrderAddonItem();
        addOnItem.setItemId("Bone");
        addOnItem.setQuantity(1);
        addOnItem.setNextXOrders(3);
        addOnItem.setFreeShipping(false);

        AutoOrderAddonItemsUpdateRequest addOnsRequest = new AutoOrderAddonItemsUpdateRequest();
        addOnsRequest.addAddOnItemsItem(addOnItem);

        try {
            AutoOrderResponse apiResponse = autoOrderApi.updateAutoOrderItemAddOns(autoOrderOid, autoOrderItemOid, addOnsRequest, expand);
            AutoOrder updatedAutoOrder = apiResponse.getAutoOrder();
            System.out.println(updatedAutoOrder);
        } catch (ApiException e) {
            System.err.println("Exception when calling AutoOrderApi#updateAutoOrderItemAddOns");
            e.printStackTrace();
        }
    }
}
