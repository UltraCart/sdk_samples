#!/usr/bin/env ruby

require 'ultracart_api'
require_relative '../constants'

# send_affiliate_welcome_email sends a welcome email to the specified affiliate using the welcome letter
# configured on the merchant's active affiliate program. The only parameter is the affiliate oid.
# Nothing is returned on success.
#
# Caveats:
# - This sends a real email to the affiliate's email address every time it is called.
# - Requires the affiliate_write permission.
# - If you are creating a new affiliate, insert_affiliate accepts an optional send_welcome_email opt
#   that does the same thing as part of the insert.
#
# Replace the affiliate oid below with one of your own. To find one, call get_affiliates_by_query.

puts '--- send_affiliate_welcome_email ---'

affiliate_api = UltracartClient::AffiliateApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

affiliate_oid = 94822

begin
  affiliate_api.send_affiliate_welcome_email(affiliate_oid)
  puts "Welcome email sent to affiliate oid = #{affiliate_oid}"
rescue UltracartClient::ApiError => e
  puts "Error: #{e.message}"
end
