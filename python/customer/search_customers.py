from ultracart.apis import CustomerApi
from samples import api_client

# searchCustomers matches a single search value against most customer fields (email, name, company, phone, etc.).
#
# search_string     - the value to search for.  The server rejects the call with "search_string is required" if omitted.
# signup_dts_start  - optional, only return customers that signed up on or after this date
# signup_dts_end    - optional, only return customers that signed up on or before this date
# limit / offset    - pagination.  limit defaults to 100 and may not exceed 200.  offset is zero based.
# since, sort       - optional, see the UltraCart REST API documentation
# expand            - optional, object expansion such as "billing,shipping"
#
# Results come from a cache, so do not update a customer using these objects.  Re-query the customer with
# getCustomer or getCustomerByEmail before making changes.
#
# For complex queries on specific fields, use getCustomersByQuery instead.
# This method is read only.

customer_api = CustomerApi(api_client())

search_string = 'smith'
limit = 50
offset = 0
more = True

while more:
    api_response = customer_api.search_customers(search_string=search_string, limit=limit, offset=offset,
                                                 expand='billing')
    for customer in api_response.customers or []:
        print(f"{customer.customer_profile_oid}  {customer.get('email')}")

    result_set = api_response.metadata.result_set
    more = result_set.get('more', False)  # 'more' is omitted when this is the last page
    offset = result_set.get('next_offset', 0)
