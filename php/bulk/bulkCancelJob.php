<?php

ini_set('display_errors', 1);

/*
    bulkCancelJob requests cancellation of a bulk job.
    WARNING: this changes data.  The job stops processing and cannot be resumed.

    Parameters:
        object  - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
        job_id  - required.  The job id returned by bulkSubmitJob or bulkListJobs.

    Behavior:
        - A queued job is cancelled immediately (HTTP 200).
        - An in_progress job is finalized as cancelled between records (HTTP 202).  Records that were
          already processed are NOT rolled back; they stand.
        - Only queued or in_progress jobs can be cancelled.  A job that already reached a terminal
          status (succeeded, partial_success, failed, cancelled) cannot be cancelled.

    There is no response body.  Call bulkGetJob afterwards to confirm the job reached 'cancelled'.
 */

use ultracart\v2\ApiException;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$bulk_api = Samples::getBulkApi();

$object_type = 'customer';
// Replace with the id of a queued or in_progress job.  Find one with bulkListJobs.php using status 'queued'.
$job_id = 'uc-bulk-134c10e4f8a8406d819ea39de246298c';

echo '<html lang="en"><body><pre>';

try {
    $bulk_api->bulkCancelJob($object_type, $job_id);
    echo 'Cancellation requested for job ' . $job_id . "\n";
} catch (ApiException $e) {
    echo 'An error occurred: ' . $e->getMessage() . "\n";
    echo $e->getResponseBody() . "\n";
}

echo '</pre></body></html>';
