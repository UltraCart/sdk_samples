import {bulkApi} from '../api.js';

/**
 * bulkCancelJob requests cancellation of a bulk job.
 * WARNING: this changes data.  The job stops processing and cannot be resumed.
 *
 * Parameters:
 *   object  - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
 *   jobId   - required.  The job id returned by bulkSubmitJob or bulkListJobs.
 *
 * Behavior:
 *   - A queued job is cancelled immediately (HTTP 200).
 *   - An in_progress job is finalized as cancelled between records (HTTP 202).  Records that were
 *     already processed are NOT rolled back; they stand.
 *   - Only queued or in_progress jobs can be cancelled.  A job that already reached a terminal
 *     status (succeeded, partial_success, failed, cancelled) cannot be cancelled.
 *
 * There is no response body.  Call bulkGetJob afterwards to confirm the job reached 'cancelled'.
 */
export class BulkCancelJob {
    static async execute() {
        const objectType = 'customer';
        // Replace with the id of a queued or in_progress job.  Find one with bulkListJobs.js using status 'queued'.
        const jobId = 'uc-bulk-134c10e4f8a8406d819ea39de246298c';

        try {
            await new Promise((resolve, reject) => {
                bulkApi.bulkCancelJob(objectType, jobId, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            console.log(`Cancellation requested for job ${jobId}`);
        } catch (error) {
            console.error('Error cancelling bulk job:', error);
        }
    }
}

// Optional: If you want to call the method
// BulkCancelJob.execute().then(() => {}).catch(error => console.error(error));
