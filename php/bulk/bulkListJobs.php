<?php

ini_set('display_errors', 1);

/*
    bulkListJobs lists the bulk jobs submitted by the calling merchant for one object type.
    This is a read-only call.

    Parameters:
        object  - required.  The bulk object type: 'order' or 'customer'.
        status  - optional.  Filter by job status: queued, in_progress, succeeded, partial_success,
                  failed or cancelled.
        cursor  - optional.  Opaque pagination cursor.  Pass the next_cursor from the previous page.
        limit   - optional.  Page size (default 100, max 1000).

    Each BulkJob carries its job_id, status, operation (insert or upsert) and the record counts
    (total_records, processed_records, success_count, fail_count, duplicate_count).  A merchant may
    only have one active job at a time; additional submissions queue and report a queue_position.

    A merchant with no bulk jobs gets back an empty bulk_jobs list.  That is a success, not an error.
 */

use ultracart\v2\ApiException;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$bulk_api = Samples::getBulkApi();

$object_type = 'customer';
$status = null; // optional status filter, for example 'succeeded'
$limit = 100;

echo '<html lang="en"><body><pre>';

try {
    $cursor = null;
    do {
        $api_response = $bulk_api->bulkListJobs($object_type, $status, $cursor, $limit);
        $jobs = $api_response->getBulkJobs() ?? [];

        foreach ($jobs as $job) {
            echo $job->getJobId() . ' status=' . $job->getStatus() . ' operation=' . $job->getOperation()
                . ' submitted_at=' . $job->getSubmittedAt() . "\n";
            echo '    total=' . $job->getTotalRecords() . ' processed=' . $job->getProcessedRecords()
                . ' success=' . $job->getSuccessCount() . ' failed=' . $job->getFailCount()
                . ' duplicate=' . $job->getDuplicateCount() . "\n";
        }

        $cursor = $api_response->getNextCursor();
    } while (!empty($cursor));
} catch (ApiException $e) {
    echo 'An error occurred: ' . $e->getMessage() . "\n";
    echo $e->getResponseBody() . "\n";
}

echo '</pre></body></html>';
