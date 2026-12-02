import { webhookApi } from '../api.js';

/*
 * getWebhookEventCategories returns the catalog of webhook event categories and the events in each
 * category, with their OIDs, names, descriptions, available expansions and flags.  The catalog is
 * returned even if the merchant has no webhooks saved, so it is useful for building a "new webhook"
 * screen or for finding the event names to use with insertWebhook.
 *
 * This call takes no parameters and is read-only.
 */
export class GetWebhookEventCategories {
    static async execute() {
        try {
            const apiResponse = await new Promise((resolve, reject) => {
                webhookApi.getWebhookEventCategories(function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            // apiResponse is a WebhookEventCategoriesResponse object.
            for (const eventCategory of apiResponse.event_categories || []) {
                console.log(`Category: ${eventCategory.event_category}`);
                console.log(`  available expansions: ${(eventCategory.available_expansions || []).join(', ')}`);
                for (const event of eventCategory.events || []) {
                    console.log(`  ${event.event_name}: ${event.event_description}`);
                }
            }
        } catch (ex) {
            console.log(`Error: ${ex.message}`);
            console.log(ex.stack);
        }
    }
}

// Optional: If you want to call the method
// GetWebhookEventCategories.execute().then(() => {}).catch(error => console.error(error));
