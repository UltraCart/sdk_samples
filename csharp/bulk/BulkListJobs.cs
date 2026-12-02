using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Client;
using com.ultracart.admin.v2.Model;

namespace SdkSample.bulk
{
    public class BulkListJobs
    {
        /*
            BulkListJobs lists the bulk jobs submitted by the calling merchant for one object type.
            This is a read-only call.

            Parameters:
                object  - required.  The bulk object type: "order" or "customer".
                status  - optional.  Filter by job status: queued, in_progress, succeeded, partial_success,
                          failed or cancelled.  Pass null for all.
                cursor  - optional.  Opaque pagination cursor.  Pass the NextCursor from the previous page.
                limit   - optional.  Page size (default 100, max 1000).

            Each BulkJob carries its JobId, Status, Operation (insert or upsert) and the record counts
            (TotalRecords, ProcessedRecords, SuccessCount, FailCount, DuplicateCount).  A merchant may
            only have one active job at a time; additional submissions queue and report a QueuePosition.

            A merchant with no bulk jobs gets back an empty BulkJobs list.  That is a success, not an error.
         */
        public static void Execute()
        {
            BulkApi bulkApi = new BulkApi(Constants.ApiKey);

            string objectType = "customer";
            string status = null; // optional status filter, for example "succeeded"
            int limit = 100;

            try
            {
                string cursor = null;
                do
                {
                    BulkJobsResponse response = bulkApi.BulkListJobs(objectType, status, cursor, limit);

                    if (response.BulkJobs != null)
                    {
                        foreach (BulkJob job in response.BulkJobs)
                        {
                            Console.WriteLine(job.JobId + " status=" + job.Status + " operation=" + job.Operation
                                              + " submitted_at=" + job.SubmittedAt);
                            Console.WriteLine("    total=" + job.TotalRecords + " processed=" + job.ProcessedRecords
                                              + " success=" + job.SuccessCount + " failed=" + job.FailCount
                                              + " duplicate=" + job.DuplicateCount);
                        }
                    }

                    cursor = response.NextCursor;
                } while (!string.IsNullOrEmpty(cursor));
            }
            catch (ApiException e)
            {
                Console.WriteLine("Error listing bulk jobs: " + e.Message);
                Console.WriteLine(e.ErrorContent);
            }
        }
    }
}
