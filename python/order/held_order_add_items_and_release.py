from ultracart.apis import OrderApi
from ultracart.models import OrderAddItemsAndReleaseRequest, OrderItem
from samples import api_client

# held_order_add_items_and_release adds items to an order that is in the Hold stage and then releases the order
# from Hold so it continues on (normally to the Shipping Department).
#
# Parameters:
#   order_id                       (required) an order currently in the Hold stage
#   add_items_and_release_request  (required) items to add.  Each needs at least merchant_item_id and quantity.
#   expand                         (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
#
# Caveats:
#   - This changes the order.  The added items are FREE items, because payment has already been taken.
#   - The order must be in the Hold stage.  Once released it is no longer held, so this only works once per order.
#   - Requires the order_write scope.

order_api = OrderApi(api_client())

order_id = 'DEMO-0009105942'  # an order in the Hold stage
expand = 'item'

add_items_and_release_request = OrderAddItemsAndReleaseRequest(
    items=[OrderItem(merchant_item_id='PDF', quantity=1.0)])

api_response = order_api.held_order_add_items_and_release(order_id, add_items_and_release_request, expand=expand)

if api_response.get('error'):
    print(api_response.error.developer_message)
    print(api_response.error.user_message)
    exit()

order = api_response.order
print(f"{order.order_id} is now in stage: {order.current_stage}")
for item in order.items:
    print(f"  {item.item_index}: {item.merchant_item_id} x {item.quantity}")
