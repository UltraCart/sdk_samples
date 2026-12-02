package customer;

import com.ultracart.admin.v2.CustomerApi;
import com.ultracart.admin.v2.models.QuickBooksOnlineCustomer;
import com.ultracart.admin.v2.models.QuickBooksOnlineCustomersResponse;
import com.ultracart.admin.v2.util.ApiException;

import java.util.ArrayList;
import java.util.List;

public class GetQuickBooksOnlineCustomers {
    /*
        getQuickBooksOnlineCustomers is a typeahead search of your QuickBooks Online customers by display name.
        UltraCart uses it in the customer profile editor to link a customer profile 1:1 with a QuickBooks Online customer.

        q - text matched against the QuickBooks Online customer display name.  Optional.

        Returns up to 100 matches.  Each match has customer_id (the QuickBooks Online internal id), display_name and email.
        If your account is not connected to QuickBooks Online, the list is empty.  That is a successful response, not an error.
        This method is read only.
     */
    public static void execute() {
        try {
            CustomerApi customerApi = new CustomerApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            QuickBooksOnlineCustomersResponse apiResponse = customerApi.getQuickBooksOnlineCustomers("smith");
            List<QuickBooksOnlineCustomer> qboCustomers = apiResponse.getQuickbooksOnlineCustomers();
            if (qboCustomers == null) {
                qboCustomers = new ArrayList<>();
            }

            if (qboCustomers.isEmpty()) {
                System.out.println("No QuickBooks Online customers matched.  Is QuickBooks Online connected to this account?");
            }

            for (QuickBooksOnlineCustomer qboCustomer : qboCustomers) {
                System.out.println(qboCustomer.getCustomerId() + "  " + qboCustomer.getDisplayName() + "  " + qboCustomer.getEmail());
            }
        } catch (ApiException e) {
            System.err.println("An ApiException occurred.  Please review the following error:");
            e.printStackTrace();
        }
    }
}
