# Replace the full list of gated access codes for an item.
#
# A gated item can only be purchased by a customer who enters a valid access code at checkout.
# This call changes data:
#   - existing codes that are not in the request are DELETED
#   - new codes are inserted
#   - unchanged codes keep their merchant_item_gated_code_oid and created_dts
#
# To add codes without losing the current ones, call get_gated_codes() first and include those codes
# in the request.  To create random codes, see generate_gated_codes.py.
#
# merchant_item_oid is UltraCart's internal identifier for the item.  If you only know your item id,
# call ItemApi.get_item_by_merchant_item_id() and read item.merchant_item_oid from the result.

from ultracart.apis import ItemApi
from ultracart.models import ItemGatedCode, ItemGatedCodesRequest
from ultracart.exceptions import ApiException
from samples import api_client

try:
    item_api = ItemApi(api_client())

    merchant_item_oid = 794919  # Baseball1 on the DEMO account

    gated_codes_request = ItemGatedCodesRequest(gated_codes=[
        ItemGatedCode(code='SAMPLECODE123'),
        ItemGatedCode(code='SAMPLECODE456')
    ])

    api_response = item_api.replace_gated_codes(merchant_item_oid, gated_codes_request)

    for gated_code in api_response.gated_codes:
        print(gated_code)

except ApiException as e:
    print('An ApiException occurred. Please review the following error:')
    print(e)
    exit(1)
