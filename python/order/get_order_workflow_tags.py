from ultracart.apis import OrderApi
from samples import api_client

# order.workflow_tags holds the tags used by three order management workflows:
#
#     accounts_receivable_tags   Order Management > Accounts Receivable
#     hold_tags                  Order Management > Hold
#     preorder_tags              Order Management > Pre-orders
#
# Each workflow stores at most one tag that you assign.  The tag must be configured on that workflow's tags screen.
#
# Accounts receivable and hold also return built-in tags that UltraCart calculates while the order is in that stage:
#     Bad Transaction, High Fraud Score, Test Order, Capture Authorization
# Built-in tags are read only.  They are ignored if you send them on an update.
#
# workflow_tags is only returned when you ask for it with the "workflow_tags" expansion (or "all").

order_api = OrderApi(api_client())

expansion = "workflow_tags"

order_ids = [
    'DEMO-0009106000',  # Accounts Receivable test order: built-in "Test Order" in accounts_receivable_tags
    'DEMO-0009105942',  # Hold test order: built-in "Test Order" in hold_tags
    'DEMO-0009104474',  # Pre-ordered: assigned tag in preorder_tags
    'DEMO-0009103747',  # Rejected: still has its assigned accounts receivable tag, but no built-in tags
]

for order_id in order_ids:
    order = order_api.get_order(order_id, expand=expansion).order

    print(f"{order_id} ({order.current_stage})")
    print(order.get('workflow_tags', '  no workflow tags'))
