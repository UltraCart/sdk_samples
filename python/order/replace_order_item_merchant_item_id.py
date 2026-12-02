from ultracart.apis import OrderApi
from ultracart.models import ReplaceOrderItemIdRequest
from samples import api_client

# replace_order_item_merchant_item_id swaps the item id on one order item for another merchant_item_id, leaving
# every other attribute and property of that item unchanged.
# It is a custom method created for a merchant who needed to correct item ids after shipping errors.
# It is doubtful you will ever need this method.
#
# Parameters:
#   order_id                       (required) the order to change
#   replace_order_item_id_request  (required):
#       order_id                       the same order id
#       item_index                     which order item to change.  Must match order.items[].item_index
#       merchant_item_id               the item id currently on that order item
#       replacement_merchant_item_id   the item id to put in its place
#   expand                         (optional) the expansion to apply to the returned order.  See https://www.ultracart.com/api/
#
# Caveats:
#   - This changes the order.
#   - Requires the order_write scope.

order_api = OrderApi(api_client())

order_id = 'DEMO-0009106442'
expand = 'item'

replace_request = ReplaceOrderItemIdRequest(
    order_id=order_id,
    item_index=1,
    merchant_item_id='BONE',
    replacement_merchant_item_id='SHIRT')

api_response = order_api.replace_order_item_merchant_item_id(order_id, replace_request, expand=expand)

if api_response.get('error'):
    print(api_response.error.developer_message)
    print(api_response.error.user_message)
    exit()

for item in api_response.order.items:
    print(f"{item.item_index}: {item.merchant_item_id}")
