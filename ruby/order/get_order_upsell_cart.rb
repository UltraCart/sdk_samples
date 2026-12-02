require_relative '../constants'
require 'ultracart_api'

# get_order_upsell_cart creates a new shopping cart using cloned information from an existing order, but with
# the items and coupons you specify.  Use it to build a post-purchase upsell offer for a customer.
#
# Parameters:
#   order_id             (required) the order to clone the cart information from
#   upsell_cart_request  (required) the cart contents:
#       items          the items (item_id and quantity) to put in the new cart
#       coupon_codes   coupons to apply to the new cart
#       checkout_url   (optional) a checkout URL to return the customer to
#   _expand              (optional) the expansion to apply to the returned object.  See https://www.ultracart.com/api/
#
# Caveats:
#   - Despite the "get" in the name, this is a PUT that creates a new cart every time it is called.
#   - Requires the order_read scope.

order_api = UltracartClient::OrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

order_id = 'DEMO-0009106442'

cart_item = UltracartClient::CartItem.new
cart_item.item_id = 'SHIRT'
cart_item.quantity = 1

upsell_cart_request = UltracartClient::OrderUpsellCartRequest.new
upsell_cart_request.items = [cart_item]
upsell_cart_request.coupon_codes = ['10POFF']

begin
  api_response = order_api.get_order_upsell_cart(order_id, upsell_cart_request)

  if api_response.error
    puts "Developer Message: #{api_response.error.developer_message}"
    puts "User Message: #{api_response.error.user_message}"
    exit
  end

  puts api_response.to_hash.inspect
rescue UltracartClient::ApiError => e
  puts "API Error: #{e.message}"
end
