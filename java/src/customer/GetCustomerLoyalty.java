package customer;

import com.ultracart.admin.v2.CustomerApi;
import com.ultracart.admin.v2.models.AdjustLoyaltyPointsRequest;
import com.ultracart.admin.v2.models.CustomerLoyalty;
import com.ultracart.admin.v2.models.CustomerLoyaltyLedger;
import com.ultracart.admin.v2.models.CustomerLoyaltyResponse;
import com.ultracart.admin.v2.util.ApiException;

public class GetCustomerLoyalty {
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
        after calling adjustLoyaltyPoints().

        getCustomerLoyalty itself is read only, but to stay self-contained this sample creates a temporary
        customer, gives them points, reads the loyalty record, then deletes the customer.
     */
    public static void execute() {
        try {
            CustomerApi customerApi = new CustomerApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

            // create a customer
            int customerOid = CustomerFunctions.insertSampleCustomer();

            // give them some points so the ledger below is not empty.
            AdjustLoyaltyPointsRequest adjustRequest = new AdjustLoyaltyPointsRequest();
            adjustRequest.setLoyaltyPoints(750);
            adjustRequest.setDescription("Welcome bonus");
            adjustRequest.setVestingDays(0);
            customerApi.adjustLoyaltyPoints(customerOid, adjustRequest);


            CustomerLoyaltyResponse apiResponse = customerApi.getCustomerLoyalty(customerOid);
            CustomerLoyalty loyalty = apiResponse.getCustomerLoyalty();

            System.out.println("Current Points: " + loyalty.getCurrentPoints());
            System.out.println("Pending Points: " + loyalty.getPendingPoints());

            // The ledger is the source of truth.  currentPoints and pendingPoints are just sums of it.
            if (loyalty.getLedgerEntries() != null) {
                for (CustomerLoyaltyLedger entry : loyalty.getLedgerEntries()) {
                    System.out.println(entry.getLedgerDts() + " | "
                            + entry.getLoyaltyPoints() + " points | "
                            + entry.getCreatedBy() + " | "
                            + entry.getDescription());
                }
            }

            System.out.println(loyalty); // <-- There's a lot of information inside this object.

            // clean up this sample.
            CustomerFunctions.deleteSampleCustomer(customerOid);

        } catch (ApiException e) {
            System.out.println("An ApiException occurred.  Please review the following error:");
            e.printStackTrace(); // <-- change_me: handle gracefully
            System.exit(1);
        }
    }
}
