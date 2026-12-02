#!/usr/bin/env ruby

require 'ultracart_api'
require_relative '../constants'
require_relative './customer_functions' # <-- see this file for details

# adjust_loyalty_points adds a record to a customer's loyalty points ledger.
#
# Loyalty points are not a field you can edit on the customer object.  They are the running sum of a
# ledger, so the loyalty properties on Customer are read only.  This method is how you change them.
#
# The ledger is append only.  Records are never updated or deleted.  To correct a mistake, post a
# second adjustment with the opposite sign.  Both entries remain in the ledger as an audit trail.
#
# This method is for merchants running a POINTS loyalty program.  If you run a CASHBACK program,
# call adjust_internal_certificate() instead.  Calling this method on a cashback account returns an error.
#
# Possible Errors:
# Merchant has no loyalty program -> "This merchant is not setup for Loyalty so no adjustments can be made..."
# Merchant runs cashback, not points -> "This merchant is running a cashback loyalty program, not a points program..."
# Missing points -> "adjust_loyalty_points_request.loyalty_points is required and was missing"
# Zero points -> "adjust_loyalty_points_request.loyalty_points may not be zero"
#
# This sample changes data: it creates a customer, writes three ledger records, then deletes the customer.

begin
  customer_api = UltracartClient::CustomerApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

  # create a customer
  customer_oid = insert_sample_customer

  # Credit points that are usable right away.
  credit_request = UltracartClient::AdjustLoyaltyPointsRequest.new(
    loyalty_points: 500,
    description: 'Customer called to complain about a late shipment.',
    vesting_days: 0, # 0 means immediately available.  nil means use the merchant default.
    order_id: nil    # or supply an order id to tie the adjustment to a particular order.
  )

  api_response = customer_api.adjust_loyalty_points(customer_oid, credit_request)

  puts "Adjustment: #{api_response.loyalty_points}"
  puts "Current Points: #{api_response.current_points}"
  puts "Pending Points: #{api_response.pending_points}"

  # Credit points that have to vest before the customer can spend them.  Points carrying a vesting
  # date count toward pending_points, not current_points, until that date passes.
  vesting_request = UltracartClient::AdjustLoyaltyPointsRequest.new(
    loyalty_points: 250,
    description: 'Promotional bonus, vests in 30 days.',
    vesting_days: 30
  )

  api_response = customer_api.adjust_loyalty_points(customer_oid, vesting_request)

  puts "Adjustment: #{api_response.loyalty_points}"
  puts "Current Points: #{api_response.current_points}"
  puts "Pending Points: #{api_response.pending_points}" # <-- the 250 lands here, not in current

  # Debit points by sending a negative number.  This does not delete the credits above.  It writes a
  # third ledger record for -100.  Note the balance is allowed to go negative if you debit more than
  # the customer has, so validate the amount yourself if that matters to you.
  debit_request = UltracartClient::AdjustLoyaltyPointsRequest.new(
    loyalty_points: -100,
    description: 'Correcting a duplicate credit issued earlier.',
    vesting_days: 0
  )

  api_response = customer_api.adjust_loyalty_points(customer_oid, debit_request)

  puts "Adjustment: #{api_response.loyalty_points}"
  puts "Current Points: #{api_response.current_points}"
  puts "Pending Points: #{api_response.pending_points}"

  p api_response

  # clean up this sample.
  delete_sample_customer(customer_oid)

rescue UltracartClient::ApiError => e
  puts 'An ApiError occurred.  Please review the following error:'
  p e # <-- change_me: handle gracefully
  exit 1
end
