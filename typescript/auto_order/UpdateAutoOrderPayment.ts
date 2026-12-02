import {autoOrderApi} from '../api';
import { AutoOrderPaymentUpdateRequest, AutoOrderPaymentUpdateRequestCardTypeEnum } from 'ultracart_rest_api_v2_typescript';

/**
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
export class UpdateAutoOrderPayment {
    public static async execute(): Promise<void> {
        // see https://www.ultracart.com/api/#resource_auto_order.html for list
        const expand = "items";

        // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
        const autoOrderOid: number = 8864708;

        const paymentRequest: AutoOrderPaymentUpdateRequest = {
            card_number_token: "replace_with_hosted_fields_card_number_token",
            card_verification_number_token: "replace_with_hosted_fields_cvv_token",
            card_expiration_month: 12,
            card_expiration_year: 2030,
            card_type: AutoOrderPaymentUpdateRequestCardTypeEnum.Visa,
            attempt_rebill: false
        };

        const apiResponse = await autoOrderApi.updateAutoOrderPayment({
            autoOrderOid: autoOrderOid,
            autoOrderPaymentUpdateRequest: paymentRequest,
            expand: expand
        });

        console.log(`Rebill attempted: ${apiResponse.rebill_attempted}`);
        if (apiResponse.rebill_attempted) {
            console.log(`Rebill success: ${apiResponse.rebill_success}`);
            console.log(`Rebill order id: ${apiResponse.rebill_order_id}`);
            console.log(`Failure reason: ${apiResponse.failure_reason}`);
        }
        console.log(apiResponse.auto_order);
    }
}

// Optional: If you want to call the method
// UpdateAutoOrderPayment.execute().then(() => {}).catch(error => console.error(error));
