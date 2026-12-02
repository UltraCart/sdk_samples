package customer;

import com.ultracart.admin.v2.CustomerApi;
import com.ultracart.admin.v2.models.CustomerEmailSuppressionRequest;
import com.ultracart.admin.v2.models.CustomerEmailSuppressionResponse;
import com.ultracart.admin.v2.models.CustomerEmailSuppressionResult;
import com.ultracart.admin.v2.util.ApiException;

public class UpdateCustomerEmailSuppression {
    /*
        updateCustomerEmailSuppression clears email suppression for a customer so they can receive email again.
        It is clear only.  It cannot set a suppression flag.

        customerProfileOid - the customer to change.  Look it up with getCustomerByEmail or getCustomersByQuery.
        suppressionChanges - a CustomerEmailSuppressionRequest:
            clearGlobalUnsubscribe - clear the global unsubscribe flag (no-op if already clear)
            clearSpamComplaint     - clear the spam complaint flag (no-op if already clear).  Requires a reason.
            clearBounce            - clear bounce suppression for the address
            consentSource          - how the customer gave consent: phone, email, chat, in_person, written, other
            reason                 - justification, kept on the audit record.  Required when clearing a spam complaint.

        Caveats:
          This CHANGES DATA on the customer profile.  Only clear a suppression when the customer has asked you to.
          Clearing does not subscribe the customer to any list.  Their existing list memberships become deliverable again.
          If the flags were cleared but removing the suppression at the email service provider failed, the call still
          succeeds and returns a warning.  Check getEspSuppressionRemoved() and getEspWarning().
     */
    public static void execute() {
        try {
            CustomerApi customerApi = new CustomerApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            // Replace with a real customer_profile_oid.  Find one with getCustomerByEmail.
            int customerProfileOid = 123456789;

            CustomerEmailSuppressionRequest suppressionChanges = new CustomerEmailSuppressionRequest()
                    .clearGlobalUnsubscribe(true)
                    .clearSpamComplaint(true)
                    .clearBounce(false)
                    .consentSource(CustomerEmailSuppressionRequest.ConsentSourceEnum.EMAIL)
                    .reason("Customer emailed support and asked to receive our emails again.");

            CustomerEmailSuppressionResponse apiResponse = customerApi.updateCustomerEmailSuppression(customerProfileOid, suppressionChanges);
            CustomerEmailSuppressionResult result = apiResponse.getEmailSuppression();

            System.out.println("Email: " + result.getEmail());
            System.out.println("Global unsubscribe cleared: " + result.getGlobalUnsubscribeCleared());
            System.out.println("Spam complaint cleared: " + result.getSpamComplaintCleared());
            System.out.println("Bounce cleared: " + result.getBounceCleared());
            System.out.println("ESP suppression removed: " + result.getEspSuppressionRemoved());
            if (result.getEspWarning() != null) {
                System.out.println("ESP warning: " + result.getEspWarning());
            }
        } catch (ApiException e) {
            System.err.println("An ApiException occurred.  Please review the following error:");
            e.printStackTrace();
        }
    }
}
