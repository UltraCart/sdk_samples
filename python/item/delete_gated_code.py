# Delete a single gated access code from an item by its oid.
#
# This call changes data: the code is removed and customers can no longer use it at checkout.
#
# merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
# call ItemApi.get_item_by_merchant_item_id() and read item.merchant_item_oid from the result.
#
# merchant_item_gated_code_oid identifies the code.  Call ItemApi.get_gated_codes() to list the codes
# for an item and read merchant_item_gated_code_oid from the one you want to remove.

from ultracart.apis import ItemApi
from ultracart.exceptions import ApiException
from samples import api_client

try:
    item_api = ItemApi(api_client())

    merchant_item_oid = 794919  # Baseball1 on the DEMO account
    merchant_item_gated_code_oid = 6  # from get_gated_codes()

    api_response = item_api.delete_gated_code(merchant_item_oid, merchant_item_gated_code_oid)
    print(api_response)

except ApiException as e:
    print('An ApiException occurred. Please review the following error:')
    print(e)
    exit(1)
