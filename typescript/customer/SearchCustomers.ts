import {customerApi} from '../api';
import {CustomersResponse} from 'ultracart_rest_api_v2_typescript';

/*
    searchCustomers matches a single search value against most customer fields (email, name, company, phone, etc.).

    searchString      - the value to search for.  The server rejects the call with "search_string is required" if omitted.
    signupDtsStart    - optional, only return customers that signed up on or after this date
    signupDtsEnd      - optional, only return customers that signed up on or before this date
    limit / offset    - pagination.  limit defaults to 100 and may not exceed 200.  offset is zero based.
    since, sort       - optional, see the UltraCart REST API documentation
    expand            - optional, object expansion such as "billing,shipping"

    Results come from a cache, so do not update a customer using these objects.  Re-query the customer with
    getCustomer or getCustomerByEmail before making changes.

    For complex queries on specific fields, use getCustomersByQuery instead.
    This method is read only.
 */
export class SearchCustomers {
    public static async execute(): Promise<void> {
        const searchString: string = 'smith';
        const limit: number = 50;
        let offset: number = 0;
        let more: boolean = true;

        try {
            while (more) {
                const apiResponse: CustomersResponse = await customerApi.searchCustomers({
                    searchString: searchString,
                    limit: limit,
                    offset: offset,
                    expand: 'billing'
                });

                for (const customer of apiResponse.customers || []) {
                    console.log(`${customer.customer_profile_oid}  ${customer.email}`);
                }

                const resultSet = apiResponse.metadata?.result_set;
                more = resultSet?.more === true;
                offset = resultSet?.next_offset || 0;
            }
        } catch (error) {
            console.error('Error searching customers:', error);
        }
    }
}

// Optional: If you want to call the method
// SearchCustomers.execute().then(() => {}).catch(error => console.error(error));
