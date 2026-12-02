# getAutoOrderEmails retrieves the email delivery records associated with an auto order.
# Each record describes one email sent for the auto order: the recipient, subject, send date and
# delivery details (delivered, opened, clicked, bounced or skipped, with the reason when available).
#
# This call is read-only.
#
# auto_order_oid: the unique identifier of the auto order.  Use getAutoOrdersByQuery or getAutoOrder to find it.

require_relative '../constants'
require 'ultracart_api'

auto_order_api = UltracartClient::AutoOrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

auto_order_oid = 8516476 # use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

api_response = auto_order_api.get_auto_order_emails(auto_order_oid)
emails = api_response.emails

emails.each do |email|
  puts email.inspect
end
