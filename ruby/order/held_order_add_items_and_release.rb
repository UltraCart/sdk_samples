require_relative '../constants'
require 'ultracart_api'

# held_order_add_items_and_release adds items to an order that is in the Hold stage and then releases the order
# from Hold so it continues on (normally to the Shipping Department).
#
# Parameters:
#   order_id                       (required) an order currently in the Hold stage
#   add_items_and_release_request  (required) items to add.  Each needs at least merchant_item_id and quantity.
#   _expand                        (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
#
# Caveats:
#   - This changes the order.  The added items are FREE items, because payment has already been taken.
#   - The order must be in the Hold stage.  Once released it is no longer held, so this only works once per order.
#   - Requires the order_write scope.

order_api = UltracartClient::OrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

order_id = 'DEMO-0009105942' # an order in the Hold stage

item = UltracartClient::OrderItem.new
item.merchant_item_id = 'PDF'
item.quantity = 1

add_items_and_release_request = UltracartClient::OrderAddItemsAndReleaseRequest.new
add_items_and_release_request.items = [item]

begin
  api_response = order_api.held_order_add_items_and_release(order_id, add_items_and_release_request, { _expand: 'item' })

  if api_response.error
    puts "Developer Message: #{api_response.error.developer_message}"
    puts "User Message: #{api_response.error.user_message}"
    exit
  end

  order = api_response.order
  puts "#{order.order_id} is now in stage: #{order.current_stage}"
  order.items.each do |order_item|
    puts "  #{order_item.item_index}: #{order_item.merchant_item_id} x #{order_item.quantity}"
  end
rescue UltracartClient::ApiError => e
  puts "API Error: #{e.message}"
end
