require_relative '../constants'
require 'ultracart_api'

# replace_order_item_merchant_item_id swaps the item id on one order item for another merchant_item_id, leaving
# every other attribute and property of that item unchanged.
# It is a custom method created for a merchant who needed to correct item ids after shipping errors.
# It is doubtful you will ever need this method.
#
# Parameters:
#   order_id                       (required) the order to change
#   replace_order_item_id_request  (required):
#       order_id                       the same order id
#       item_index                     which order item to change.  Must match order.items[].item_index
#       merchant_item_id               the item id currently on that order item
#       replacement_merchant_item_id   the item id to put in its place
#   _expand                        (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
#
# Caveats:
#   - This changes the order.
#   - Requires the order_write scope.

order_api = UltracartClient::OrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

order_id = 'DEMO-0009106442'

replace_request = UltracartClient::ReplaceOrderItemIdRequest.new
replace_request.order_id = order_id
replace_request.item_index = 1
replace_request.merchant_item_id = 'BONE'
replace_request.replacement_merchant_item_id = 'SHIRT'

begin
  api_response = order_api.replace_order_item_merchant_item_id(order_id, replace_request, { _expand: 'item' })

  if api_response.error
    puts "Developer Message: #{api_response.error.developer_message}"
    puts "User Message: #{api_response.error.user_message}"
    exit
  end

  api_response.order.items.each do |item|
    puts "#{item.item_index}: #{item.merchant_item_id}"
  end
rescue UltracartClient::ApiError => e
  puts "API Error: #{e.message}"
end
