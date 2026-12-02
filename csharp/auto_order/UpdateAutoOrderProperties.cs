using System.Collections.Generic;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.auto_order
{
    public class UpdateAutoOrderProperties
    {
        /*
         * updateAutoOrderProperties updates the properties (name/value pairs) on an auto order.
         * Auto order properties are custom data kept with the auto order, for example a reference from an
         * external system.  Returns the updated auto order, populated according to the expansion requested.
         *
         * This changes the auto order.  The SDK docs do not say whether properties left out of the request are kept,
         * so review the current properties with getAutoOrder first and send the complete list you want.
         */
        public static void Execute()
        {
            AutoOrderApi autoOrderApi = new AutoOrderApi(Constants.ApiKey);

            string expand = "properties"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
            int autoOrderOid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

            AutoOrderProperty property = new AutoOrderProperty();
            property.Name = "crm_customer_id";
            property.Value = "CRM-10001";

            AutoOrderPropertiesUpdateRequest propertiesRequest = new AutoOrderPropertiesUpdateRequest();
            propertiesRequest.Properties = new List<AutoOrderProperty> { property };

            AutoOrderResponse apiResponse = autoOrderApi.UpdateAutoOrderProperties(autoOrderOid, propertiesRequest, expand);
            AutoOrder updatedAutoOrder = apiResponse.AutoOrder;
            System.Console.WriteLine(updatedAutoOrder);
        }
    }
}
