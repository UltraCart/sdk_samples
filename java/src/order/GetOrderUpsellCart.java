package order;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.ultracart.admin.v2.OrderApi;
import com.ultracart.admin.v2.models.CartItem;
import com.ultracart.admin.v2.models.OrderResponse;
import com.ultracart.admin.v2.models.OrderUpsellCartRequest;
import com.ultracart.admin.v2.util.ApiException;

import java.math.BigDecimal;

public class GetOrderUpsellCart {
   /*
       OrderApi.getOrderUpsellCart() creates a new shopping cart using cloned information from an existing order, but
       with the items and coupons you specify.  Use it to build a post-purchase upsell offer for a customer.

       Parameters:
         orderId             (required) the order to clone the cart information from
         upsellCartRequest   (required) the cart contents:
             items          the items (item id and quantity) to put in the new cart
             couponCodes    coupons to apply to the new cart
             checkoutUrl    (optional) a checkout URL to return the customer to
         expand              (optional) the expansion to apply to the returned object.  See https://www.ultracart.com/api/

       Caveats:
         - Despite the "get" in the name, this is a PUT that creates a new cart every time it is called.
         - Requires the order_read scope.
    */
   public static void execute() {
       OrderApi orderApi = new OrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

       String orderId = "DEMO-0009106442";

       CartItem cartItem = new CartItem();
       cartItem.setItemId("SHIRT");
       cartItem.setQuantity(BigDecimal.ONE);

       OrderUpsellCartRequest upsellCartRequest = new OrderUpsellCartRequest();
       upsellCartRequest.addItemsItem(cartItem);
       upsellCartRequest.addCouponCodesItem("10POFF");

       try {
           OrderResponse apiResponse = orderApi.getOrderUpsellCart(orderId, upsellCartRequest, null);

           if (apiResponse.getError() != null) {
               System.err.println(apiResponse.getError().getDeveloperMessage());
               System.err.println(apiResponse.getError().getUserMessage());
               return;
           }

           Gson gson = new GsonBuilder().setPrettyPrinting().create();
           System.out.println(gson.toJson(apiResponse));
       } catch (ApiException e) {
           System.err.println("Error creating the upsell cart: " + e.getMessage());
           e.printStackTrace();
       }
   }
}
