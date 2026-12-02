using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Client;
using com.ultracart.admin.v2.Model;

namespace SdkSample.bulk
{
    public class BulkSubmitJob
    {
        /*
            BulkSubmitJob submits a bulk job that processes an NDJSON file you already uploaded.
            WARNING: this changes data.  Every line in the uploaded file is inserted (or upserted) as a real record.

            Parameters:
                object   - required.  The bulk object type: "order" or "customer".
                bulkJob  - required.  A BulkJobRequest with:
                    S3Key          - required.  The S3Key returned by BulkGenerateUploadUrl, after you have PUT
                                     your NDJSON to the matching UploadUrl.
                    Operation      - Insert (create only, the default) or Upsert (create or replace).
                                     Upsert is currently supported for "customer" only; upsert on "order" is a 400.
                    WebhookUrl     - optional.  UltraCart POSTs to this URL once when the job completes.
                    WebhookSecret  - optional.  Echoed in the completion POST's Authorization header.

            Only one job per merchant is active at a time.  Additional submissions queue and report a
            QueuePosition.  Poll BulkGetJob until the status is succeeded, partial_success, failed or
            cancelled, then use BulkGetJobRecords to review per-record results.

            The bulk surface is write-only.  There is no bulk read or export operation.
            See BulkImportOrders.cs and BulkUpsertCustomers.cs for the complete upload, submit and poll flow.
         */
        public static void Execute()
        {
            BulkApi bulkApi = new BulkApi(Constants.ApiKey);

            string objectType = "customer";

            // The S3Key comes from BulkGenerateUploadUrl.  Upload your NDJSON to its UploadUrl first.
            string s3Key = "REPLACE_WITH_S3_KEY_FROM_BULK_GENERATE_UPLOAD_URL";

            BulkJobRequest bulkJobRequest = new BulkJobRequest
            {
                S3Key = s3Key,
                Operation = BulkJobRequest.OperationEnum.Insert
                // WebhookUrl = "https://example.com/hooks/bulk", // optional completion POST
                // WebhookSecret = "my-shared-secret"             // optional
            };

            try
            {
                BulkJob job = bulkApi.BulkSubmitJob(objectType, bulkJobRequest).BulkJob;

                Console.WriteLine("Submitted job " + job.JobId + " status=" + job.Status
                                  + " operation=" + job.Operation);
                if (job.Status == BulkJob.StatusEnum.Queued)
                {
                    Console.WriteLine("  queue_position=" + job.QueuePosition);
                }
            }
            catch (ApiException e)
            {
                Console.WriteLine("Error submitting bulk job: " + e.Message);
                Console.WriteLine(e.ErrorContent);
            }
        }
    }
}
