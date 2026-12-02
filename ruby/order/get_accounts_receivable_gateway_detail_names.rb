require_relative '../constants'
require 'ultracart_api'

# get_accounts_receivable_gateway_detail_names looks at the merchant's orders in the Accounts Receivable stage
# and returns each payment gateway name found on their transactions, paired with the transaction detail names
# seen on that gateway.
#
# This is primarily an internal API call.  It drives the cascading gateway / detail name pickers on the
# Accounts Receivable filter screen.  The names it returns are the valid inputs for
# get_accounts_receivable_detail_value_histogram.  It is doubtful you would ever need to use it.
#
# Caveats:
#   - Read only.  No parameters.  Requires the order_read scope.
#   - The SDK does not define a response model for this call, so the method returns nil.  A successful call
#     (no ApiError) is all the SDK reports back.

order_api = UltracartClient::OrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

begin
  order_api.get_accounts_receivable_gateway_detail_names
  puts 'Accounts receivable gateway / detail names retrieved successfully.'
rescue UltracartClient::ApiError => e
  puts "API Error: #{e.message}"
end
