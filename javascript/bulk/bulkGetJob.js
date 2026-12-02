import {bulkApi} from '../api.js';

/**
 * bulkGetJob retrieves a single bulk job's status and record counts.  This is a read-only call
 * and is what you poll after bulkSubmitJob until the job reaches a terminal status.
 *
 * Parameters:
 *   object  - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
 *   jobId   - required.  The job id returned by bulkSubmitJob or bulkListJobs.
 *
 * Job status values: queued, in_progress, succeeded, partial_success, failed, cancelled.
 * The last four are terminal.  queue_position is only populated for queued jobs.
 * results_summary_url is a short-lived presigned link to the per-record results file once the
 * job has finished.  Use bulkGetJobRecords to page through results through the API instead.
 *
 * Bulk endpoints have their own rate-limit bucket, so polling does not consume your normal REST
 * budget, but please still poll politely (every few seconds).
 */
export class BulkGetJob {
    static async execute() {
        const objectType = 'customer';
        const jobId = 'uc-bulk-134c10e4f8a8406d819ea39de246298c'; // replace with your own job id (see bulkListJobs.js)

        try {
            const response = await new Promise((resolve, reject) => {
                bulkApi.bulkGetJob(objectType, jobId, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            const job = response.bulk_job;
            console.log(`Job ${job.job_id} (${job.object} ${job.operation})`);
            console.log(`  status=${job.status}`);
            console.log(`  submitted_at=${job.submitted_at} started_at=${job.started_at} completed_at=${job.completed_at}`);
            console.log(`  total=${job.total_records} processed=${job.processed_records} success=${job.success_count} failed=${job.fail_count} duplicate=${job.duplicate_count}`);
            if (job.status === 'queued') {
                console.log(`  queue_position=${job.queue_position}`);
            }
            if (job.error_code) {
                console.log(`  error_code=${job.error_code}`);
            }
        } catch (error) {
            console.error('Error getting bulk job:', error);
        }
    }
}

// Optional: If you want to call the method
// BulkGetJob.execute().then(() => {}).catch(error => console.error(error));
