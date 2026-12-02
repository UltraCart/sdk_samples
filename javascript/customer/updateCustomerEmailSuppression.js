import {customerApi} from '../api.js';

/*
    updateCustomerEmailSuppression clears email suppression for a customer so they can receive email again.
    It is clear only.  It cannot set a suppression flag.

    customer_profile_oid - the customer to change.  Look it up with getCustomerByEmail or getCustomersByQuery.
    suppression_changes  - a CustomerEmailSuppressionRequest:
        clear_global_unsubscribe - clear the global unsubscribe flag (no-op if already clear)
        clear_spam_complaint     - clear the spam complaint flag (no-op if already clear).  Requires a reason.
        clear_bounce             - clear bounce suppression for the address
        consent_source           - how the customer gave consent: phone, email, chat, in_person, written, other
        reason                   - justification, kept on the audit record.  Required when clearing a spam complaint.

    Caveats:
      This CHANGES DATA on the customer profile.  Only clear a suppression when the customer has asked you to.
      Clearing does not subscribe the customer to any list.  Their existing list memberships become deliverable again.
      If the flags were cleared but removing the suppression at the email service provider failed, the call still
      succeeds and returns a warning.  Check esp_suppression_removed and esp_warning.
 */
export class UpdateCustomerEmailSuppression {
    static async execute() {
        // Replace with a real customer_profile_oid.  Find one with getCustomerByEmail.
        const customerProfileOid = 123456789;

        const suppressionChanges = {
            clear_global_unsubscribe: true,
            clear_spam_complaint: true,
            clear_bounce: false,
            consent_source: 'email',
            reason: 'Customer emailed support and asked to receive our emails again.'
        };

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                customerApi.updateCustomerEmailSuppression(customerProfileOid, suppressionChanges, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            const result = apiResponse.email_suppression;
            console.log(`Email: ${result.email}`);
            console.log(`Global unsubscribe cleared: ${result.global_unsubscribe_cleared}`);
            console.log(`Spam complaint cleared: ${result.spam_complaint_cleared}`);
            console.log(`Bounce cleared: ${result.bounce_cleared}`);
            console.log(`ESP suppression removed: ${result.esp_suppression_removed}`);
            if (result.esp_warning) {
                console.log(`ESP warning: ${result.esp_warning}`);
            }
        } catch (error) {
            console.error('Error clearing customer email suppression:', error);
        }
    }
}

// Optional: If you want to call the method
// UpdateCustomerEmailSuppression.execute().then(() => {}).catch(error => console.error(error));
