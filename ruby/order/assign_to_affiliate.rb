#!/usr/bin/env ruby

require 'ultracart_api'
require_relative '../constants'

# OrderApi.assign_to_affiliate() will assign an affiliate and (optionally) affiliate sub_id to an order.
# You may do this manually in the backend here:
# At https://secure.ultracart.com/merchant/orderprocessing/util/reviewOrdersLoad.do
# click on a single order, then from the left menu, choose Tools -> Assign to Affiliate
#
# This will only work if you have affiliates turned on for your merchant account.  Affiliates are not
# active by default because they require setup and configuration.
#
# This call changes the order.  The affiliate may be identified by affiliate_id (the affiliate oid)
# or by affiliate_email.

order_api = UltracartClient::OrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

order_id = 'DEMO-0009105981'
expand = 'affiliate'

req = UltracartClient::OrderAssignToAffiliateRequest.new(
  affiliate_id: 94822,
  affiliate_sub_id: 'bobby'
)

begin
  api_response = order_api.assign_to_affiliate(order_id, req, { _expand: expand })
  p api_response

  # Check for errors
  if api_response.error
    warn api_response.error.developer_message
    warn api_response.error.user_message
    puts 'Assignment could not be made. See error log.'
    exit
  end

  # Check success
  puts 'Order was assigned successfully.' if api_response.success
rescue UltracartClient::ApiError => e
  warn "API Exception: #{e.message}"
  puts 'Order could not be assigned due to an API error.'
end
