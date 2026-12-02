import { orderApi } from '../api.js';

/**
 * OrderApi.assignToAffiliate() will assign an affiliate and (optionally) affiliate sub_id to an order.
 * You may do this manually in the backend here:
 * At https://secure.ultracart.com/merchant/orderprocessing/util/reviewOrdersLoad.do
 * click on a single order, then from the left menu, choose Tools -> Assign to Affiliate
 *
 * This will only work if you have affiliates turned on for your merchant account.  Affiliates are not
 * active by default because they require setup and configuration.
 *
 * This call changes the order.  The affiliate may be identified by affiliate_id (the affiliate oid)
 * or by affiliate_email.
 */
export class AssignToAffiliate {
    static async execute() {
        const orderId = "DEMO-0009105981";
        const opts = { _expand: "affiliate" };

        const req = {
            affiliate_id: 94822,
            affiliate_sub_id: "bobby"
        };

        try {
            const apiResponse = await new Promise((resolve, reject) => {
                orderApi.assignToAffiliate(orderId, req, opts, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data, response);
                    }
                });
            });
            console.log(apiResponse);

            // Check for errors
            if (apiResponse.error) {
                console.error(apiResponse.error.developer_message);
                console.error(apiResponse.error.user_message);
                console.log("Assignment could not be made. See error log.");
                return;
            }

            // Check success
            if (apiResponse.success) {
                console.log("Order was assigned successfully.");
            }
        } catch (error) {
            console.error("API Exception:", error);
            console.log("Order could not be assigned due to an API error.");
        }
    }
}

// Optional: If you want to call the method
// AssignToAffiliate.execute().then(() => {}).catch(error => console.error(error));
