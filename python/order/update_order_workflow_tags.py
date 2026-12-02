from ultracart import ApiException
from ultracart.apis import OrderApi
from ultracart.models import OrderTag, OrderWorkflowTags
from samples import api_client

# Assigns and removes an accounts receivable tag with order.workflow_tags.  See get_order_workflow_tags.py for the background.
#
# Update rules:
#   - Leave a list unset to leave that workflow's tag alone.
#   - Send an empty list to remove the tag.
#   - Send at most one tag that is not built-in.  It must be configured on that workflow's tags screen.
#   - Built-in tags (Bad Transaction, High Fraud Score, Test Order, Capture Authorization) are ignored.
#   - When workflow_tags is sent, it wins over the same values sent in order.properties.

order_api = OrderApi(api_client())

expansion = "workflow_tags"
order_id = 'DEMO-0009106326'  # an order in Accounts Receivable

order = order_api.get_order(order_id, expand=expansion).order
print("Before:", order.get('workflow_tags'))

# 1. Assign "Called Customer".  The built-in "Test Order" sent alongside it is ignored.
order.workflow_tags = OrderWorkflowTags(
    accounts_receivable_tags=[OrderTag(tag_value='Called Customer'), OrderTag(tag_value='Test Order')])
order = order_api.update_order(order_id, order, expand=expansion).order
print("After assigning:", order.get('workflow_tags'))

# 2. A tag that is not configured for the merchant is refused with a 400.
order.workflow_tags = OrderWorkflowTags(accounts_receivable_tags=[OrderTag(tag_value='Not A Configured Tag')])
try:
    order_api.update_order(order_id, order, expand=expansion)
    print("Unexpected: the unknown tag was accepted.")
except ApiException as e:
    print("Unknown tag refused:", e.status, e.body)

# 3. An empty list removes the tag.
order.workflow_tags = OrderWorkflowTags(accounts_receivable_tags=[])
order = order_api.update_order(order_id, order, expand=expansion).order
print("After removing:", order.get('workflow_tags'))
