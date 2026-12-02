# Delete a single gated access code from an item by its oid.
#
# This call changes data: the code is removed and customers can no longer use it at checkout.
#
# merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
# call ItemApi.get_item_by_merchant_item_id() and read item.merchant_item_oid from the result.
#
# merchant_item_gated_code_oid identifies the code.  Call ItemApi.get_gated_codes() to list the codes
# for an item and read merchant_item_gated_code_oid from the one you want to remove.

require_relative '../constants'
require 'ultracart_api'

begin
  item_api = UltracartClient::ItemApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

  merchant_item_oid = 794919 # Baseball1 on the DEMO account
  merchant_item_gated_code_oid = 6 # from get_gated_codes()

  api_response = item_api.delete_gated_code(merchant_item_oid, merchant_item_gated_code_oid)
  p api_response

rescue UltracartClient::ApiError => e
  puts 'An ApiError occurred. Please review the following error:'
  p e
  exit(1)
end
