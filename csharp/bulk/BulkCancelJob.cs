using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Client;

namespace SdkSample.bulk
{
    public class BulkCancelJob
    {
        /*
            BulkCancelJob requests cancellation of a bulk job.
            WARNING: this changes data.  The job stops processing and cannot be resumed.

            Parameters:
                object  - required.  The bulk object type the job was submitted under: "order" or "customer".
                jobId   - required.  The job id returned by BulkSubmitJob or BulkListJobs.

            Behavior:
                - A queued job is cancelled immediately (HTTP 200).
                - An in_progress job is finalized as cancelled between records (HTTP 202).  Records that were
                  already processed are NOT rolled back; they stand.
                - Only queued or in_progress jobs can be cancelled.  A job that already reached a terminal
                  status (succeeded, partial_success, failed, cancelled) cannot be cancelled.

            There is no response body.  Call BulkGetJob afterwards to confirm the job reached "cancelled".
         */
        public static void Execute()
        {
            BulkApi bulkApi = new BulkApi(Constants.ApiKey);

            string objectType = "customer";
            // Replace with the id of a queued or in_progress job.  Find one with BulkListJobs.cs using status "queued".
            string jobId = "uc-bulk-134c10e4f8a8406d819ea39de246298c";

            try
            {
                bulkApi.BulkCancelJob(objectType, jobId);
                Console.WriteLine("Cancellation requested for job " + jobId);
            }
            catch (ApiException e)
            {
                Console.WriteLine("Error cancelling bulk job: " + e.Message);
                Console.WriteLine(e.ErrorContent);
            }
        }
    }
}
