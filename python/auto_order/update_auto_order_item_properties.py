# updateAutoOrderItemProperties updates the properties (name/value pairs) on a single item of an auto order.
# Item properties are custom data kept with the auto order item, for example a reference from an
# external system.  Returns the updated auto order, populated according to the expansion requested.
#
# This changes the auto order.  The SDK docs do not say whether properties left out of the request are kept,
# so review the item's current properties with getAutoOrder first and send the complete list you want.

from ultracart.apis import AutoOrderApi
from ultracart.models import AutoOrderPropertiesUpdateRequest, AutoOrderProperty
from samples import api_client

auto_order_api = AutoOrderApi(api_client())

expand = "items"  # see https://www.ultracart.com/api/#resource_auto_order.html for list
auto_order_oid = 8864708  # use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid
auto_order_item_oid = 136401110  # the auto_order_item_oid of the item within that auto order

properties_request = AutoOrderPropertiesUpdateRequest(
    properties=[
        AutoOrderProperty(name="engraving", value="Happy Birthday")
    ]
)

api_response = auto_order_api.update_auto_order_item_properties(auto_order_oid, auto_order_item_oid, properties_request, expand=expand)
updated_auto_order = api_response.auto_order
print(updated_auto_order)
