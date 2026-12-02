#!/usr/bin/env ruby

require 'ultracart_api'
require_relative '../constants'

# insert_affiliate creates a single affiliate within the merchant's active affiliate program. Only
# a handful of fields are required to get started; the rest default sensibly (status defaults to
# Active). The optional send_welcome_email opt (default false) also emails the affiliate the
# program's welcome letter.
#
# This sample inserts a new affiliate and prints the oid assigned by the server.
# This call creates data. Requires the affiliate_write permission.

puts '--- insert_affiliate ---'

affiliate_api = UltracartClient::AffiliateApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

affiliate = UltracartClient::Affiliate.new(
  first_name: 'Sample',
  last_name: 'Affiliate',
  company_name: 'Sample Affiliate LLC',
  email: 'sample.affiliate@example.com',
  city: 'Atlanta',
  state: 'GA',
  postal_code: '30303',
  country_code: 'US',
  status: 'Active'
)

begin
  api_response = affiliate_api.insert_affiliate(affiliate)
  created = api_response.affiliate
  puts "Inserted affiliate, oid = #{created.affiliate_oid}"
  puts "  #{created.first_name} #{created.last_name} <#{created.email}>"
rescue UltracartClient::ApiError => e
  puts "Error: #{e.message}"
end
