using System.Collections.Generic;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.auto_order
{
    public class UpdateAutoOrderItemProperties
    {
        /*
         * updateAutoOrderItemProperties updates the properties (name/value pairs) on a single item of an auto order.
         * Item properties are custom data kept with the auto order item, for example a reference from an
         * external system.  Returns the updated auto order, populated according to the expansion requested.
         *
         * This changes the auto order.  The SDK docs do not say whether properties left out of the request are kept,
         * so review the item's current properties with getAutoOrder first and send the complete list you want.
         */
        public static void Execute()
        {
            AutoOrderApi autoOrderApi = new AutoOrderApi(Constants.ApiKey);

            string expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
            int autoOrderOid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
            int autoOrderItemOid = 136401110; // the auto_order_item_oid of the item within that auto order

            AutoOrderProperty property = new AutoOrderProperty();
            property.Name = "engraving";
            property.Value = "Happy Birthday";

            AutoOrderPropertiesUpdateRequest propertiesRequest = new AutoOrderPropertiesUpdateRequest();
            propertiesRequest.Properties = new List<AutoOrderProperty> { property };

            AutoOrderResponse apiResponse = autoOrderApi.UpdateAutoOrderItemProperties(autoOrderOid, autoOrderItemOid, propertiesRequest, expand);
            AutoOrder updatedAutoOrder = apiResponse.AutoOrder;
            System.Console.WriteLine(updatedAutoOrder);
        }
    }
}
