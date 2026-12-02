import { customerApi } from '../api';
import { AdjustLoyaltyPointsRequest, CustomerLoyalty, CustomerLoyaltyResponse } from 'ultracart_rest_api_v2_typescript';
import { CustomerFunctions } from './CustomerFunctions';

/*
    getCustomerLoyalty returns the loyalty information for a single customer, which includes:
    current_points - vested points the customer can spend right now
    pending_points - points that carry a vesting date still in the future
    ledger_entries - the full points ledger, the append only history behind those two numbers
    redemptions - rewards the customer has already redeemed
    loyalty_tier_oid / loyalty_tier_name / loyalty_tier_expiration_dts - the customer's tier, if any
    internal_gift_certificate - cashback balance, for merchants running a cashback program

    This is a convenience method.  It returns the same object you get by expanding 'loyalty' on the
    customer, but without retrieving the entire customer record.  Use it to refresh loyalty numbers
    after calling adjustLoyaltyPoints().

    getCustomerLoyalty itself is read only, but to stay self-contained this sample creates a temporary
    customer, gives them points, reads the loyalty record, then deletes the customer.
 */
export class GetCustomerLoyalty {
    public static async execute(): Promise<void> {
        try {
            // create a customer
            const customerOid: number = await CustomerFunctions.insertSampleCustomer();

            // give them some points so the ledger below is not empty.
            const adjustRequest: AdjustLoyaltyPointsRequest = {
                loyalty_points: 750,
                description: "Welcome bonus",
                vesting_days: 0
            };
            await customerApi.adjustLoyaltyPoints({
                customerProfileOid: customerOid,
                adjustLoyaltyPointsRequest: adjustRequest
            });


            const apiResponse: CustomerLoyaltyResponse = await customerApi.getCustomerLoyalty({
                customerProfileOid: customerOid
            });
            const loyalty: CustomerLoyalty | undefined = apiResponse.customer_loyalty;

            console.log("Current Points: " + loyalty?.current_points);
            console.log("Pending Points: " + loyalty?.pending_points);

            // The ledger is the source of truth.  current_points and pending_points are just sums of it.
            (loyalty?.ledger_entries || []).forEach((entry) => {
                console.log(`${entry.ledger_dts} | ${entry.loyalty_points} points | ${entry.created_by} | ${entry.description}`);
            });

            console.log(loyalty); // <-- There's a lot of information inside this object.

            // clean up this sample.
            await CustomerFunctions.deleteSampleCustomer(customerOid);
        } catch (e) {
            console.log("An Exception occurred. Please review the following error:");
            console.log(e); // <-- change_me: handle gracefully
            process.exit(1);
        }
    }
}

// Optional: If you want to call the method
// GetCustomerLoyalty.execute().then(() => {}).catch(error => console.error(error));
