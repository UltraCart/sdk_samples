require 'ultracart_api'
require_relative '../constants'

# searchCustomers matches a single search value against most customer fields (email, name, company, phone, etc.).
#
# search_string     - the value to search for.  The server rejects the call with "search_string is required" if omitted.
# signup_dts_start  - optional, only return customers that signed up on or after this date
# signup_dts_end    - optional, only return customers that signed up on or before this date
# _limit / _offset  - pagination.  _limit defaults to 100 and may not exceed 200.  _offset is zero based.
# _since, _sort     - optional, see the UltraCart REST API documentation
# _expand           - optional, object expansion such as "billing,shipping"
#
# Results come from a cache, so do not update a customer using these objects.  Re-query the customer with
# getCustomer or getCustomerByEmail before making changes.
#
# For complex queries on specific fields, use getCustomersByQuery instead.
# This method is read only.

customer_api = UltracartClient::CustomerApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

search_string = 'smith'
limit = 50
offset = 0
more = true

while more
  api_response = customer_api.search_customers({
                                                 search_string: search_string,
                                                 _limit: limit,
                                                 _offset: offset,
                                                 _expand: 'billing'
                                               })
  (api_response.customers || []).each do |customer|
    puts "#{customer.customer_profile_oid}  #{customer.email}"
  end

  result_set = api_response.metadata.result_set
  more = result_set.more == true
  offset = result_set.next_offset
end
