package auto_order;

import com.ultracart.admin.v2.AutoOrderApi;
import com.ultracart.admin.v2.models.*;
import com.ultracart.admin.v2.util.ApiException;

public class UpdateAutoOrderItemFrequency {
    /*
     * updateAutoOrderItemFrequency changes the rebill frequency of a single auto order item.
     *
     * frequency: the same values accepted by updateAutoOrder.  Use "Every..." with arbitrary_schedule_days
     *            for a custom number of days (for example every 60 days).
     * fire_flow_trigger: true fires the auto order frequency change flow trigger (StoreFront Communications),
     *            which can send the customer a frequency change email.  It only fires if the frequency changed.
     *
     * The item's auto order schedule must repeat forever (the last step is an item step with no repeat count).
     * Otherwise a 400 is returned.  Sending the current frequency is a no-op and fires nothing.
     */
    public static void execute() {
        AutoOrderApi autoOrderApi = new AutoOrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
        int autoOrderOid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        int autoOrderItemOid = 136401110; // the auto_order_item_oid of the item within that auto order

        AutoOrderItemFrequencyUpdateRequest frequencyRequest = new AutoOrderItemFrequencyUpdateRequest();
        frequencyRequest.setFrequency(AutoOrderItemFrequencyUpdateRequest.FrequencyEnum.fromValue("Every..."));
        frequencyRequest.setArbitraryScheduleDays(60);
        frequencyRequest.setFireFlowTrigger(true);

        try {
            AutoOrderResponse apiResponse = autoOrderApi.updateAutoOrderItemFrequency(autoOrderOid, autoOrderItemOid, frequencyRequest, expand);
            AutoOrder updatedAutoOrder = apiResponse.getAutoOrder();
            System.out.println(updatedAutoOrder);
        } catch (ApiException e) {
            System.err.println("Exception when calling AutoOrderApi#updateAutoOrderItemFrequency");
            e.printStackTrace();
        }
    }
}
