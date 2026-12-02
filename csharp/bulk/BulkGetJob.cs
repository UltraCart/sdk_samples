using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Client;
using com.ultracart.admin.v2.Model;

namespace SdkSample.bulk
{
    public class BulkGetJob
    {
        /*
            BulkGetJob retrieves a single bulk job's status and record counts.  This is a read-only call
            and is what you poll after BulkSubmitJob until the job reaches a terminal status.

            Parameters:
                object  - required.  The bulk object type the job was submitted under: "order" or "customer".
                jobId   - required.  The job id returned by BulkSubmitJob or BulkListJobs.

            Job status values: queued, in_progress, succeeded, partial_success, failed, cancelled.
            The last four are terminal.  QueuePosition is only populated for queued jobs.
            ResultsSummaryUrl is a short-lived presigned link to the per-record results file once the
            job has finished.  Use BulkGetJobRecords to page through results through the API instead.

            Bulk endpoints have their own rate-limit bucket, so polling does not consume your normal REST
            budget, but please still poll politely (every few seconds).
         */
        public static void Execute()
        {
            BulkApi bulkApi = new BulkApi(Constants.ApiKey);

            string objectType = "customer";
            string jobId = "uc-bulk-134c10e4f8a8406d819ea39de246298c"; // replace with your own job id (see BulkListJobs.cs)

            try
            {
                BulkJob job = bulkApi.BulkGetJob(objectType, jobId).BulkJob;

                Console.WriteLine("Job " + job.JobId + " (" + job.Object + " " + job.Operation + ")");
                Console.WriteLine("  status=" + job.Status);
                Console.WriteLine("  submitted_at=" + job.SubmittedAt + " started_at=" + job.StartedAt
                                  + " completed_at=" + job.CompletedAt);
                Console.WriteLine("  total=" + job.TotalRecords + " processed=" + job.ProcessedRecords
                                  + " success=" + job.SuccessCount + " failed=" + job.FailCount
                                  + " duplicate=" + job.DuplicateCount);
                if (job.Status == BulkJob.StatusEnum.Queued)
                {
                    Console.WriteLine("  queue_position=" + job.QueuePosition);
                }
                if (job.ErrorCode != null)
                {
                    Console.WriteLine("  error_code=" + job.ErrorCode);
                }
            }
            catch (ApiException e)
            {
                Console.WriteLine("Error getting bulk job: " + e.Message);
                Console.WriteLine(e.ErrorContent);
            }
        }
    }
}
