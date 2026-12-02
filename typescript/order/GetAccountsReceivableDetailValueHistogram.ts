import { orderApi } from '../api';

/**
 * getAccountsReceivableDetailValueHistogram looks at the merchant's orders in the Accounts Receivable stage and
 * counts how many times each value of one payment transaction detail appears.  For example, the detail
 * "ucTransactionType" might produce {"Sale": 12, "Auth": 3}.
 *
 * This is primarily an internal API call.  It drives the autocomplete on the detail value input of the
 * Accounts Receivable filter screen.  It is doubtful you would ever need to use it.
 *
 * Parameters:
 *   detail   (required) the name of a payment transaction detail, as found in order.payment.transactions[].details[].name
 *   gateway  (optional) limit the histogram to transactions on this gateway.  Valid gateway and detail names are
 *            returned by getAccountsReceivableGatewayDetailNames.
 *
 * Caveats:
 *   - Read only.  Requires the order_read scope.
 *   - The SDK does not define a response model for this call, so the method resolves to void.  A successful call
 *     (no error thrown) is all the SDK reports back.
 */
export class GetAccountsReceivableDetailValueHistogram {
    public static async execute(): Promise<void> {
        const detail = "ucTransactionType";

        try {
            // To limit the histogram to one gateway, add gateway: "<gateway name>"
            await orderApi.getAccountsReceivableDetailValueHistogram({
                detail: detail
            });

            console.log(`Histogram for transaction detail '${detail}' retrieved successfully.`);
        } catch (error) {
            console.error('Error retrieving the detail value histogram:', error);
        }
    }
}
