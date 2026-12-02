require 'ultracart_api'
require_relative '../constants'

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

customer_api = UltracartClient::CustomerApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

# Replace with a real customer_profile_oid.  Find one with getCustomerByEmail.
customer_profile_oid = 123456789

suppression_changes = UltracartClient::CustomerEmailSuppressionRequest.new(
  clear_global_unsubscribe: true,
  clear_spam_complaint: true,
  clear_bounce: false,
  consent_source: 'email',
  reason: 'Customer emailed support and asked to receive our emails again.'
)

api_response = customer_api.update_customer_email_suppression(customer_profile_oid, suppression_changes)
result = api_response.email_suppression

puts "Email: #{result.email}"
puts "Global unsubscribe cleared: #{result.global_unsubscribe_cleared}"
puts "Spam complaint cleared: #{result.spam_complaint_cleared}"
puts "Bounce cleared: #{result.bounce_cleared}"
puts "ESP suppression removed: #{result.esp_suppression_removed}"
puts "ESP warning: #{result.esp_warning}" unless result.esp_warning.nil?
