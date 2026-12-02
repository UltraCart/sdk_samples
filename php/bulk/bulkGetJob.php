<?php

ini_set('display_errors', 1);

/*
    bulkGetJob retrieves a single bulk job's status and record counts.  This is a read-only call
    and is what you poll after bulkSubmitJob until the job reaches a terminal status.

    Parameters:
        object  - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
        job_id  - required.  The job id returned by bulkSubmitJob or bulkListJobs.

    Job status values: queued, in_progress, succeeded, partial_success, failed, cancelled.
    The last four are terminal.  queue_position is only populated for queued jobs.
    results_summary_url is a short-lived presigned link to the per-record results file once the
    job has finished.  Use bulkGetJobRecords to page through results through the API instead.

    Bulk endpoints have their own rate-limit bucket, so polling does not consume your normal REST
    budget, but please still poll politely (every few seconds).
 */

use ultracart\v2\ApiException;

require_once '../vendor/autoload.php';
require_once '../samples.php';

$bulk_api = Samples::getBulkApi();

$object_type = 'customer';
$job_id = 'uc-bulk-134c10e4f8a8406d819ea39de246298c'; // replace with your own job id (see bulkListJobs.php)

echo '<html lang="en"><body><pre>';

try {
    $job = $bulk_api->bulkGetJob($object_type, $job_id)->getBulkJob();

    echo 'Job ' . $job->getJobId() . ' (' . $job->getObject() . ' ' . $job->getOperation() . ")\n";
    echo '  status=' . $job->getStatus() . "\n";
    echo '  submitted_at=' . $job->getSubmittedAt() . ' started_at=' . $job->getStartedAt()
        . ' completed_at=' . $job->getCompletedAt() . "\n";
    echo '  total=' . $job->getTotalRecords() . ' processed=' . $job->getProcessedRecords()
        . ' success=' . $job->getSuccessCount() . ' failed=' . $job->getFailCount()
        . ' duplicate=' . $job->getDuplicateCount() . "\n";

    if ($job->getStatus() === 'queued') {
        echo '  queue_position=' . $job->getQueuePosition() . "\n";
    }
    if ($job->getErrorCode() !== null) {
        echo '  error_code=' . $job->getErrorCode() . "\n";
    }
} catch (ApiException $e) {
    echo 'An error occurred: ' . $e->getMessage() . "\n";
    echo $e->getResponseBody() . "\n";
}

echo '</pre></body></html>';
