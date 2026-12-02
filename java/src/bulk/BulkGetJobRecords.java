package bulk;

import com.ultracart.admin.v2.BulkApi;
import com.ultracart.admin.v2.models.BulkRecord;
import com.ultracart.admin.v2.models.BulkRecordsResponse;
import com.ultracart.admin.v2.util.ApiException;

public class BulkGetJobRecords {
    /*
        bulkGetJobRecords pages through the per-record results of a bulk job.  This is a read-only call.

        Parameters:
            object  - required.  The bulk object type the job was submitted under: "order" or "customer".
            jobId   - required.  The job id returned by bulkSubmitJob or bulkListJobs.
            status  - optional.  Filter by per-record result status: success, failed or duplicate.
            cursor  - optional.  Opaque pagination cursor.  Pass the next_cursor from the previous page.
            limit   - optional.  Page size (default 100, max 1000).

        Each BulkRecord reports the NDJSON line_number, your merchant_record_id, the record status,
        the UltraCart id it landed as (uc_id), and for upsert jobs the action taken (inserted or updated).
        Failed records carry an error_code and error_message.

        The most common use is listing only the failed records so they can be fixed and resubmitted.
        A job with no matching records returns an empty records list.  That is a success, not an error.
     */
    public static void execute() {
        BulkApi bulkApi = new BulkApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String objectType = "customer";
        String jobId = "uc-bulk-134c10e4f8a8406d819ea39de246298c"; // replace with your own job id (see BulkListJobs.java)
        String status = null; // optional: "failed" to only show failed records
        Integer limit = 100;

        try {
            String cursor = null;
            do {
                BulkRecordsResponse response = bulkApi.bulkGetJobRecords(objectType, jobId, status, cursor, limit);

                if (response.getRecords() != null) {
                    for (BulkRecord record : response.getRecords()) {
                        System.out.println("line " + record.getLineNumber() + " [" + record.getMerchantRecordId() + "]"
                                + " status=" + record.getStatus() + " action=" + record.getAction()
                                + " uc_id=" + record.getUcId());
                        if (record.getErrorCode() != null) {
                            System.out.println("    " + record.getErrorCode() + ": " + record.getErrorMessage());
                        }
                    }
                }

                cursor = response.getNextCursor();
            } while (cursor != null && !cursor.isEmpty());

            System.out.println("Done listing records for job " + jobId);
        } catch (ApiException e) {
            System.err.println("Error getting bulk job records: " + e.getMessage());
            System.err.println(e.getResponseBody());
        }
    }
}
