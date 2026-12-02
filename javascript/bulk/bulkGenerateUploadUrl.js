import {bulkApi} from '../api.js';

/**
 * bulkGenerateUploadUrl is step one of every bulk job.  It returns a presigned S3 PUT URL that you
 * upload your NDJSON payload to, plus the s3_key you pass to bulkSubmitJob afterwards.
 *
 * Parameters:
 *   object  - required.  The bulk object type the payload will contain: 'order' or 'customer'.
 *
 * Response fields:
 *   upload_url   - presigned S3 URL.  Upload with a plain HTTP PUT (Content-Type: application/x-ndjson).
 *                  The URL carries its own auth, so the PUT does NOT go through the SDK.
 *   s3_key       - opaque reference to pass back as BulkJobRequest.s3_key on bulkSubmitJob.
 *   expires_at   - the upload URL stops working after this time.
 *   max_records  - the most NDJSON lines a single job may contain.
 *
 * The payload is NDJSON: one minified JSON object per line, LF separated, UTF-8, no array wrapper.
 * Each line also carries a top-level _merchant_record_id used for de-duplication.
 *
 * Calling this endpoint does not change any data, but it does issue a new upload slot each time.
 * See bulkImportOrders.js and bulkUpsertCustomers.js for the complete upload, submit and poll flow.
 */
export class BulkGenerateUploadUrl {
    static async execute() {
        const objectType = 'customer';

        try {
            const response = await new Promise((resolve, reject) => {
                bulkApi.bulkGenerateUploadUrl(objectType, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            console.log(`upload_url=${response.upload_url}`);
            console.log(`s3_key=${response.s3_key}`);
            console.log(`expires_at=${response.expires_at}`);
            console.log(`max_records=${response.max_records}`);
        } catch (error) {
            console.error('Error generating bulk upload url:', error);
        }
    }
}

// Optional: If you want to call the method
// BulkGenerateUploadUrl.execute().then(() => {}).catch(error => console.error(error));
