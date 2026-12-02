package auto_order;

import com.ultracart.admin.v2.AutoOrderApi;
import com.ultracart.admin.v2.models.*;
import com.ultracart.admin.v2.util.ApiException;

public class UpdateAutoOrderPayment {
    /*
     * updateAutoOrderPayment updates the credit card on the original order behind an auto order, along with any
     * rebills sitting in accounts receivable, and reactivates the auto order.
     *
     * Card data is accepted as hosted field tokens only.  Raw card numbers and card verification numbers are rejected.
     * Create the tokens with UltraCart Hosted Fields in the customer's browser.  Tokens are valid for two hours.
     *
     *   card_number_token: hosted field token for the credit card number
     *   card_verification_number_token: hosted field token for the CVV.  Required when the order has a vaulted
     *                                   card that must be re-vaulted.
     *   card_expiration_month: 1-12
     *   card_expiration_year: four digit year
     *   card_type: optional.  When the hosted field token carries the card type, the token wins.
     *   attempt_rebill: true to also attempt the rebill immediately.  Defaults to false.
     *
     * WARNING: this changes payment data, and with attempt_rebill=true it also charges the customer.
     * The rebill attempt runs synchronously and may take some time while the gateway is contacted.
     * A declined card is NOT an API error.  Check rebill_attempted, rebill_success, rebill_order_id and
     * failure_reason on the response.
     */
    public static void execute() {
        AutoOrderApi autoOrderApi = new AutoOrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
        int autoOrderOid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

        AutoOrderPaymentUpdateRequest paymentRequest = new AutoOrderPaymentUpdateRequest();
        paymentRequest.setCardNumberToken("replace_with_hosted_fields_card_number_token");
        paymentRequest.setCardVerificationNumberToken("replace_with_hosted_fields_cvv_token");
        paymentRequest.setCardExpirationMonth(12);
        paymentRequest.setCardExpirationYear(2030);
        paymentRequest.setCardType(AutoOrderPaymentUpdateRequest.CardTypeEnum.VISA);
        paymentRequest.setAttemptRebill(false);

        try {
            AutoOrderRebillResponse apiResponse = autoOrderApi.updateAutoOrderPayment(autoOrderOid, paymentRequest, expand);

            System.out.println("Rebill attempted: " + apiResponse.getRebillAttempted());
            if (Boolean.TRUE.equals(apiResponse.getRebillAttempted())) {
                System.out.println("Rebill success: " + apiResponse.getRebillSuccess());
                System.out.println("Rebill order id: " + apiResponse.getRebillOrderId());
                System.out.println("Failure reason: " + apiResponse.getFailureReason());
            }
            System.out.println(apiResponse.getAutoOrder());
        } catch (ApiException e) {
            System.err.println("Exception when calling AutoOrderApi#updateAutoOrderPayment");
            e.printStackTrace();
        }
    }
}
