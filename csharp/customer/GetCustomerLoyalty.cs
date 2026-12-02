using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Client;
using com.ultracart.admin.v2.Model;

namespace SdkSample.customer
{
    public class GetCustomerLoyalty
    {
        /*
            getCustomerLoyalty returns the loyalty information for a single customer, which includes:
            currentPoints - vested points the customer can spend right now
            pendingPoints - points that carry a vesting date still in the future
            ledgerEntries - the full points ledger, the append only history behind those two numbers
            redemptions - rewards the customer has already redeemed
            loyaltyTierOid / loyaltyTierName / loyaltyTierExpirationDts - the customer's tier, if any
            internalGiftCertificate - cashback balance, for merchants running a cashback program

            This is a convenience method.  It returns the same object you get by expanding 'loyalty' on the
            customer, but without retrieving the entire customer record.  Use it to refresh loyalty numbers
            after calling AdjustLoyaltyPoints().

            getCustomerLoyalty itself is read only, but to stay self-contained this sample creates a temporary
            customer, gives them points, reads the loyalty record, then deletes the customer.
         */
        public static void Execute()
        {
            try
            {
                CustomerApi customerApi = new CustomerApi(Constants.ApiKey);

                // create a customer
                int customerOid = CustomerFunctions.InsertSampleCustomer();

                // give them some points so the ledger below is not empty.
                AdjustLoyaltyPointsRequest adjustRequest = new AdjustLoyaltyPointsRequest();
                adjustRequest.LoyaltyPoints = 750;
                adjustRequest.Description = "Welcome bonus";
                adjustRequest.VestingDays = 0;
                customerApi.AdjustLoyaltyPoints(customerOid, adjustRequest);


                CustomerLoyaltyResponse apiResponse = customerApi.GetCustomerLoyalty(customerOid);
                CustomerLoyalty loyalty = apiResponse.CustomerLoyalty;

                Console.WriteLine("Current Points: " + loyalty.CurrentPoints);
                Console.WriteLine("Pending Points: " + loyalty.PendingPoints);

                // The ledger is the source of truth.  currentPoints and pendingPoints are just sums of it.
                foreach (CustomerLoyaltyLedger entry in loyalty.LedgerEntries)
                {
                    Console.WriteLine(entry.LedgerDts + " | "
                        + entry.LoyaltyPoints + " points | "
                        + entry.CreatedBy + " | "
                        + entry.Description);
                }

                Console.WriteLine(loyalty); // <-- There's a lot of information inside this object.

                // clean up this sample.
                CustomerFunctions.DeleteSampleCustomer(customerOid);
            }
            catch (ApiException e)
            {
                Console.WriteLine("An ApiException occurred.  Please review the following error:");
                Console.WriteLine(e); // <-- change_me: handle gracefully
                Environment.Exit(1);
            }
        }
    }
}
