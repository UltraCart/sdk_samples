# Delete every gated access code configured for an item.
#
# This call changes data and cannot be undone: all of the item's codes are removed at once.
# If you only want to remove some codes, use delete_gated_code() or replace_gated_codes() instead.
#
# merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
# call ItemApi.get_item_by_merchant_item_id() and read item.merchant_item_oid from the result.

require_relative '../constants'
require 'ultracart_api'

begin
  item_api = UltracartClient::ItemApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

  merchant_item_oid = 794919 # Baseball1 on the DEMO account

  api_response = item_api.delete_all_gated_codes(merchant_item_oid)
  p api_response

rescue UltracartClient::ApiError => e
  puts 'An ApiError occurred. Please review the following error:'
  p e
  exit(1)
end
