from ultracart.apis import OrderApi
from samples import api_client

# held_order_release releases an order from the Hold stage so it continues on (normally to the Shipping Department).
# To add free items to the order at the same time, see held_order_add_items_and_release.py.
#
# Parameters:
#   order_id  (required) an order currently in the Hold stage
#   expand    (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
#
# Caveats:
#   - This changes the order stage.  Once released the order is no longer held, so this only works once per order.
#   - Requires the order_write scope.

order_api = OrderApi(api_client())

order_id = 'DEMO-0009105942'  # an order in the Hold stage
expand = 'summary'

api_response = order_api.held_order_release(order_id, expand=expand)

if api_response.get('error'):
    print(api_response.error.developer_message)
    print(api_response.error.user_message)
    exit()

order = api_response.order
print(f"{order.order_id} is now in stage: {order.current_stage}")
