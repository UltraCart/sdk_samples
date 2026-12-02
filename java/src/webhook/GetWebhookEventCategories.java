package webhook;

import com.ultracart.admin.v2.WebhookApi;
import com.ultracart.admin.v2.models.WebhookEventCategoriesResponse;
import com.ultracart.admin.v2.models.WebhookEventCategory;
import com.ultracart.admin.v2.models.WebhookEventSubscription;
import com.ultracart.admin.v2.util.ApiException;
import common.Constants;

public class GetWebhookEventCategories {
    /*
     * getWebhookEventCategories returns the catalog of webhook event categories and the events in each
     * category, with their OIDs, names, descriptions, available expansions and flags.  The catalog is
     * returned even if the merchant has no webhooks saved, so it is useful for building a "new webhook"
     * screen or for finding the event names to use with insertWebhook.
     *
     * This call takes no parameters and is read-only.
     */
    public static void execute() {
        System.out.println("--- " + GetWebhookEventCategories.class.getSimpleName() + " ---");

        try {
            WebhookApi webhookApi = new WebhookApi(Constants.API_KEY, Constants.VERIFY_SSL_FLAG, Constants.DEBUG_MODE);

            WebhookEventCategoriesResponse apiResponse = webhookApi.getWebhookEventCategories();

            for (WebhookEventCategory eventCategory : apiResponse.getEventCategories()) {
                System.out.println("Category: " + eventCategory.getEventCategory());
                System.out.println("  available expansions: " + (eventCategory.getAvailableExpansions() == null ? "" : String.join(", ", eventCategory.getAvailableExpansions())));
                if (eventCategory.getEvents() != null) {
                    for (WebhookEventSubscription event : eventCategory.getEvents()) {
                        System.out.println("  " + event.getEventName() + ": " + event.getEventDescription());
                    }
                }
            }
        } catch (ApiException ex) {
            System.out.println("Error: " + ex.getMessage());
            System.out.println(ex.getResponseBody());
            ex.printStackTrace();
        }
    }
}
