using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.customer
{
    public class UpdateCustomerEmailSuppression
    {
        /*
            UpdateCustomerEmailSuppression clears email suppression for a customer so they can receive email again.
            It is clear only.  It cannot set a suppression flag.

            customerProfileOid - the customer to change.  Look it up with GetCustomerByEmail or GetCustomersByQuery.
            suppressionChanges - a CustomerEmailSuppressionRequest:
                ClearGlobalUnsubscribe - clear the global unsubscribe flag (no-op if already clear)
                ClearSpamComplaint     - clear the spam complaint flag (no-op if already clear).  Requires a reason.
                ClearBounce            - clear bounce suppression for the address
                ConsentSource          - how the customer gave consent: phone, email, chat, in_person, written, other
                Reason                 - justification, kept on the audit record.  Required when clearing a spam complaint.

            Caveats:
              This CHANGES DATA on the customer profile.  Only clear a suppression when the customer has asked you to.
              Clearing does not subscribe the customer to any list.  Their existing list memberships become deliverable again.
              If the flags were cleared but removing the suppression at the email service provider failed, the call still
              succeeds and returns a warning.  Check EspSuppressionRemoved and EspWarning.
         */
        public static void Execute()
        {
            CustomerApi customerApi = new CustomerApi(Constants.ApiKey);

            // Replace with a real customer_profile_oid.  Find one with GetCustomerByEmail.
            int customerProfileOid = 123456789;

            CustomerEmailSuppressionRequest suppressionChanges = new CustomerEmailSuppressionRequest
            {
                ClearGlobalUnsubscribe = true,
                ClearSpamComplaint = true,
                ClearBounce = false,
                ConsentSource = CustomerEmailSuppressionRequest.ConsentSourceEnum.Email,
                Reason = "Customer emailed support and asked to receive our emails again."
            };

            CustomerEmailSuppressionResponse apiResponse = customerApi.UpdateCustomerEmailSuppression(customerProfileOid, suppressionChanges);
            CustomerEmailSuppressionResult result = apiResponse.EmailSuppression;

            Console.WriteLine("Email: " + result.Email);
            Console.WriteLine("Global unsubscribe cleared: " + result.GlobalUnsubscribeCleared);
            Console.WriteLine("Spam complaint cleared: " + result.SpamComplaintCleared);
            Console.WriteLine("Bounce cleared: " + result.BounceCleared);
            Console.WriteLine("ESP suppression removed: " + result.EspSuppressionRemoved);
            if (result.EspWarning != null)
            {
                Console.WriteLine("ESP warning: " + result.EspWarning);
            }
        }
    }
}
