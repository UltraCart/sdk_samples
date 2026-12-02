require 'ultracart_api'
require_relative '../constants'

# get_webhook_event_categories returns the catalog of webhook event categories and the events in each
# category, with their OIDs, names, descriptions, available expansions and flags.  The catalog is
# returned even if the merchant has no webhooks saved, so it is useful for building a "new webhook"
# screen or for finding the event names to use with insert_webhook.
#
# This call takes no parameters and is read-only.

webhook_api = UltracartClient::WebhookApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

api_response = webhook_api.get_webhook_event_categories

# api_response is a WebhookEventCategoriesResponse object.
api_response.event_categories.each do |event_category|
  puts "Category: #{event_category.event_category}"
  puts "  available expansions: #{(event_category.available_expansions || []).join(', ')}"
  (event_category.events || []).each do |event|
    puts "  #{event.event_name}: #{event.event_description}"
  end
end
