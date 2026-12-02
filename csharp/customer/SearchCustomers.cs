using System;
using System.Collections.Generic;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.customer
{
    public class SearchCustomers
    {
        /*
            SearchCustomers matches a single search value against most customer fields (email, name, company, phone, etc.).

            searchString      - the value to search for.  The server rejects the call with "search_string is required" if omitted.
            signupDtsStart    - optional, only return customers that signed up on or after this date
            signupDtsEnd      - optional, only return customers that signed up on or before this date
            limit / offset    - pagination.  limit defaults to 100 and may not exceed 200.  offset is zero based.
            since, sort       - optional, see the UltraCart REST API documentation
            expand            - optional, object expansion such as "billing,shipping"

            Results come from a cache, so do not update a customer using these objects.  Re-query the customer with
            GetCustomer or GetCustomerByEmail before making changes.

            For complex queries on specific fields, use GetCustomersByQuery instead.
            This method is read only.
         */
        public static void Execute()
        {
            CustomerApi customerApi = new CustomerApi(Constants.ApiKey);

            string searchString = "smith";
            int limit = 50;
            int offset = 0;
            bool more = true;

            while (more)
            {
                CustomersResponse apiResponse = customerApi.SearchCustomers(searchString, null, null, limit, offset, null, null, "billing");

                foreach (Customer customer in apiResponse.Customers ?? new List<Customer>())
                {
                    Console.WriteLine(customer.CustomerProfileOid + "  " + customer.Email);
                }

                ResultSet resultSet = apiResponse.Metadata.ResultSet;
                more = resultSet.More;
                offset = resultSet.NextOffset;
            }
        }
    }
}
