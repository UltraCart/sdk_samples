#!/usr/bin/env ruby

require 'ultracart_api'
require_relative '../constants'

# delete_affiliate disables an affiliate within the active affiliate program (a soft delete). The
# affiliate's click and ledger history is preserved; they simply stop appearing in the default
# active-only listings.
#
# To stay self-contained this sample first inserts a throwaway affiliate, then deletes it using the
# oid returned from the insert. In your own code you would already have the oid.
# This call changes data. Requires the affiliate_write permission.

puts '--- delete_affiliate ---'

affiliate_api = UltracartClient::AffiliateApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

begin
  # Insert an affiliate so we have something to delete.
  affiliate = UltracartClient::Affiliate.new(
    first_name: 'Delete',
    last_name: 'Sample',
    email: 'delete.sample@example.com',
    status: 'Active'
  )
  insert_response = affiliate_api.insert_affiliate(affiliate)
  affiliate_oid = insert_response.affiliate.affiliate_oid
  puts "Inserted temporary affiliate, oid = #{affiliate_oid}"

  # Now disable (soft delete) it.
  affiliate_api.delete_affiliate(affiliate_oid)
  puts "Deleted (disabled) affiliate oid = #{affiliate_oid}"
rescue UltracartClient::ApiError => e
  puts "Error: #{e.message}"
end
