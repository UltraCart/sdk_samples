require 'ultracart_api'
require_relative '../constants'

# getQuickBooksOnlineCustomers is a typeahead search of your QuickBooks Online customers by display name.
# UltraCart uses it in the customer profile editor to link a customer profile 1:1 with a QuickBooks Online customer.
#
# q - text matched against the QuickBooks Online customer display name.  Optional.
#
# Returns up to 100 matches.  Each match has customer_id (the QuickBooks Online internal id), display_name and email.
# If your account is not connected to QuickBooks Online, the list is empty.  That is a successful response, not an error.
# This method is read only.

customer_api = UltracartClient::CustomerApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

api_response = customer_api.get_quick_books_online_customers({ q: 'smith' })
qbo_customers = api_response.quickbooks_online_customers || []

if qbo_customers.empty?
  puts 'No QuickBooks Online customers matched.  Is QuickBooks Online connected to this account?'
end

qbo_customers.each do |qbo_customer|
  puts "#{qbo_customer.customer_id}  #{qbo_customer.display_name}  #{qbo_customer.email}"
end
