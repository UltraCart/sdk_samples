import {bulkApi} from '../api.js';
import {BulkJobRequest} from 'ultra_cart_rest_api_v2';

/**
 * bulkSubmitJob submits a bulk job that processes an NDJSON file you already uploaded.
 * WARNING: this changes data.  Every line in the uploaded file is inserted (or upserted) as a real record.
 *
 * Parameters:
 *   object   - required.  The bulk object type: 'order' or 'customer'.
 *   bulkJob  - required.  A BulkJobRequest with:
 *       s3_key          - required.  The s3_key returned by bulkGenerateUploadUrl, after you have PUT
 *                         your NDJSON to the matching upload_url.
 *       operation       - 'insert' (create only, the default) or 'upsert' (create or replace).
 *                         upsert is currently supported for 'customer' only; upsert on 'order' is a 400.
 *       webhook_url     - optional.  UltraCart POSTs to this URL once when the job completes.
 *       webhook_secret  - optional.  Echoed in the completion POST's Authorization header.
 *
 * Only one job per merchant is active at a time.  Additional submissions queue and report a
 * queue_position.  Poll bulkGetJob until the status is succeeded, partial_success, failed or
 * cancelled, then use bulkGetJobRecords to review per-record results.
 *
 * The bulk surface is write-only.  There is no bulk read or export operation.
 * See bulkImportOrders.js and bulkUpsertCustomers.js for the complete upload, submit and poll flow.
 */
export class BulkSubmitJob {
    static async execute() {
        const objectType = 'customer';

        // The s3_key comes from bulkGenerateUploadUrl.  Upload your NDJSON to its upload_url first.
        const s3Key = 'REPLACE_WITH_S3_KEY_FROM_BULK_GENERATE_UPLOAD_URL';

        const bulkJobRequest = new BulkJobRequest();
        bulkJobRequest.s3_key = s3Key;
        bulkJobRequest.operation = 'insert';
        // bulkJobRequest.webhook_url = 'https://example.com/hooks/bulk'; // optional completion POST
        // bulkJobRequest.webhook_secret = 'my-shared-secret';            // optional

        try {
            const response = await new Promise((resolve, reject) => {
                bulkApi.bulkSubmitJob(objectType, bulkJobRequest, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            const job = response.bulk_job;
            console.log(`Submitted job ${job.job_id} status=${job.status} operation=${job.operation}`);
            if (job.status === 'queued') {
                console.log(`  queue_position=${job.queue_position}`);
            }
        } catch (error) {
            console.error('Error submitting bulk job:', error);
        }
    }
}

// Optional: If you want to call the method
// BulkSubmitJob.execute().then(() => {}).catch(error => console.error(error));
