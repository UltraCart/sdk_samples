package bulk;

import com.ultracart.admin.v2.BulkApi;
import com.ultracart.admin.v2.util.ApiException;

public class BulkCancelJob {
    /*
        bulkCancelJob requests cancellation of a bulk job.
        WARNING: this changes data.  The job stops processing and cannot be resumed.

        Parameters:
            object  - required.  The bulk object type the job was submitted under: "order" or "customer".
            jobId   - required.  The job id returned by bulkSubmitJob or bulkListJobs.

        Behavior:
            - A queued job is cancelled immediately (HTTP 200).
            - An in_progress job is finalized as cancelled between records (HTTP 202).  Records that were
              already processed are NOT rolled back; they stand.
            - Only queued or in_progress jobs can be cancelled.  A job that already reached a terminal
              status (succeeded, partial_success, failed, cancelled) cannot be cancelled.

        There is no response body.  Call bulkGetJob afterwards to confirm the job reached "cancelled".
     */
    public static void execute() {
        BulkApi bulkApi = new BulkApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String objectType = "customer";
        // Replace with the id of a queued or in_progress job.  Find one with BulkListJobs.java using status "queued".
        String jobId = "uc-bulk-134c10e4f8a8406d819ea39de246298c";

        try {
            bulkApi.bulkCancelJob(objectType, jobId);
            System.out.println("Cancellation requested for job " + jobId);
        } catch (ApiException e) {
            System.err.println("Error cancelling bulk job: " + e.getMessage());
            System.err.println(e.getResponseBody());
        }
    }
}
