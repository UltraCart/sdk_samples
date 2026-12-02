using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Client;
using com.ultracart.admin.v2.Model;

namespace SdkSample.customer
{
    public class AdjustLoyaltyPoints
    {
        /*
            adjustLoyaltyPoints adds a record to a customer's loyalty points ledger.

            Loyalty points are not a field you can edit on the customer object.  They are the running sum of a
            ledger, so the loyalty properties on Customer are read only.  This method is how you change them.

            The ledger is append only.  Records are never updated or deleted.  To correct a mistake, post a
            second adjustment with the opposite sign.  Both entries remain in the ledger as an audit trail.

            This method is for merchants running a POINTS loyalty program.  If you run a CASHBACK program,
            call AdjustInternalCertificate() instead.  Calling this method on a cashback account returns an error.

            This call changes data.  This sample creates a temporary customer, adjusts their points, then deletes them.

            Possible Errors:
            Merchant has no loyalty program -> "This merchant is not setup for Loyalty so no adjustments can be made..."
            Merchant runs cashback, not points -> "This merchant is running a cashback loyalty program, not a points program..."
            Missing points -> "adjust_loyalty_points_request.loyalty_points is required and was missing"
            Zero points -> "adjust_loyalty_points_request.loyalty_points may not be zero"
         */
        public static void Execute()
        {
            try
            {
                CustomerApi customerApi = new CustomerApi(Constants.ApiKey);

                // create a customer
                int customerOid = CustomerFunctions.InsertSampleCustomer();

                // Credit points that are usable right away.
                AdjustLoyaltyPointsRequest creditRequest = new AdjustLoyaltyPointsRequest();
                creditRequest.LoyaltyPoints = 500;
                creditRequest.Description = "Customer called to complain about a late shipment.";
                creditRequest.VestingDays = 0; // 0 means immediately available.  null means use the merchant default.
                creditRequest.OrderId = null;  // or supply an order id to tie the adjustment to a particular order.

                AdjustLoyaltyPointsResponse apiResponse = customerApi.AdjustLoyaltyPoints(customerOid, creditRequest);

                Console.WriteLine("Adjustment: " + apiResponse.LoyaltyPoints);
                Console.WriteLine("Current Points: " + apiResponse.CurrentPoints);
                Console.WriteLine("Pending Points: " + apiResponse.PendingPoints);


                // Credit points that have to vest before the customer can spend them.  Points carrying a vesting
                // date count toward pending_points, not current_points, until that date passes.
                AdjustLoyaltyPointsRequest vestingRequest = new AdjustLoyaltyPointsRequest();
                vestingRequest.LoyaltyPoints = 250;
                vestingRequest.Description = "Promotional bonus, vests in 30 days.";
                vestingRequest.VestingDays = 30;

                apiResponse = customerApi.AdjustLoyaltyPoints(customerOid, vestingRequest);

                Console.WriteLine("Adjustment: " + apiResponse.LoyaltyPoints);
                Console.WriteLine("Current Points: " + apiResponse.CurrentPoints);
                Console.WriteLine("Pending Points: " + apiResponse.PendingPoints); // <-- the 250 lands here, not in current


                // Debit points by sending a negative number.  This does not delete the credits above.  It writes a
                // third ledger record for -100.  Note the balance is allowed to go negative if you debit more than
                // the customer has, so validate the amount yourself if that matters to you.
                AdjustLoyaltyPointsRequest debitRequest = new AdjustLoyaltyPointsRequest();
                debitRequest.LoyaltyPoints = -100;
                debitRequest.Description = "Correcting a duplicate credit issued earlier.";
                debitRequest.VestingDays = 0;

                apiResponse = customerApi.AdjustLoyaltyPoints(customerOid, debitRequest);

                Console.WriteLine("Adjustment: " + apiResponse.LoyaltyPoints);
                Console.WriteLine("Current Points: " + apiResponse.CurrentPoints);
                Console.WriteLine("Pending Points: " + apiResponse.PendingPoints);

                Console.WriteLine(apiResponse);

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
