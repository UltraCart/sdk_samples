package auto_order;

import com.ultracart.admin.v2.AutoOrderApi;
import com.ultracart.admin.v2.models.*;
import com.ultracart.admin.v2.util.ApiException;

import java.util.List;

public class GetAutoOrderEmails {
    /*
     * getAutoOrderEmails retrieves the email delivery records associated with an auto order.
     * Each record describes one email sent for the auto order: the recipient, subject, send date and
     * delivery details (delivered, opened, clicked, bounced or skipped, with the reason when available).
     *
     * This call is read-only.
     *
     * auto_order_oid: the unique identifier of the auto order.  Use getAutoOrdersByQuery or getAutoOrder to find it.
     */
    public static void execute() {
        AutoOrderApi autoOrderApi = new AutoOrderApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        int autoOrderOid = 8516476; // use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

        try {
            AutoOrderEmailsResponse apiResponse = autoOrderApi.getAutoOrderEmails(autoOrderOid);
            List<AutoOrderEmail> emails = apiResponse.getEmails();

            for (AutoOrderEmail email : emails) {
                System.out.println(email);
            }
        } catch (ApiException e) {
            System.err.println("Exception when calling AutoOrderApi#getAutoOrderEmails");
            e.printStackTrace();
        }
    }
}
