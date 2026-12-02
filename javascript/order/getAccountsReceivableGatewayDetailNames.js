import { orderApi } from '../api.js';

/**
 * OrderApi.getAccountsReceivableGatewayDetailNames() looks at the merchant's orders in the Accounts Receivable
 * stage and returns each payment gateway name found on their transactions, paired with the transaction detail
 * names seen on that gateway.
 *
 * This is primarily an internal API call.  It drives the cascading gateway / detail name pickers on the
 * Accounts Receivable filter screen.  The names it returns are the valid inputs for
 * getAccountsReceivableDetailValueHistogram().  It is doubtful you would ever need to use it.
 *
 * Caveats:
 *   - Read only.  No parameters.  Requires the order_read scope.
 *   - The SDK does not define a response model for this call, so data is always null.  A successful call
 *     (no error) is all the SDK reports back.
 */
export class GetAccountsReceivableGatewayDetailNames {
    static async execute() {
        try {
            await new Promise((resolve, reject) => {
                orderApi.getAccountsReceivableGatewayDetailNames(function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            console.log('Accounts receivable gateway / detail names retrieved successfully.');
        } catch (error) {
            console.error('Error retrieving the gateway / detail names:', error);
        }
    }
}

// Optional: If you want to call the method
// GetAccountsReceivableGatewayDetailNames.execute().then(() => {}).catch(error => console.error(error));
