# Replace the full list of gated access codes for an item.
#
# A gated item can only be purchased by a customer who enters a valid access code at checkout.
# This call changes data:
#   - existing codes that are not in the request are DELETED
#   - new codes are inserted
#   - unchanged codes keep their merchant_item_gated_code_oid and created_dts
#
# To add codes without losing the current ones, call get_gated_codes() first and include those codes
# in the request.  To create random codes, see generate_gated_codes.rb.
#
# merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
# call ItemApi.get_item_by_merchant_item_id() and read item.merchant_item_oid from the result.

require_relative '../constants'
require 'ultracart_api'

begin
  item_api = UltracartClient::ItemApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

  merchant_item_oid = 794919 # Baseball1 on the DEMO account

  gated_codes_request = UltracartClient::ItemGatedCodesRequest.new(
    gated_codes: [
      UltracartClient::ItemGatedCode.new(code: 'SAMPLECODE123'),
      UltracartClient::ItemGatedCode.new(code: 'SAMPLECODE456')
    ]
  )

  api_response = item_api.replace_gated_codes(merchant_item_oid, gated_codes_request)

  api_response.gated_codes.each do |gated_code|
    p gated_code
  end

rescue UltracartClient::ApiError => e
  puts 'An ApiError occurred. Please review the following error:'
  p e
  exit(1)
end
