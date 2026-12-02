"""
get_webhook_event_categories returns the catalog of webhook event categories and the events in each
category, with their OIDs, names, descriptions, available expansions and flags.  The catalog is
returned even if the merchant has no webhooks saved, so it is useful for building a "new webhook"
screen or for finding the event names to use with insert_webhook.

This call takes no parameters and is read-only.
"""

from ultracart.apis import WebhookApi
from samples import api_client

webhook_api = WebhookApi(api_client())

api_response = webhook_api.get_webhook_event_categories()

# api_response is a WebhookEventCategoriesResponse object.
# Optional fields are absent when empty, so use .get() to read them.
for event_category in api_response.event_categories:
    print(f"Category: {event_category.event_category}")
    print(f"  available expansions: {', '.join(event_category.get('available_expansions', []))}")
    for event in event_category.get('events', []):
        print(f"  {event.event_name}: {event.get('event_description')}")
