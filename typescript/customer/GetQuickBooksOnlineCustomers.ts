import {customerApi} from '../api';
import {QuickBooksOnlineCustomer, QuickBooksOnlineCustomersResponse} from 'ultracart_rest_api_v2_typescript';

/*
    getQuickBooksOnlineCustomers is a typeahead search of your QuickBooks Online customers by display name.
    UltraCart uses it in the customer profile editor to link a customer profile 1:1 with a QuickBooks Online customer.

    q - text matched against the QuickBooks Online customer display name.  Optional.

    Returns up to 100 matches.  Each match has customer_id (the QuickBooks Online internal id), display_name and email.
    If your account is not connected to QuickBooks Online, the list is empty.  That is a successful response, not an error.
    This method is read only.
 */
export class GetQuickBooksOnlineCustomers {
    public static async execute(): Promise<void> {
        try {
            const apiResponse: QuickBooksOnlineCustomersResponse = await customerApi.getQuickBooksOnlineCustomers({q: 'smith'});
            const qboCustomers: QuickBooksOnlineCustomer[] = apiResponse.quickbooks_online_customers || [];

            if (qboCustomers.length === 0) {
                console.log('No QuickBooks Online customers matched.  Is QuickBooks Online connected to this account?');
            }

            for (const qboCustomer of qboCustomers) {
                console.log(`${qboCustomer.customer_id}  ${qboCustomer.display_name}  ${qboCustomer.email || ''}`);
            }
        } catch (error) {
            console.error('Error searching QuickBooks Online customers:', error);
        }
    }
}

// Optional: If you want to call the method
// GetQuickBooksOnlineCustomers.execute().then(() => {}).catch(error => console.error(error));
