<?php

ini_set('display_errors', 1);

/*
    bulkSubmitJob submits a bulk job that processes an NDJSON file you already uploaded.
    WARNING: this changes data.  Every line in the uploaded file is inserted (or upserted) as a real record.

    Parameters:
        object   - required.  The bulk object type: 'order' or 'customer'.
        bulk_job - required.  A BulkJobRequest with:
            s3_key          - required.  The s3_key returned by bulkGenerateUploadUrl, after you have PUT
                              your NDJSON to the matching upload_url.
            operation       - 'insert' (create only, the default) or 'upsert' (create or replace).
                              upsert is currently supported for 'customer' only; upsert on 'order' is a 400.
            webhook_url     - optional.  UltraCart POSTs to this URL once when the job completes.
            webhook_secret  - optional.  Echoed in the completion POST's Authorization header.

    Only one job per merchant is active at a time.  Additional submissions queue and report a
    queue_position.  Poll bulkGetJob until the status is succeeded, partial_success, failed or
    cancelled, then use bulkGetJobRecords to review per-record results.

    The bulk surface is write-only.  There is no bulk read or export operation.
    See bulkImportOrders.php and bulkUpsertCustomers.php for the complete upload, submit and poll flow.
 */

use ultracart\v2\ApiException;
use ultracart\v2\models\BulkJobRequest;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$bulk_api = Samples::getBulkApi();

$object_type = 'customer';

// The s3_key comes from bulkGenerateUploadUrl.  Upload your NDJSON to its upload_url first.
$s3_key = 'REPLACE_WITH_S3_KEY_FROM_BULK_GENERATE_UPLOAD_URL';

$bulk_job_request = new BulkJobRequest();
$bulk_job_request->setS3Key($s3_key);
$bulk_job_request->setOperation('insert');
// $bulk_job_request->setWebhookUrl('https://example.com/hooks/bulk'); // optional completion POST
// $bulk_job_request->setWebhookSecret('my-shared-secret');            // optional

echo '<html lang="en"><body><pre>';

try {
    $job = $bulk_api->bulkSubmitJob($object_type, $bulk_job_request)->getBulkJob();

    echo 'Submitted job ' . $job->getJobId() . ' status=' . $job->getStatus()
        . ' operation=' . $job->getOperation() . "\n";
    if ($job->getStatus() === 'queued') {
        echo '  queue_position=' . $job->getQueuePosition() . "\n";
    }
} catch (ApiException $e) {
    echo 'An error occurred: ' . $e->getMessage() . "\n";
    echo $e->getResponseBody() . "\n";
}

echo '</pre></body></html>';
