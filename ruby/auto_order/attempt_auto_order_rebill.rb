# attemptAutoOrderRebill attempts to rebill an auto order right now, using the payment information already
# on the original order.  This is typically used after a rebill failed (for example a declined card) and the
# customer has since resolved the problem.
#
# WARNING: this charges the customer.  It creates a rebill order when the charge succeeds.
#
# The attempt is refused if the auto order is scheduled to charge within the next five minutes, or if it was
# already billed within the last 24 hours.  Both rules guard against double charging.
# The call runs synchronously and may take some time while the payment gateway is contacted.
# A declined card is NOT an API error.  Check rebill_attempted, rebill_success, rebill_order_id and
# failure_reason on the response to learn what happened.
#
# If the card needs to be replaced first, see updateAutoOrderPayment (which can also attempt the rebill).

require_relative '../constants'
require 'ultracart_api'

auto_order_api = UltracartClient::AutoOrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

expand = "items" # see https://www.ultracart.com/api/#resource_auto_order.html for list
auto_order_oid = 8864708 # use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

api_response = auto_order_api.attempt_auto_order_rebill(auto_order_oid, {:'_expand' => expand})

puts "Rebill attempted: #{api_response.rebill_attempted}"
puts "Rebill success: #{api_response.rebill_success}"
if api_response.rebill_success
  puts "Rebill order id: #{api_response.rebill_order_id}"
else
  puts "Failure reason: #{api_response.failure_reason}"
end
puts api_response.auto_order.inspect
