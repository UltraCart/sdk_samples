<?php

ini_set('display_errors', 1);

/*
 * sendAffiliateWelcomeEmail sends a welcome email to the specified affiliate using the welcome letter
 * configured on the merchant's active affiliate program.  The only parameter is the affiliate oid.
 * Nothing is returned on success.
 *
 * Caveats:
 * - This sends a real email to the affiliate's email address every time it is called.
 * - Requires the affiliate_write permission.
 * - If you are creating a new affiliate, insertAffiliate accepts an optional $send_welcome_email flag
 *   that does the same thing as part of the insert.
 *
 * Replace the affiliate oid below with one of your own.  To find one, call getAffiliatesByQuery.
 */

require_once '../vendor/autoload.php';
require_once '../samples.php';

$affiliate_api = Samples::getAffiliateApi();

$affiliate_oid = 94822;

$affiliate_api->sendAffiliateWelcomeEmail($affiliate_oid);
echo "Welcome email sent to affiliate oid = " . $affiliate_oid . "\n";
