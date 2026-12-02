<?php

ini_set('display_errors', 1);

/*
    bulkGenerateUploadUrl is step one of every bulk job.  It returns a presigned S3 PUT URL that you
    upload your NDJSON payload to, plus the s3_key you pass to bulkSubmitJob afterwards.

    Parameters:
        object  - required.  The bulk object type the payload will contain: 'order' or 'customer'.

    Response fields:
        upload_url   - presigned S3 URL.  Upload with a plain HTTP PUT (Content-Type: application/x-ndjson).
                       The URL carries its own auth, so the PUT does NOT go through the SDK.
        s3_key       - opaque reference to pass back as BulkJobRequest s3_key on bulkSubmitJob.
        expires_at   - the upload URL stops working after this time.
        max_records  - the most NDJSON lines a single job may contain.

    The payload is NDJSON: one minified JSON object per line, LF separated, UTF-8, no array wrapper.
    Each line also carries a top-level _merchant_record_id used for de-duplication.

    Calling this endpoint does not change any data, but it does issue a new upload slot each time.
    See bulkImportOrders.php and bulkUpsertCustomers.php for the complete upload, submit and poll flow.
 */

use ultracart\v2\ApiException;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$bulk_api = Samples::getBulkApi();

$object_type = 'customer';

echo '<html lang="en"><body><pre>';

try {
    $api_response = $bulk_api->bulkGenerateUploadUrl($object_type);

    echo 'upload_url=' . $api_response->getUploadUrl() . "\n";
    echo 's3_key=' . $api_response->getS3Key() . "\n";
    echo 'expires_at=' . $api_response->getExpiresAt() . "\n";
    echo 'max_records=' . $api_response->getMaxRecords() . "\n";
} catch (ApiException $e) {
    echo 'An error occurred: ' . $e->getMessage() . "\n";
    echo $e->getResponseBody() . "\n";
}

echo '</pre></body></html>';
