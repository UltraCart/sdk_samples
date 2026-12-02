#!/usr/bin/env ruby

require 'ultracart_api'
require_relative '../constants'

# get_affiliates_by_query returns the affiliates that match the supplied criteria. Every field on the
# AffiliateQuery is optional, but you must supply at least one; an empty query returns a 400 bad
# request. Pagination and sort are passed in the opts hash as _limit, _offset, and _sort
# (maximum _limit is 200, default 100).
#
# This sample searches for active affiliates and prints the first page of results.
# Requires the affiliate_read permission.

puts '--- get_affiliates_by_query ---'

affiliate_api = UltracartClient::AffiliateApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

affiliate_query = UltracartClient::AffiliateQuery.new(status: 'Active')

begin
  api_response = affiliate_api.get_affiliates_by_query(affiliate_query, { _limit: 100, _offset: 0, _sort: 'affiliate_oid' })

  affiliates = api_response.affiliates || []
  puts "Found #{affiliates.length} active affiliate(s)"
  affiliates.each do |affiliate|
    puts "  oid #{affiliate.affiliate_oid} - #{affiliate.first_name} #{affiliate.last_name} <#{affiliate.email}>"
  end
rescue UltracartClient::ApiError => e
  puts "Error: #{e.message}"
end
