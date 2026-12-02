from ultracart.apis import CustomerApi
from samples import api_client

# getQuickBooksOnlineCustomers is a typeahead search of your QuickBooks Online customers by display name.
# UltraCart uses it in the customer profile editor to link a customer profile 1:1 with a QuickBooks Online customer.
#
# q - text matched against the QuickBooks Online customer display name.  Optional.
#
# Returns up to 100 matches.  Each match has customer_id (the QuickBooks Online internal id), display_name and email.
# If your account is not connected to QuickBooks Online, the list is empty.  That is a successful response, not an error.
# This method is read only.

customer_api = CustomerApi(api_client())

api_response = customer_api.get_quick_books_online_customers(q='smith')
qbo_customers = api_response.quickbooks_online_customers or []

if len(qbo_customers) == 0:
    print('No QuickBooks Online customers matched.  Is QuickBooks Online connected to this account?')

for qbo_customer in qbo_customers:
    print(f"{qbo_customer.get('customer_id')}  {qbo_customer.get('display_name')}  {qbo_customer.get('email', '')}")
