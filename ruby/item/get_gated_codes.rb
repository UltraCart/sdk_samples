# Retrieve all unredeemed gated access codes configured for an item.
#
# A gated item can only be purchased by a customer who enters a valid access code at checkout.
# This call is read-only.
#
# merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
# call ItemApi.get_item_by_merchant_item_id() and read item.merchant_item_oid from the result.
#
# Each ItemGatedCode contains: code, created_dts, merchant_item_gated_code_oid, merchant_item_oid

require_relative '../constants'
require 'ultracart_api'

begin
  item_api = UltracartClient::ItemApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

  merchant_item_oid = 794919 # Baseball1 on the DEMO account

  api_response = item_api.get_gated_codes(merchant_item_oid)
  gated_codes = api_response.gated_codes

  gated_codes.each do |gated_code|
    p gated_code
  end

rescue UltracartClient::ApiError => e
  puts 'An ApiError occurred. Please review the following error:'
  p e
  exit(1)
end
