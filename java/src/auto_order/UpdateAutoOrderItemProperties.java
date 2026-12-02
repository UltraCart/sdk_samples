package auto_order;

import com.ultracart.admin.v2.AutoOrderApi;
import com.ultracart.admin.v2.models.*;
import com.ultracart.admin.v2.util.ApiException;

public class UpdateAutoOrderItemProperties {
    /*
     * updateAutoOrderItemProperties updates the properties (name/value pairs) on a single item of an auto order.
     * Item properties are custom data kept with the auto order item, for example a reference from an
     * external system.  Returns the updated auto order, populated according to the expansion requested.
     *
     * This changes the auto order.  The SDK docs do not say whether properties left out of the request are kept,
     * so review the item's current properties with getAutoOrder first and send the complete list you want.
     */
    public static void execute() {
        AutoOrderApi autoOrderApi = new AutoOrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
        int autoOrderOid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        int autoOrderItemOid = 136401110; // the auto_order_item_oid of the item within that auto order

        AutoOrderProperty property = new AutoOrderProperty();
        property.setName("engraving");
        property.setValue("Happy Birthday");

        AutoOrderPropertiesUpdateRequest propertiesRequest = new AutoOrderPropertiesUpdateRequest();
        propertiesRequest.addPropertiesItem(property);

        try {
            AutoOrderResponse apiResponse = autoOrderApi.updateAutoOrderItemProperties(autoOrderOid, autoOrderItemOid, propertiesRequest, expand);
            AutoOrder updatedAutoOrder = apiResponse.getAutoOrder();
            System.out.println(updatedAutoOrder);
        } catch (ApiException e) {
            System.err.println("Exception when calling AutoOrderApi#updateAutoOrderItemProperties");
            e.printStackTrace();
        }
    }
}
