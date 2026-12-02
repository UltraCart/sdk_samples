<?php

ini_set('display_errors', 1);

/*
    bulkGetJobRecords pages through the per-record results of a bulk job.  This is a read-only call.

    Parameters:
        object  - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
        job_id  - required.  The job id returned by bulkSubmitJob or bulkListJobs.
        status  - optional.  Filter by per-record result status: success, failed or duplicate.
        cursor  - optional.  Opaque pagination cursor.  Pass the next_cursor from the previous page.
        limit   - optional.  Page size (default 100, max 1000).

    Each BulkRecord reports the NDJSON line_number, your merchant_record_id, the record status,
    the UltraCart id it landed as (uc_id), and for upsert jobs the action taken (inserted or updated).
    Failed records carry an error_code and error_message.

    The most common use is listing only the failed records so they can be fixed and resubmitted.
    A job with no matching records returns an empty records list.  That is a success, not an error.
 */

use ultracart\v2\ApiException;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$bulk_api = Samples::getBulkApi();

$object_type = 'customer';
$job_id = 'uc-bulk-134c10e4f8a8406d819ea39de246298c'; // replace with your own job id (see bulkListJobs.php)
$status = null; // optional: 'failed' to only show failed records
$limit = 100;

echo '<html lang="en"><body><pre>';

try {
    $cursor = null;
    do {
        $api_response = $bulk_api->bulkGetJobRecords($object_type, $job_id, $status, $cursor, $limit);
        $records = $api_response->getRecords() ?? [];

        foreach ($records as $record) {
            echo 'line ' . $record->getLineNumber() . ' [' . $record->getMerchantRecordId() . ']'
                . ' status=' . $record->getStatus() . ' action=' . $record->getAction()
                . ' uc_id=' . $record->getUcId() . "\n";
            if ($record->getErrorCode() !== null) {
                echo '    ' . $record->getErrorCode() . ': ' . $record->getErrorMessage() . "\n";
            }
        }

        $cursor = $api_response->getNextCursor();
    } while (!empty($cursor));

    echo 'Done listing records for job ' . $job_id . "\n";
} catch (ApiException $e) {
    echo 'An error occurred: ' . $e->getMessage() . "\n";
    echo $e->getResponseBody() . "\n";
}

echo '</pre></body></html>';
