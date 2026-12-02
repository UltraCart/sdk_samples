using System;
using System.Collections.Generic;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.customer
{
    public class GetQuickBooksOnlineCustomers
    {
        /*
            GetQuickBooksOnlineCustomers is a typeahead search of your QuickBooks Online customers by display name.
            UltraCart uses it in the customer profile editor to link a customer profile 1:1 with a QuickBooks Online customer.

            q - text matched against the QuickBooks Online customer display name.  Optional.

            Returns up to 100 matches.  Each match has CustomerId (the QuickBooks Online internal id), DisplayName and Email.
            If your account is not connected to QuickBooks Online, the list is empty.  That is a successful response, not an error.
            This method is read only.
         */
        public static void Execute()
        {
            CustomerApi customerApi = new CustomerApi(Constants.ApiKey);

            QuickBooksOnlineCustomersResponse apiResponse = customerApi.GetQuickBooksOnlineCustomers("smith");
            List<QuickBooksOnlineCustomer> qboCustomers = apiResponse.QuickbooksOnlineCustomers ?? new List<QuickBooksOnlineCustomer>();

            if (qboCustomers.Count == 0)
            {
                Console.WriteLine("No QuickBooks Online customers matched.  Is QuickBooks Online connected to this account?");
            }

            foreach (QuickBooksOnlineCustomer qboCustomer in qboCustomers)
            {
                Console.WriteLine(qboCustomer.CustomerId + "  " + qboCustomer.DisplayName + "  " + qboCustomer.Email);
            }
        }
    }
}
