from ultracart.apis import OrderApi
from samples import api_client

# get_accounts_receivable_gateway_detail_names looks at the merchant's orders in the Accounts Receivable stage
# and returns each payment gateway name found on their transactions, paired with the transaction detail names
# seen on that gateway.
#
# This is primarily an internal API call.  It drives the cascading gateway / detail name pickers on the
# Accounts Receivable filter screen.  The names it returns are the valid inputs for
# get_accounts_receivable_detail_value_histogram.  It is doubtful you would ever need to use it.
#
# Caveats:
#   - Read only.  No parameters.  Requires the order_read scope.
#   - The SDK does not define a response model for this call, so the method returns None.  A successful call
#     (no ApiException) is all the SDK reports back.

order_api = OrderApi(api_client())

order_api.get_accounts_receivable_gateway_detail_names()
print("Accounts receivable gateway / detail names retrieved successfully.")
