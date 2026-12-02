package bulk;

import com.ultracart.admin.v2.BulkApi;
import com.ultracart.admin.v2.models.BulkJob;
import com.ultracart.admin.v2.models.BulkJobRequest;
import com.ultracart.admin.v2.util.ApiException;

public class BulkSubmitJob {
    /*
        bulkSubmitJob submits a bulk job that processes an NDJSON file you already uploaded.
        WARNING: this changes data.  Every line in the uploaded file is inserted (or upserted) as a real record.

        Parameters:
            object   - required.  The bulk object type: "order" or "customer".
            bulkJob  - required.  A BulkJobRequest with:
                s3_key          - required.  The s3_key returned by bulkGenerateUploadUrl, after you have PUT
                                  your NDJSON to the matching upload_url.
                operation       - INSERT (create only, the default) or UPSERT (create or replace).
                                  upsert is currently supported for "customer" only; upsert on "order" is a 400.
                webhook_url     - optional.  UltraCart POSTs to this URL once when the job completes.
                webhook_secret  - optional.  Echoed in the completion POST's Authorization header.

        Only one job per merchant is active at a time.  Additional submissions queue and report a
        queue_position.  Poll bulkGetJob until the status is succeeded, partial_success, failed or
        cancelled, then use bulkGetJobRecords to review per-record results.

        The bulk surface is write-only.  There is no bulk read or export operation.
        See BulkImportOrders.java and BulkUpsertCustomers.java for the complete upload, submit and poll flow.
     */
    public static void execute() {
        BulkApi bulkApi = new BulkApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String objectType = "customer";

        // The s3_key comes from bulkGenerateUploadUrl.  Upload your NDJSON to its upload_url first.
        String s3Key = "REPLACE_WITH_S3_KEY_FROM_BULK_GENERATE_UPLOAD_URL";

        BulkJobRequest bulkJobRequest = new BulkJobRequest();
        bulkJobRequest.setS3Key(s3Key);
        bulkJobRequest.setOperation(BulkJobRequest.OperationEnum.INSERT);
        // bulkJobRequest.setWebhookUrl("https://example.com/hooks/bulk"); // optional completion POST
        // bulkJobRequest.setWebhookSecret("my-shared-secret");            // optional

        try {
            BulkJob job = bulkApi.bulkSubmitJob(objectType, bulkJobRequest).getBulkJob();

            System.out.println("Submitted job " + job.getJobId() + " status=" + job.getStatus()
                    + " operation=" + job.getOperation());
            if (job.getStatus() == BulkJob.StatusEnum.QUEUED) {
                System.out.println("  queue_position=" + job.getQueuePosition());
            }
        } catch (ApiException e) {
            System.err.println("Error submitting bulk job: " + e.getMessage());
            System.err.println(e.getResponseBody());
        }
    }
}
