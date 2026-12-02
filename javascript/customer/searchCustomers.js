import {customerApi} from '../api.js';

/*
    searchCustomers matches a single search value against most customer fields (email, name, company, phone, etc.).

    search_string     - the value to search for.  The server rejects the call with "search_string is required" if omitted.
    signup_dts_start  - optional, only return customers that signed up on or after this date
    signup_dts_end    - optional, only return customers that signed up on or before this date
    _limit / _offset  - pagination.  _limit defaults to 100 and may not exceed 200.  _offset is zero based.
    _since, _sort     - optional, see the UltraCart REST API documentation
    _expand           - optional, object expansion such as "billing,shipping"

    Results come from a cache, so do not update a customer using these objects.  Re-query the customer with
    getCustomer or getCustomerByEmail before making changes.

    For complex queries on specific fields, use getCustomersByQuery instead.
    This method is read only.
 */
export class SearchCustomers {
    static async execute() {
        const searchString = 'smith';
        const limit = 50;
        let offset = 0;
        let more = true;

        try {
            while (more) {
                const opts = {
                    search_string: searchString,
                    _limit: limit,
                    _offset: offset,
                    _expand: 'billing'
                };

                const apiResponse = await new Promise((resolve, reject) => {
                    customerApi.searchCustomers(opts, function (error, data, response) {
                        if (error) {
                            reject(error);
                        } else {
                            resolve(data);
                        }
                    });
                });

                for (const customer of apiResponse.customers || []) {
                    console.log(`${customer.customer_profile_oid}  ${customer.email}`);
                }

                const resultSet = apiResponse.metadata.result_set;
                more = resultSet.more === true;
                offset = resultSet.next_offset;
            }
        } catch (error) {
            console.error('Error searching customers:', error);
        }
    }
}

// Optional: If you want to call the method
// SearchCustomers.execute().then(() => {}).catch(error => console.error(error));
