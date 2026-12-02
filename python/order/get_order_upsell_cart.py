from ultracart.apis import OrderApi
from ultracart.models import CartItem, OrderUpsellCartRequest
from samples import api_client

# get_order_upsell_cart creates a new shopping cart using cloned information from an existing order, but with
# the items and coupons you specify.  Use it to build a post-purchase upsell offer for a customer.
#
# Parameters:
#   order_id             (required) the order to clone the cart information from
#   upsell_cart_request  (required) the cart contents:
#       items          the items (item_id and quantity) to put in the new cart
#       coupon_codes   coupons to apply to the new cart
#       checkout_url   (optional) a checkout URL to return the customer to
#   expand               (optional) the expansion to apply to the returned object.  See https://www.ultracart.com/api/
#
# Caveats:
#   - Despite the "get" in the name, this is a PUT that creates a new cart every time it is called.
#   - Requires the order_read scope.

order_api = OrderApi(api_client())

order_id = 'DEMO-0009106442'

upsell_cart_request = OrderUpsellCartRequest(
    items=[CartItem(item_id='SHIRT', quantity=1.0)],
    coupon_codes=['10POFF'])

api_response = order_api.get_order_upsell_cart(order_id, upsell_cart_request)

if api_response.get('error'):
    print(api_response.error.developer_message)
    print(api_response.error.user_message)
    exit()

print(api_response)
