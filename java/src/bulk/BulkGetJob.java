package bulk;

import com.ultracart.admin.v2.BulkApi;
import com.ultracart.admin.v2.models.BulkJob;
import com.ultracart.admin.v2.util.ApiException;

public class BulkGetJob {
    /*
        bulkGetJob retrieves a single bulk job's status and record counts.  This is a read-only call
        and is what you poll after bulkSubmitJob until the job reaches a terminal status.

        Parameters:
            object  - required.  The bulk object type the job was submitted under: "order" or "customer".
            jobId   - required.  The job id returned by bulkSubmitJob or bulkListJobs.

        Job status values: queued, in_progress, succeeded, partial_success, failed, cancelled.
        The last four are terminal.  queue_position is only populated for queued jobs.
        results_summary_url is a short-lived presigned link to the per-record results file once the
        job has finished.  Use bulkGetJobRecords to page through results through the API instead.

        Bulk endpoints have their own rate-limit bucket, so polling does not consume your normal REST
        budget, but please still poll politely (every few seconds).
     */
    public static void execute() {
        BulkApi bulkApi = new BulkApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String objectType = "customer";
        String jobId = "uc-bulk-134c10e4f8a8406d819ea39de246298c"; // replace with your own job id (see BulkListJobs.java)

        try {
            BulkJob job = bulkApi.bulkGetJob(objectType, jobId).getBulkJob();

            System.out.println("Job " + job.getJobId() + " (" + job.getObject() + " " + job.getOperation() + ")");
            System.out.println("  status=" + job.getStatus());
            System.out.println("  submitted_at=" + job.getSubmittedAt() + " started_at=" + job.getStartedAt()
                    + " completed_at=" + job.getCompletedAt());
            System.out.println("  total=" + job.getTotalRecords() + " processed=" + job.getProcessedRecords()
                    + " success=" + job.getSuccessCount() + " failed=" + job.getFailCount()
                    + " duplicate=" + job.getDuplicateCount());
            if (job.getStatus() == BulkJob.StatusEnum.QUEUED) {
                System.out.println("  queue_position=" + job.getQueuePosition());
            }
            if (job.getErrorCode() != null) {
                System.out.println("  error_code=" + job.getErrorCode());
            }
        } catch (ApiException e) {
            System.err.println("Error getting bulk job: " + e.getMessage());
            System.err.println(e.getResponseBody());
        }
    }
}
