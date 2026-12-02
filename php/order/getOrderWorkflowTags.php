<?php

ini_set('display_errors', 1);

/*
    order.workflow_tags holds the tags used by three order management workflows:

        accounts_receivable_tags   Order Management > Accounts Receivable
        hold_tags                  Order Management > Hold
        preorder_tags              Order Management > Pre-orders

    Each workflow stores at most one tag that you assign.  The tag must be configured on that workflow's tags screen.

    Accounts receivable and hold also return built-in tags that UltraCart calculates while the order is in that stage:
        Bad Transaction, High Fraud Score, Test Order, Capture Authorization
    Built-in tags are read only.  They are ignored if you send them on an update.

    workflow_tags is only returned when you ask for it with the "workflow_tags" expansion (or "all").
 */

use ultracart\v2\api\OrderApi;

require_once '../vendor/autoload.php';
require_once '../constants.php';


$order_api = OrderApi::usingApiKey(Constants::API_KEY, false, false);

$expansion = "workflow_tags";

$order_ids = [
    'DEMO-0009106000', // Accounts Receivable test order: built-in "Test Order" in accounts_receivable_tags
    'DEMO-0009105942', // Hold test order: built-in "Test Order" in hold_tags
    'DEMO-0009104474', // Pre-ordered: assigned tag in preorder_tags
    'DEMO-0009103747'  // Rejected: still has its assigned accounts receivable tag, but no built-in tags
];

echo '<html lang="en"><body><pre>';
foreach ($order_ids as $order_id) {
    $order = $order_api->getOrder($order_id, $expansion)->getOrder();

    echo $order_id . ' (' . $order->getCurrentStage() . ")\n";
    $workflow_tags = $order->getWorkflowTags();
    echo ($workflow_tags == null ? "  no workflow tags" : $workflow_tags) . "\n";
}
echo '</pre></body></html>';
