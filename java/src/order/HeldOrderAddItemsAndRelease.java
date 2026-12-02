package order;

import com.ultracart.admin.v2.OrderApi;
import com.ultracart.admin.v2.models.Order;
import com.ultracart.admin.v2.models.OrderAddItemsAndReleaseRequest;
import com.ultracart.admin.v2.models.OrderItem;
import com.ultracart.admin.v2.models.OrderResponse;
import com.ultracart.admin.v2.util.ApiException;

import java.math.BigDecimal;

public class HeldOrderAddItemsAndRelease {
   /*
       OrderApi.heldOrderAddItemsAndRelease() adds items to an order that is in the Hold stage and then releases the
       order from Hold so it continues on (normally to the Shipping Department).

       Parameters:
         orderId                     (required) an order currently in the Hold stage
         addItemsAndReleaseRequest   (required) items to add.  Each needs at least the merchant item id and quantity.
         expand                      (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/

       Caveats:
         - This changes the order.  The added items are FREE items, because payment has already been taken.
         - The order must be in the Hold stage.  Once released it is no longer held, so this only works once per order.
         - Requires the order_write scope.
    */
   public static void execute() {
       OrderApi orderApi = new OrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

       String orderId = "DEMO-0009105942"; // an order in the Hold stage
       String expansion = "item";

       OrderItem item = new OrderItem();
       item.setMerchantItemId("PDF");
       item.setQuantity(BigDecimal.ONE);

       OrderAddItemsAndReleaseRequest addItemsAndReleaseRequest = new OrderAddItemsAndReleaseRequest();
       addItemsAndReleaseRequest.addItemsItem(item);

       try {
           OrderResponse apiResponse = orderApi.heldOrderAddItemsAndRelease(orderId, addItemsAndReleaseRequest, expansion);

           if (apiResponse.getError() != null) {
               System.err.println(apiResponse.getError().getDeveloperMessage());
               System.err.println(apiResponse.getError().getUserMessage());
               return;
           }

           Order order = apiResponse.getOrder();
           System.out.println(order.getOrderId() + " is now in stage: " + order.getCurrentStage());
           for (OrderItem orderItem : order.getItems()) {
               System.out.println("  " + orderItem.getItemIndex() + ": " + orderItem.getMerchantItemId() + " x " + orderItem.getQuantity());
           }
       } catch (ApiException e) {
           System.err.println("Error adding items and releasing the order: " + e.getMessage());
           e.printStackTrace();
       }
   }
}
