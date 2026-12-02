#!/usr/bin/env ruby

require 'ultracart_api'
require_relative '../constants'

# update_affiliate replaces an existing affiliate. This is a full replacement (PUT): any field you
# omit is reset to its default, with the single exception of password, which is left unchanged when
# not supplied. The safe pattern is therefore get -> modify -> update.
#
# To stay self-contained this sample first inserts an affiliate, then updates its company name.
# This call changes data. Requires the affiliate_write permission.

puts '--- update_affiliate ---'

affiliate_api = UltracartClient::AffiliateApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

begin
  # Insert one so we have something to update.
  new_affiliate = UltracartClient::Affiliate.new(
    first_name: 'Update',
    last_name: 'Sample',
    email: 'update.sample@example.com',
    status: 'Active'
  )
  insert_response = affiliate_api.insert_affiliate(new_affiliate)
  affiliate_oid = insert_response.affiliate.affiliate_oid
  puts "Inserted affiliate oid = #{affiliate_oid}"

  # Re-read it, change a field, and write the whole object back.
  existing = affiliate_api.get_affiliate(affiliate_oid).affiliate
  existing.company_name = 'Updated Company Name LLC'

  updated = affiliate_api.update_affiliate(affiliate_oid, existing).affiliate
  puts "Updated affiliate oid = #{updated.affiliate_oid}"
  puts "  Company is now: #{updated.company_name}"
rescue UltracartClient::ApiError => e
  puts "Error: #{e.message}"
end
