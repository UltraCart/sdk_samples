import {bulkApi} from '../api.js';

/**
 * bulkListJobs lists the bulk jobs submitted by the calling merchant for one object type.
 * This is a read-only call.
 *
 * Parameters:
 *   object       - required.  The bulk object type: 'order' or 'customer'.
 *   opts.status  - optional.  Filter by job status: queued, in_progress, succeeded, partial_success,
 *                  failed or cancelled.
 *   opts.cursor  - optional.  Opaque pagination cursor.  Pass the next_cursor from the previous page.
 *   opts.limit   - optional.  Page size (default 100, max 1000).
 *
 * Each BulkJob carries its job_id, status, operation (insert or upsert) and the record counts
 * (total_records, processed_records, success_count, fail_count, duplicate_count).  A merchant may
 * only have one active job at a time; additional submissions queue and report a queue_position.
 *
 * A merchant with no bulk jobs gets back an empty bulk_jobs list.  That is a success, not an error.
 */
export class BulkListJobs {
    static async execute() {
        const objectType = 'customer';

        try {
            let cursor;
            do {
                const opts = {limit: 100};
                // opts.status = 'succeeded'; // optional status filter
                if (cursor) opts.cursor = cursor;

                const response = await new Promise((resolve, reject) => {
                    bulkApi.bulkListJobs(objectType, opts, function (error, data, response) {
                        if (error) {
                            reject(error);
                        } else {
                            resolve(data);
                        }
                    });
                });

                for (const job of response.bulk_jobs || []) {
                    console.log(`${job.job_id} status=${job.status} operation=${job.operation} submitted_at=${job.submitted_at}`);
                    console.log(`    total=${job.total_records} processed=${job.processed_records} success=${job.success_count} failed=${job.fail_count} duplicate=${job.duplicate_count}`);
                }

                cursor = response.next_cursor;
            } while (cursor);
        } catch (error) {
            console.error('Error listing bulk jobs:', error);
        }
    }
}

// Optional: If you want to call the method
// BulkListJobs.execute().then(() => {}).catch(error => console.error(error));
