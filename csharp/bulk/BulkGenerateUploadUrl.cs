using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Client;
using com.ultracart.admin.v2.Model;

namespace SdkSample.bulk
{
    public class BulkGenerateUploadUrl
    {
        /*
            BulkGenerateUploadUrl is step one of every bulk job.  It returns a presigned S3 PUT URL that you
            upload your NDJSON payload to, plus the S3Key you pass to BulkSubmitJob afterwards.

            Parameters:
                object  - required.  The bulk object type the payload will contain: "order" or "customer".

            Response fields:
                UploadUrl   - presigned S3 URL.  Upload with a plain HTTP PUT (Content-Type: application/x-ndjson).
                              The URL carries its own auth, so the PUT does NOT go through the SDK.
                S3Key       - opaque reference to pass back as BulkJobRequest.S3Key on BulkSubmitJob.
                ExpiresAt   - the upload URL stops working after this time.
                MaxRecords  - the most NDJSON lines a single job may contain.

            The payload is NDJSON: one minified JSON object per line, LF separated, UTF-8, no array wrapper.
            Each line also carries a top-level _merchant_record_id used for de-duplication.

            Calling this endpoint does not change any data, but it does issue a new upload slot each time.
            See BulkImportOrders.cs and BulkUpsertCustomers.cs for the complete upload, submit and poll flow.
         */
        public static void Execute()
        {
            BulkApi bulkApi = new BulkApi(Constants.ApiKey);

            string objectType = "customer";

            try
            {
                BulkUploadUrlResponse response = bulkApi.BulkGenerateUploadUrl(objectType);

                Console.WriteLine("upload_url=" + response.UploadUrl);
                Console.WriteLine("s3_key=" + response.S3Key);
                Console.WriteLine("expires_at=" + response.ExpiresAt);
                Console.WriteLine("max_records=" + response.MaxRecords);
            }
            catch (ApiException e)
            {
                Console.WriteLine("Error generating bulk upload url: " + e.Message);
                Console.WriteLine(e.ErrorContent);
            }
        }
    }
}
