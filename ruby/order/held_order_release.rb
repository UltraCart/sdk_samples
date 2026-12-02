require_relative '../constants'
require 'ultracart_api'

# held_order_release releases an order from the Hold stage so it continues on (normally to the Shipping Department).
# To add free items to the order at the same time, see held_order_add_items_and_release.rb.
#
# Parameters:
#   order_id  (required) an order currently in the Hold stage
#   _expand   (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
#
# Caveats:
#   - This changes the order stage.  Once released the order is no longer held, so this only works once per order.
#   - Requires the order_write scope.

order_api = UltracartClient::OrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

order_id = 'DEMO-0009105942' # an order in the Hold stage

begin
  api_response = order_api.held_order_release(order_id, { _expand: 'summary' })

  if api_response.error
    puts "Developer Message: #{api_response.error.developer_message}"
    puts "User Message: #{api_response.error.user_message}"
    exit
  end

  order = api_response.order
  puts "#{order.order_id} is now in stage: #{order.current_stage}"
rescue UltracartClient::ApiError => e
  puts "API Error: #{e.message}"
end
