using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.auto_order
{
    public class UpdateAutoOrderPayment
    {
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
        public static void Execute()
        {
            AutoOrderApi autoOrderApi = new AutoOrderApi(Constants.ApiKey);

            string expand = "items"; // see https://www.ultracart.com/api/#resource_auto_order.html for list
            int autoOrderOid = 8864708; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

            AutoOrderPaymentUpdateRequest paymentRequest = new AutoOrderPaymentUpdateRequest();
            paymentRequest.CardNumberToken = "replace_with_hosted_fields_card_number_token";
            paymentRequest.CardVerificationNumberToken = "replace_with_hosted_fields_cvv_token";
            paymentRequest.CardExpirationMonth = 12;
            paymentRequest.CardExpirationYear = 2030;
            paymentRequest.CardType = AutoOrderPaymentUpdateRequest.CardTypeEnum.VISA;
            paymentRequest.AttemptRebill = false;

            AutoOrderRebillResponse apiResponse = autoOrderApi.UpdateAutoOrderPayment(autoOrderOid, paymentRequest, expand);

            System.Console.WriteLine("Rebill attempted: " + apiResponse.RebillAttempted);
            if (apiResponse.RebillAttempted == true)
            {
                System.Console.WriteLine("Rebill success: " + apiResponse.RebillSuccess);
                System.Console.WriteLine("Rebill order id: " + apiResponse.RebillOrderId);
                System.Console.WriteLine("Failure reason: " + apiResponse.FailureReason);
            }
            System.Console.WriteLine(apiResponse.AutoOrder);
        }
    }
}
