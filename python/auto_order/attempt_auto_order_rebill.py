# attemptAutoOrderRebill attempts to rebill an auto order right now, using the payment information already
# on the original order.  This is typically used after a rebill failed (for example a declined card) and the
# customer has since resolved the problem.
#
# WARNING: this charges the customer.  It creates a rebill order when the charge succeeds.
#
# The attempt is refused if the auto order is scheduled to charge within the next five minutes, or if it was
# already billed within the last 24 hours.  Both rules guard against double charging.
# The call runs synchronously and may take some time while the payment gateway is contacted.
# A declined card is NOT an API error.  Check rebill_attempted, rebill_success, rebill_order_id and
# failure_reason on the response to learn what happened.
#
# If the card needs to be replaced first, see updateAutoOrderPayment (which can also attempt the rebill).

from ultracart.apis import AutoOrderApi
from samples import api_client

auto_order_api = AutoOrderApi(api_client())

expand = "items"  # see https://www.ultracart.com/api/#resource_auto_order.html for list
auto_order_oid = 8864708  # use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

api_response = auto_order_api.attempt_auto_order_rebill(auto_order_oid, expand=expand)

print("Rebill attempted: " + str(api_response.rebill_attempted))
print("Rebill success: " + str(api_response.rebill_success))
if api_response.rebill_success:
    print("Rebill order id: " + str(api_response.rebill_order_id))
else:
    print("Failure reason: " + str(api_response.failure_reason))
print(api_response.auto_order)
