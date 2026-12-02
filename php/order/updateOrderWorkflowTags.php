<?php

ini_set('display_errors', 1);

/*
    Assigns and removes an accounts receivable tag with order.workflow_tags.  See getOrderWorkflowTags.php for the background.

    Update rules:
      - Leave an array null to leave that workflow's tag alone.
      - Send an empty array to remove the tag.
      - Send at most one tag that is not built-in.  It must be configured on that workflow's tags screen.
      - Built-in tags (Bad Transaction, High Fraud Score, Test Order, Capture Authorization) are ignored.
      - When workflow_tags is sent, it wins over the same values sent in order.properties.
 */

use ultracart\v2\api\OrderApi;
use ultracart\v2\ApiException;
use ultracart\v2\models\OrderTag;
use ultracart\v2\models\OrderWorkflowTags;

require_once '../vendor/autoload.php';
require_once '../constants.php';


$order_api = OrderApi::usingApiKey(Constants::API_KEY, false, false);

$expansion = "workflow_tags";
$order_id = 'DEMO-0009106326'; // an order in Accounts Receivable

echo '<html lang="en"><body><pre>';

$order = $order_api->getOrder($order_id, $expansion)->getOrder();
echo "Before: " . $order->getWorkflowTags() . "\n";

// 1. Assign "Called Customer".  The built-in "Test Order" sent alongside it is ignored.
$workflow_tags = new OrderWorkflowTags();
$workflow_tags->setAccountsReceivableTags([
    (new OrderTag())->setTagValue('Called Customer'),
    (new OrderTag())->setTagValue('Test Order')
]);
$order->setWorkflowTags($workflow_tags);

$order = $order_api->updateOrder($order_id, $order, $expansion)->getOrder();
echo "After assigning: " . $order->getWorkflowTags() . "\n";

// 2. A tag that is not configured for the merchant is refused with a 400.
$workflow_tags = new OrderWorkflowTags();
$workflow_tags->setAccountsReceivableTags([(new OrderTag())->setTagValue('Not A Configured Tag')]);
$order->setWorkflowTags($workflow_tags);
try {
    $order_api->updateOrder($order_id, $order, $expansion);
    echo "Unexpected: the unknown tag was accepted.\n";
} catch (ApiException $e) {
    echo "Unknown tag refused: HTTP " . $e->getCode() . " " . $e->getResponseBody() . "\n";
}

// 3. An empty array removes the tag.
$workflow_tags = new OrderWorkflowTags();
$workflow_tags->setAccountsReceivableTags([]);
$order->setWorkflowTags($workflow_tags);

$order = $order_api->updateOrder($order_id, $order, $expansion)->getOrder();
echo "After removing: " . $order->getWorkflowTags() . "\n";

echo '</pre></body></html>';
