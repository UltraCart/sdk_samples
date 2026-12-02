using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.auto_order
{
    public class UpdateAutoOrderItemFrequency
    {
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
        public static void Execute()
        {
            AutoOrderApi autoOrderApi = new AutoOrderApi(Constants.ApiKey);

            string expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
            int autoOrderOid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
            int autoOrderItemOid = 136401110; // the auto_order_item_oid of the item within that auto order

            AutoOrderItemFrequencyUpdateRequest frequencyRequest = new AutoOrderItemFrequencyUpdateRequest();
            frequencyRequest.Frequency = AutoOrderItemFrequencyUpdateRequest.FrequencyEnum.Every;
            frequencyRequest.ArbitraryScheduleDays = 60;
            frequencyRequest.FireFlowTrigger = true;

            AutoOrderResponse apiResponse = autoOrderApi.UpdateAutoOrderItemFrequency(autoOrderOid, autoOrderItemOid, frequencyRequest, expand);
            AutoOrder updatedAutoOrder = apiResponse.AutoOrder;
            System.Console.WriteLine(updatedAutoOrder);
        }
    }
}
