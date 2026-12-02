package bulk;

import com.ultracart.admin.v2.BulkApi;
import com.ultracart.admin.v2.models.BulkUploadUrlResponse;
import com.ultracart.admin.v2.util.ApiException;

public class BulkGenerateUploadUrl {
    /*
        bulkGenerateUploadUrl is step one of every bulk job.  It returns a presigned S3 PUT URL that you
        upload your NDJSON payload to, plus the s3_key you pass to bulkSubmitJob afterwards.

        Parameters:
            object  - required.  The bulk object type the payload will contain: "order" or "customer".

        Response fields:
            upload_url   - presigned S3 URL.  Upload with a plain HTTP PUT (Content-Type: application/x-ndjson).
                           The URL carries its own auth, so the PUT does NOT go through the SDK.
            s3_key       - opaque reference to pass back as BulkJobRequest s3_key on bulkSubmitJob.
            expires_at   - the upload URL stops working after this time.
            max_records  - the most NDJSON lines a single job may contain.

        The payload is NDJSON: one minified JSON object per line, LF separated, UTF-8, no array wrapper.
        Each line also carries a top-level _merchant_record_id used for de-duplication.

        Calling this endpoint does not change any data, but it does issue a new upload slot each time.
        See BulkImportOrders.java and BulkUpsertCustomers.java for the complete upload, submit and poll flow.
     */
    public static void execute() {
        BulkApi bulkApi = new BulkApi(common.Constants.API_KEY, common.Constants.VERIFY_SSL_FLAG, common.Constants.DEBUG_MODE);

        String objectType = "customer";

        try {
            BulkUploadUrlResponse response = bulkApi.bulkGenerateUploadUrl(objectType);

            System.out.println("upload_url=" + response.getUploadUrl());
            System.out.println("s3_key=" + response.getS3Key());
            System.out.println("expires_at=" + response.getExpiresAt());
            System.out.println("max_records=" + response.getMaxRecords());
        } catch (ApiException e) {
            System.err.println("Error generating bulk upload url: " + e.getMessage());
            System.err.println(e.getResponseBody());
        }
    }
}
