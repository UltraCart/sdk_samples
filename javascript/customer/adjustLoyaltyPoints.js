import { customerApi } from '../api.js';
import { CustomerFunctions } from './customerFunctions.js';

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

function adjustPoints(customerOid, adjustRequest) {
    return new Promise((resolve, reject) => {
        customerApi.adjustLoyaltyPoints(customerOid, adjustRequest, function (error, data, response) {
            if (error) {
                reject(error);
            } else {
                resolve(data, response);
            }
        });
    });
}

export class AdjustLoyaltyPoints {
    static async execute() {
        try {
            // create a customer
            const customerOid = await CustomerFunctions.insertSampleCustomer();

            // Credit points that are usable right away.
            const creditRequest = {
                loyalty_points: 500,
                description: "Customer called to complain about a late shipment.",
                vesting_days: 0, // 0 means immediately available.  null means use the merchant default.
                order_id: null   // or supply an order id to tie the adjustment to a particular order.
            };

            let apiResponse = await adjustPoints(customerOid, creditRequest);

            console.log("Adjustment: " + apiResponse.loyalty_points);
            console.log("Current Points: " + apiResponse.current_points);
            console.log("Pending Points: " + apiResponse.pending_points);


            // Credit points that have to vest before the customer can spend them.  Points carrying a vesting
            // date count toward pending_points, not current_points, until that date passes.
            const vestingRequest = {
                loyalty_points: 250,
                description: "Promotional bonus, vests in 30 days.",
                vesting_days: 30
            };

            apiResponse = await adjustPoints(customerOid, vestingRequest);

            console.log("Adjustment: " + apiResponse.loyalty_points);
            console.log("Current Points: " + apiResponse.current_points);
            console.log("Pending Points: " + apiResponse.pending_points); // <-- the 250 lands here, not in current


            // Debit points by sending a negative number.  This does not delete the credits above.  It writes a
            // third ledger record for -100.  Note the balance is allowed to go negative if you debit more than
            // the customer has, so validate the amount yourself if that matters to you.
            const debitRequest = {
                loyalty_points: -100,
                description: "Correcting a duplicate credit issued earlier.",
                vesting_days: 0
            };

            apiResponse = await adjustPoints(customerOid, debitRequest);

            console.log("Adjustment: " + apiResponse.loyalty_points);
            console.log("Current Points: " + apiResponse.current_points);
            console.log("Pending Points: " + apiResponse.pending_points);

            console.log(apiResponse);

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
// AdjustLoyaltyPoints.execute().then(() => {}).catch(error => console.error(error));
