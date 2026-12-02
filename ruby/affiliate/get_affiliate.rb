#!/usr/bin/env ruby

require 'ultracart_api'
require_relative '../constants'

# get_affiliate retrieves a single affiliate by its oid. Use the optional _expand opt to
# control which child objects are returned.
#
# To stay self-contained this sample first queries for an affiliate, then re-reads it by oid. In
# your own code you would already have the oid.
# Requires the affiliate_read permission.

puts '--- get_affiliate ---'

affiliate_api = UltracartClient::AffiliateApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

begin
  query_response = affiliate_api.get_affiliates_by_query(
    UltracartClient::AffiliateQuery.new(status: 'Active'),
    { _limit: 1, _offset: 0, _sort: 'affiliate_oid' }
  )

  affiliates = query_response.affiliates || []
  if affiliates.empty?
    puts 'No affiliates found to retrieve. Run insert_affiliate.rb first.'
  else
    affiliate_oid = affiliates[0].affiliate_oid
    api_response = affiliate_api.get_affiliate(affiliate_oid)
    affiliate = api_response.affiliate

    puts "Affiliate oid #{affiliate.affiliate_oid}"
    puts "  Name:   #{affiliate.first_name} #{affiliate.last_name}"
    puts "  Email:  #{affiliate.email}"
    puts "  Status: #{affiliate.status}"
  end
rescue UltracartClient::ApiError => e
  puts "Error: #{e.message}"
end
