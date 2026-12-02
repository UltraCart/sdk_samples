<?php

ini_set('display_errors', 1);

/*
 * getWebhookEventCategories returns the catalog of webhook event categories and the events in each
 * category, with their OIDs, names, descriptions, available expansions and flags.  The catalog is
 * returned even if the merchant has no webhooks saved, so it is useful for building a "new webhook"
 * screen or for finding the event names to use with insertWebhook.
 *
 * This call takes no parameters and is read-only.
 */

use ultracart\v2\api\WebhookApi;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$webhook_api = WebhookApi::usingApiKey(Constants::API_KEY, Constants::MAX_RETRY_SECONDS, Constants::VERIFY_SSL, Constants::DEBUG);

$api_response = $webhook_api->getWebhookEventCategories();

// $api_response is a WebhookEventCategoriesResponse object.
foreach ($api_response->getEventCategories() as $event_category) {
    echo 'Category: ' . $event_category->getEventCategory() . "\n";
    echo '  available expansions: ' . implode(', ', $event_category->getAvailableExpansions() ?? []) . "\n";
    foreach ($event_category->getEvents() ?? [] as $event) {
        echo '  ' . $event->getEventName() . ': ' . $event->getEventDescription() . "\n";
    }
}
