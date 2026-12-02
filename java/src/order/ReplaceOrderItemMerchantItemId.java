package order;

import com.ultracart.admin.v2.OrderApi;
import com.ultracart.admin.v2.models.OrderItem;
import com.ultracart.admin.v2.models.OrderResponse;
import com.ultracart.admin.v2.models.ReplaceOrderItemIdRequest;
import com.ultracart.admin.v2.util.ApiException;

public class ReplaceOrderItemMerchantItemId {
   /*
       OrderApi.replaceOrderItemMerchantItemId() swaps the item id on one order item for another merchant item id,
       leaving every other attribute and property of that item unchanged.
       It is a custom method created for a merchant who needed to correct item ids after shipping errors.
       It is doubtful you will ever need this method.

       Parameters:
         orderId                     (required) the order to change
         replaceOrderItemIdRequest   (required):
             orderId                      the same order id
             itemIndex                    which order item to change.  Must match order.items[].item_index
             merchantItemId               the item id currently on that order item
             replacementMerchantItemId    the item id to put in its place
         expand                      (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/

       Caveats:
         - This changes the order.
         - Requires the order_write scope.
    */
   public static void execute() {
       OrderApi orderApi = new OrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

       String orderId = "DEMO-0009106442";
       String expansion = "item";

       ReplaceOrderItemIdRequest replaceRequest = new ReplaceOrderItemIdRequest();
       replaceRequest.setOrderId(orderId);
       replaceRequest.setItemIndex(1);
       replaceRequest.setMerchantItemId("BONE");
       replaceRequest.setReplacementMerchantItemId("SHIRT");

       try {
           OrderResponse apiResponse = orderApi.replaceOrderItemMerchantItemId(orderId, replaceRequest, expansion);

           if (apiResponse.getError() != null) {
               System.err.println(apiResponse.getError().getDeveloperMessage());
               System.err.println(apiResponse.getError().getUserMessage());
               return;
           }

           for (OrderItem item : apiResponse.getOrder().getItems()) {
               System.out.println(item.getItemIndex() + ": " + item.getMerchantItemId());
           }
       } catch (ApiException e) {
           System.err.println("Error replacing the order item id: " + e.getMessage());
           e.printStackTrace();
       }
   }
}
