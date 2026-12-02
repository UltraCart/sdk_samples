<?php

ini_set('display_errors', 1);

/*
    updateCustomerEmailSuppression clears email suppression for a customer so they can receive email again.
    It is clear only.  It cannot set a suppression flag.

    customer_profile_oid - the customer to change.  Look it up with getCustomerByEmail or getCustomersByQuery.
    suppression_changes  - a CustomerEmailSuppressionRequest:
        clear_global_unsubscribe - clear the global unsubscribe flag (no-op if already clear)
        clear_spam_complaint     - clear the spam complaint flag (no-op if already clear).  Requires a reason.
        clear_bounce             - clear bounce suppression for the address
        consent_source           - how the customer gave consent: phone, email, chat, in_person, written, other
        reason                   - justification, kept on the audit record.  Required when clearing a spam complaint.

    Caveats:
      This CHANGES DATA on the customer profile.  Only clear a suppression when the customer has asked you to.
      Clearing does not subscribe the customer to any list.  Their existing list memberships become deliverable again.
      If the flags were cleared but removing the suppression at the email service provider failed, the call still
      succeeds and returns a warning.  Check esp_suppression_removed and esp_warning.
 */

use ultracart\v2\models\CustomerEmailSuppressionRequest;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$customer_api = Samples::getCustomerApi();

// Replace with a real customer_profile_oid.  Find one with getCustomerByEmail.
$customer_profile_oid = 123456789;

$suppression_changes = new CustomerEmailSuppressionRequest();
$suppression_changes->setClearGlobalUnsubscribe(true);
$suppression_changes->setClearSpamComplaint(true);
$suppression_changes->setClearBounce(false);
$suppression_changes->setConsentSource(CustomerEmailSuppressionRequest::CONSENT_SOURCE_EMAIL);
$suppression_changes->setReason('Customer emailed support and asked to receive our emails again.');

$api_response = $customer_api->updateCustomerEmailSuppression($customer_profile_oid, $suppression_changes);
$result = $api_response->getEmailSuppression();

echo '<html lang="en"><body><pre>';
echo 'Email: ' . $result->getEmail() . "\n";
echo 'Global unsubscribe cleared: ' . var_export($result->getGlobalUnsubscribeCleared(), true) . "\n";
echo 'Spam complaint cleared: ' . var_export($result->getSpamComplaintCleared(), true) . "\n";
echo 'Bounce cleared: ' . var_export($result->getBounceCleared(), true) . "\n";
echo 'ESP suppression removed: ' . var_export($result->getEspSuppressionRemoved(), true) . "\n";
if ($result->getEspWarning() != null) {
    echo 'ESP warning: ' . $result->getEspWarning() . "\n";
}
echo '</pre></body></html>';
