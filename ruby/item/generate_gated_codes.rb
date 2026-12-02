# Generate a batch of random gated access codes for an item.
#
# A gated item can only be purchased by a customer who enters a valid access code at checkout.
# The codes use a profanity-safe character set (no vowels, no 0 or 1).
#
# IMPORTANT: the generated codes are NOT saved.  To commit them, pass them to replace_gated_codes()
# (PUT, replaces the full list) or insert_gated_code() (POST, one code at a time).
#
# ItemGenerateGatedCodesRequest fields:
#   count                     number of codes to generate (1-1000)
#   length                    length of each code (8-32)
#   additional_existing_codes optional list of codes to also dedupe against (for example, an unsaved draft)
#
# merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
# call ItemApi.get_item_by_merchant_item_id() and read item.merchant_item_oid from the result.

require_relative '../constants'
require 'ultracart_api'

begin
  item_api = UltracartClient::ItemApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

  merchant_item_oid = 794919 # Baseball1 on the DEMO account

  generate_request = UltracartClient::ItemGenerateGatedCodesRequest.new(count: 10, length: 12)

  api_response = item_api.generate_gated_codes(merchant_item_oid, generate_request)

  api_response.gated_codes.each do |gated_code|
    puts gated_code.code
  end

rescue UltracartClient::ApiError => e
  puts 'An ApiError occurred. Please review the following error:'
  p e
  exit(1)
end
