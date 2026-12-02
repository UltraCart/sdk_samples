package customer;

import com.ultracart.admin.v2.CustomerApi;
import com.ultracart.admin.v2.models.Customer;
import com.ultracart.admin.v2.models.CustomersResponse;
import com.ultracart.admin.v2.models.ResultSet;
import com.ultracart.admin.v2.util.ApiException;

public class SearchCustomers {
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
    public static void execute() {
        try {
            CustomerApi customerApi = new CustomerApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            String searchString = "smith";
            int limit = 50;
            int offset = 0;
            boolean more = true;

            while (more) {
                CustomersResponse apiResponse = customerApi.searchCustomers(searchString, null, null, limit, offset, null, null, "billing");

                if (apiResponse.getCustomers() != null) {
                    for (Customer customer : apiResponse.getCustomers()) {
                        System.out.println(customer.getCustomerProfileOid() + "  " + customer.getEmail());
                    }
                }

                ResultSet resultSet = apiResponse.getMetadata().getResultSet();
                more = Boolean.TRUE.equals(resultSet.getMore());
                offset = resultSet.getNextOffset() == null ? 0 : resultSet.getNextOffset();
            }
        } catch (ApiException e) {
            System.err.println("An ApiException occurred.  Please review the following error:");
            e.printStackTrace();
        }
    }
}
