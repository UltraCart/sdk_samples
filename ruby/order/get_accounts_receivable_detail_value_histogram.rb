require_relative '../constants'
require 'ultracart_api'

# get_accounts_receivable_detail_value_histogram looks at the merchant's orders in the Accounts Receivable stage
# and counts how many times each value of one payment transaction detail appears.  For example, the detail
# "ucTransactionType" might produce {"Sale": 12, "Auth": 3}.
#
# This is primarily an internal API call.  It drives the autocomplete on the detail value input of the
# Accounts Receivable filter screen.  It is doubtful you would ever need to use it.
#
# Parameters:
#   detail   (required) the name of a payment transaction detail, as found in order.payment.transactions[].details[].name
#   gateway  (optional) limit the histogram to transactions on this gateway.  Valid gateway and detail names are
#            returned by get_accounts_receivable_gateway_detail_names.
#
# Caveats:
#   - Read only.  Requires the order_read scope.
#   - The SDK does not define a response model for this call, so the method returns nil.  A successful call
#     (no ApiError) is all the SDK reports back.

order_api = UltracartClient::OrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

detail = 'ucTransactionType'

# To limit the histogram to one gateway, pass { gateway: '<gateway name>' } as the second argument.
begin
  order_api.get_accounts_receivable_detail_value_histogram(detail)
  puts "Histogram for transaction detail '#{detail}' retrieved successfully."
rescue UltracartClient::ApiError => e
  puts "API Error: #{e.message}"
end
