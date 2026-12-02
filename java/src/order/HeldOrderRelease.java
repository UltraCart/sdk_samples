package order;

import com.ultracart.admin.v2.OrderApi;
import com.ultracart.admin.v2.models.Order;
import com.ultracart.admin.v2.models.OrderResponse;
import com.ultracart.admin.v2.util.ApiException;

public class HeldOrderRelease {
   /*
       OrderApi.heldOrderRelease() releases an order from the Hold stage so it continues on (normally to the
       Shipping Department).  To add free items to the order at the same time, see HeldOrderAddItemsAndRelease.

       Parameters:
         orderId  (required) an order currently in the Hold stage
         expand   (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/

       Caveats:
         - This changes the order stage.  Once released the order is no longer held, so this only works once per order.
         - Requires the order_write scope.
    */
   public static void execute() {
       OrderApi orderApi = new OrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

       String orderId = "DEMO-0009105942"; // an order in the Hold stage
       String expansion = "summary";

       try {
           OrderResponse apiResponse = orderApi.heldOrderRelease(orderId, expansion);

           if (apiResponse.getError() != null) {
               System.err.println(apiResponse.getError().getDeveloperMessage());
               System.err.println(apiResponse.getError().getUserMessage());
               return;
           }

           Order order = apiResponse.getOrder();
           System.out.println(order.getOrderId() + " is now in stage: " + order.getCurrentStage());
       } catch (ApiException e) {
           System.err.println("Error releasing the order: " + e.getMessage());
           e.printStackTrace();
       }
   }
}
