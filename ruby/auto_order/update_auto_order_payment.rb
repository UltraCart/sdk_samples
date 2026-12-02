# updateAutoOrderPayment updates the credit card on the original order behind an auto order, along with any
# rebills sitting in accounts receivable, and reactivates the auto order.
#
# Card data is accepted as hosted field tokens only.  Raw card numbers and card verification numbers are rejected.
# Create the tokens with UltraCart Hosted Fields in the customer's browser.  Tokens are valid for two hours.
#
#   card_number_token: hosted field token for the credit card number
#   card_verification_number_token: hosted field token for the CVV.  Required when the order has a vaulted
#                                   card that must be re-vaulted.
#   card_expiration_month: 1-12
#   card_expiration_year: four digit year
#   card_type: optional.  When the hosted field token carries the card type, the token wins.
#   attempt_rebill: true to also attempt the rebill immediately.  Defaults to false.
#
# WARNING: this changes payment data, and with attempt_rebill=true it also charges the customer.
# The rebill attempt runs synchronously and may take some time while the gateway is contacted.
# A declined card is NOT an API error.  Check rebill_attempted, rebill_success, rebill_order_id and
# failure_reason on the response.

require_relative '../constants'
require 'ultracart_api'

auto_order_api = UltracartClient::AutoOrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

expand = "items" # see https://www.ultracart.com/api/#resource_auto_order.html for list
auto_order_oid = 8864708 # use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

payment_request = UltracartClient::AutoOrderPaymentUpdateRequest.new
payment_request.card_number_token = 'replace_with_hosted_fields_card_number_token'
payment_request.card_verification_number_token = 'replace_with_hosted_fields_cvv_token'
payment_request.card_expiration_month = 12
payment_request.card_expiration_year = 2030
payment_request.card_type = 'VISA'
payment_request.attempt_rebill = false

api_response = auto_order_api.update_auto_order_payment(auto_order_oid, payment_request, {:'_expand' => expand})

puts "Rebill attempted: #{api_response.rebill_attempted}"
if api_response.rebill_attempted
  puts "Rebill success: #{api_response.rebill_success}"
  puts "Rebill order id: #{api_response.rebill_order_id}"
  puts "Failure reason: #{api_response.failure_reason}"
end
puts api_response.auto_order.inspect
