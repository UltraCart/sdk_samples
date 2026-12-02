package bulk;

import com.ultracart.admin.v2.BulkApi;
import com.ultracart.admin.v2.models.BulkJob;
import com.ultracart.admin.v2.models.BulkJobsResponse;
import com.ultracart.admin.v2.util.ApiException;

public class BulkListJobs {
    /*
        bulkListJobs lists the bulk jobs submitted by the calling merchant for one object type.
        This is a read-only call.

        Parameters:
            object  - required.  The bulk object type: "order" or "customer".
            status  - optional.  Filter by job status: queued, in_progress, succeeded, partial_success,
                      failed or cancelled.  Pass null for all.
            cursor  - optional.  Opaque pagination cursor.  Pass the next_cursor from the previous page.
            limit   - optional.  Page size (default 100, max 1000).

        Each BulkJob carries its job_id, status, operation (insert or upsert) and the record counts
        (total_records, processed_records, success_count, fail_count, duplicate_count).  A merchant may
        only have one active job at a time; additional submissions queue and report a queue_position.

        A merchant with no bulk jobs gets back an empty bulk_jobs list.  That is a success, not an error.
     */
    public static void execute() {
        BulkApi bulkApi = new BulkApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String objectType = "customer";
        String status = null; // optional status filter, for example "succeeded"
        Integer limit = 100;

        try {
            String cursor = null;
            do {
                BulkJobsResponse response = bulkApi.bulkListJobs(objectType, status, cursor, limit);

                if (response.getBulkJobs() != null) {
                    for (BulkJob job : response.getBulkJobs()) {
                        System.out.println(job.getJobId() + " status=" + job.getStatus() + " operation=" + job.getOperation()
                                + " submitted_at=" + job.getSubmittedAt());
                        System.out.println("    total=" + job.getTotalRecords() + " processed=" + job.getProcessedRecords()
                                + " success=" + job.getSuccessCount() + " failed=" + job.getFailCount()
                                + " duplicate=" + job.getDuplicateCount());
                    }
                }

                cursor = response.getNextCursor();
            } while (cursor != null && !cursor.isEmpty());
        } catch (ApiException e) {
            System.err.println("Error listing bulk jobs: " + e.getMessage());
            System.err.println(e.getResponseBody());
        }
    }
}
