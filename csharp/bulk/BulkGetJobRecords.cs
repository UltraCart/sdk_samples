using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Client;
using com.ultracart.admin.v2.Model;

namespace SdkSample.bulk
{
    public class BulkGetJobRecords
    {
        /*
            BulkGetJobRecords pages through the per-record results of a bulk job.  This is a read-only call.

            Parameters:
                object  - required.  The bulk object type the job was submitted under: "order" or "customer".
                jobId   - required.  The job id returned by BulkSubmitJob or BulkListJobs.
                status  - optional.  Filter by per-record result status: success, failed or duplicate.
                cursor  - optional.  Opaque pagination cursor.  Pass the NextCursor from the previous page.
                limit   - optional.  Page size (default 100, max 1000).

            Each BulkRecord reports the NDJSON LineNumber, your MerchantRecordId, the record Status,
            the UltraCart id it landed as (UcId), and for upsert jobs the Action taken (inserted or updated).
            Failed records carry an ErrorCode and ErrorMessage.

            The most common use is listing only the failed records so they can be fixed and resubmitted.
            A job with no matching records returns an empty Records list.  That is a success, not an error.
         */
        public static void Execute()
        {
            BulkApi bulkApi = new BulkApi(Constants.ApiKey);

            string objectType = "customer";
            string jobId = "uc-bulk-134c10e4f8a8406d819ea39de246298c"; // replace with your own job id (see BulkListJobs.cs)
            string status = null; // optional: "failed" to only show failed records
            int limit = 100;

            try
            {
                string cursor = null;
                do
                {
                    BulkRecordsResponse response = bulkApi.BulkGetJobRecords(objectType, jobId, status, cursor, limit);

                    if (response.Records != null)
                    {
                        foreach (BulkRecord record in response.Records)
                        {
                            Console.WriteLine("line " + record.LineNumber + " [" + record.MerchantRecordId + "]"
                                              + " status=" + record.Status + " action=" + record.Action
                                              + " uc_id=" + record.UcId);
                            if (record.ErrorCode != null)
                            {
                                Console.WriteLine("    " + record.ErrorCode + ": " + record.ErrorMessage);
                            }
                        }
                    }

                    cursor = response.NextCursor;
                } while (!string.IsNullOrEmpty(cursor));

                Console.WriteLine("Done listing records for job " + jobId);
            }
            catch (ApiException e)
            {
                Console.WriteLine("Error getting bulk job records: " + e.Message);
                Console.WriteLine(e.ErrorContent);
            }
        }
    }
}
