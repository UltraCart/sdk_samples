<?php

ini_set('display_errors', 1);

/*
 * getAutoOrderEmails retrieves the email delivery records associated with an auto order.
 * Each record describes one email sent for the auto order: the recipient, subject, send date and
 * delivery details (delivered, opened, clicked, bounced or skipped, with the reason when available).
 *
 * This call is read-only.
 *
 * auto_order_oid: the unique identifier of the auto order.  Use getAutoOrdersByQuery or getAutoOrder to find it.
 */

require_once '../vendor/autoload.php';
require_once '../samples.php';


$auto_order_api = Samples::getAutoOrderApi();

$auto_order_oid = 8516476; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

$api_response = $auto_order_api->getAutoOrderEmails($auto_order_oid);
$emails = $api_response->getEmails();

foreach ($emails as $email) {
    var_dump($email);
}
