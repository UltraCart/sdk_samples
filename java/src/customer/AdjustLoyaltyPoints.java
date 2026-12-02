package customer;

import com.ultracart.admin.v2.CustomerApi;
import com.ultracart.admin.v2.models.AdjustLoyaltyPointsRequest;
import com.ultracart.admin.v2.models.AdjustLoyaltyPointsResponse;
import com.ultracart.admin.v2.util.ApiException;

public class AdjustLoyaltyPoints {
    /*
        adjustLoyaltyPoints adds a record to a customer's loyalty points ledger.

        Loyalty points are not a field you can edit on the customer object.  They are the running sum of a
        ledger, so the loyalty properties on Customer are read only.  This method is how you change them.

        The ledger is append only.  Records are never updated or deleted.  To correct a mistake, post a
        second adjustment with the opposite sign.  Both entries remain in the ledger as an audit trail.

        This method is for merchants running a POINTS loyalty program.  If you run a CASHBACK program,
        call adjustInternalCertificate() instead.  Calling this method on a cashback account returns an error.

        This call changes data.  This sample creates a temporary customer, adjusts their points, then deletes them.

        Possible Errors:
        Merchant has no loyalty program -> "This merchant is not setup for Loyalty so no adjustments can be made..."
        Merchant runs cashback, not points -> "This merchant is running a cashback loyalty program, not a points program..."
        Missing points -> "adjust_loyalty_points_request.loyalty_points is required and was missing"
        Zero points -> "adjust_loyalty_points_request.loyalty_points may not be zero"
     */
    public static void execute() {
        try {
            CustomerApi customerApi = new CustomerApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            // create a customer
            int customerOid = CustomerFunctions.insertSampleCustomer();

            // Credit points that are usable right away.
            AdjustLoyaltyPointsRequest creditRequest = new AdjustLoyaltyPointsRequest();
            creditRequest.setLoyaltyPoints(500);
            creditRequest.setDescription("Customer called to complain about a late shipment.");
            creditRequest.setVestingDays(0); // 0 means immediately available.  null means use the merchant default.
            creditRequest.setOrderId(null);  // or supply an order id to tie the adjustment to a particular order.

            AdjustLoyaltyPointsResponse apiResponse = customerApi.adjustLoyaltyPoints(customerOid, creditRequest);

            System.out.println("Adjustment: " + apiResponse.getLoyaltyPoints());
            System.out.println("Current Points: " + apiResponse.getCurrentPoints());
            System.out.println("Pending Points: " + apiResponse.getPendingPoints());


            // Credit points that have to vest before the customer can spend them.  Points carrying a vesting
            // date count toward pending_points, not current_points, until that date passes.
            AdjustLoyaltyPointsRequest vestingRequest = new AdjustLoyaltyPointsRequest();
            vestingRequest.setLoyaltyPoints(250);
            vestingRequest.setDescription("Promotional bonus, vests in 30 days.");
            vestingRequest.setVestingDays(30);

            apiResponse = customerApi.adjustLoyaltyPoints(customerOid, vestingRequest);

            System.out.println("Adjustment: " + apiResponse.getLoyaltyPoints());
            System.out.println("Current Points: " + apiResponse.getCurrentPoints());
            System.out.println("Pending Points: " + apiResponse.getPendingPoints()); // <-- the 250 lands here, not in current


            // Debit points by sending a negative number.  This does not delete the credits above.  It writes a
            // third ledger record for -100.  Note the balance is allowed to go negative if you debit more than
            // the customer has, so validate the amount yourself if that matters to you.
            AdjustLoyaltyPointsRequest debitRequest = new AdjustLoyaltyPointsRequest();
            debitRequest.setLoyaltyPoints(-100);
            debitRequest.setDescription("Correcting a duplicate credit issued earlier.");
            debitRequest.setVestingDays(0);

            apiResponse = customerApi.adjustLoyaltyPoints(customerOid, debitRequest);

            System.out.println("Adjustment: " + apiResponse.getLoyaltyPoints());
            System.out.println("Current Points: " + apiResponse.getCurrentPoints());
            System.out.println("Pending Points: " + apiResponse.getPendingPoints());

            System.out.println(apiResponse);

            // clean up this sample.
            CustomerFunctions.deleteSampleCustomer(customerOid);

        } catch (ApiException e) {
            System.out.println("An ApiException occurred.  Please review the following error:");
            e.printStackTrace(); // <-- change_me: handle gracefully
            System.exit(1);
        }
    }
}
