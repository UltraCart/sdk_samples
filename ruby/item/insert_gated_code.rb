# Add a single gated access code to an item.
#
# A gated item can only be purchased by a customer who enters a valid access code at checkout.
# The server assigns merchant_item_gated_code_oid and created_dts, so only the code itself is needed.
# This call changes data: the new code is saved on the item immediately.
#
# merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
# call ItemApi.get_item_by_merchant_item_id() and read item.merchant_item_oid from the result.
#
# Need random codes?  See generate_gated_codes.rb.

require_relative '../constants'
require 'ultracart_api'

begin
  item_api = UltracartClient::ItemApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

  merchant_item_oid = 794919 # Baseball1 on the DEMO account

  gated_code = UltracartClient::ItemGatedCode.new(code: 'SAMPLECODE123')

  api_response = item_api.insert_gated_code(merchant_item_oid, gated_code)
  p api_response.gated_code

rescue UltracartClient::ApiError => e
  puts 'An ApiError occurred. Please review the following error:'
  p e
  exit(1)
end
