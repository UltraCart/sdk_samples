from ultracart.apis import CustomerApi
from ultracart.models import CustomerEmailSuppressionRequest
from samples import api_client

# updateCustomerEmailSuppression clears email suppression for a customer so they can receive email again.
# It is clear only.  It cannot set a suppression flag.
#
# customer_profile_oid - the customer to change.  Look it up with getCustomerByEmail or getCustomersByQuery.
# suppression_changes  - a CustomerEmailSuppressionRequest:
#     clear_global_unsubscribe - clear the global unsubscribe flag (no-op if already clear)
#     clear_spam_complaint     - clear the spam complaint flag (no-op if already clear).  Requires a reason.
#     clear_bounce             - clear bounce suppression for the address
#     consent_source           - how the customer gave consent: phone, email, chat, in_person, written, other
#     reason                   - justification, kept on the audit record.  Required when clearing a spam complaint.
#
# Caveats:
#   This CHANGES DATA on the customer profile.  Only clear a suppression when the customer has asked you to.
#   Clearing does not subscribe the customer to any list.  Their existing list memberships become deliverable again.
#   If the flags were cleared but removing the suppression at the email service provider failed, the call still
#   succeeds and returns a warning.  Check esp_suppression_removed and esp_warning.

customer_api = CustomerApi(api_client())

# Replace with a real customer_profile_oid.  Find one with getCustomerByEmail.
customer_profile_oid = 123456789

suppression_changes = CustomerEmailSuppressionRequest(
    clear_global_unsubscribe=True,
    clear_spam_complaint=True,
    clear_bounce=False,
    consent_source='email',
    reason='Customer emailed support and asked to receive our emails again.'
)

api_response = customer_api.update_customer_email_suppression(customer_profile_oid, suppression_changes)
result = api_response.email_suppression

print(f"Email: {result.get('email')}")
print(f"Global unsubscribe cleared: {result.get('global_unsubscribe_cleared')}")
print(f"Spam complaint cleared: {result.get('spam_complaint_cleared')}")
print(f"Bounce cleared: {result.get('bounce_cleared')}")
print(f"ESP suppression removed: {result.get('esp_suppression_removed')}")
if result.get('esp_warning'):
    print(f"ESP warning: {result.get('esp_warning')}")
