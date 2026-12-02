# Retrieve all unredeemed gated access codes configured for an item.
#
# A gated item can only be purchased by a customer who enters a valid access code at checkout.
# This call is read-only.
#
# merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
# call ItemApi.get_item_by_merchant_item_id() and read item.merchant_item_oid from the result.
#
# Each ItemGatedCode contains: code, created_dts, merchant_item_gated_code_oid, merchant_item_oid

from ultracart.apis import ItemApi
from ultracart.exceptions import ApiException
from samples import api_client

try:
    item_api = ItemApi(api_client())

    merchant_item_oid = 794919  # Baseball1 on the DEMO account

    api_response = item_api.get_gated_codes(merchant_item_oid)
    gated_codes = api_response.gated_codes

    for gated_code in gated_codes:
        print(gated_code)

except ApiException as e:
    print('An ApiException occurred. Please review the following error:')
    print(e)
    exit(1)
