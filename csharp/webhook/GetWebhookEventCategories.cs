using System;
using System.Collections.Generic;
using System.Reflection;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;

namespace SdkSample.webhook
{
    public class GetWebhookEventCategories
    {
        /*
         * GetWebhookEventCategories returns the catalog of webhook event categories and the events in each
         * category, with their OIDs, names, descriptions, available expansions and flags.  The catalog is
         * returned even if the merchant has no webhooks saved, so it is useful for building a "new webhook"
         * screen or for finding the event names to use with InsertWebhook.
         *
         * This call takes no parameters and is read-only.
         */
        public static void Execute()
        {
            Console.WriteLine("--- " + MethodBase.GetCurrentMethod()?.DeclaringType?.Name + " ---");

            try
            {
                WebhookApi webhookApi = new WebhookApi(Constants.ApiKey);

                WebhookEventCategoriesResponse apiResponse = webhookApi.GetWebhookEventCategories();

                foreach (WebhookEventCategory eventCategory in apiResponse.EventCategories)
                {
                    Console.WriteLine($"Category: {eventCategory.EventCategory}");
                    Console.WriteLine($"  available expansions: {string.Join(", ", eventCategory.AvailableExpansions ?? new List<string>())}");
                    foreach (WebhookEventSubscription webhookEvent in eventCategory.Events ?? new List<WebhookEventSubscription>())
                    {
                        Console.WriteLine($"  {webhookEvent.EventName}: {webhookEvent.EventDescription}");
                    }
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
                Console.WriteLine(ex.StackTrace);
            }
        }
    }
}
