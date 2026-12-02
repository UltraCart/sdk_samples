import { bulkApi } from '../api';
import {
    BulkJob,
    BulkJobsResponse
} from 'ultracart_rest_api_v2_typescript';

/**
 * bulkListJobs lists the bulk jobs submitted by the calling merchant for one object type.
 * This is a read-only call.
 *
 * Parameters:
 *   object  - required.  The bulk object type: 'order' or 'customer'.
 *   status  - optional.  Filter by job status: queued, in_progress, succeeded, partial_success,
 *             failed or cancelled.
 *   cursor  - optional.  Opaque pagination cursor.  Pass the next_cursor from the previous page.
 *   limit   - optional.  Page size (default 100, max 1000).
 *
 * Each BulkJob carries its job_id, status, operation (insert or upsert) and the record counts
 * (total_records, processed_records, success_count, fail_count, duplicate_count).  A merchant may
 * only have one active job at a time; additional submissions queue and report a queue_position.
 *
 * A merchant with no bulk jobs gets back an empty bulk_jobs list.  That is a success, not an error.
 */
export class BulkListJobs {
    public static async execute(): Promise<void> {
        const objectType = 'customer';

        try {
            let cursor: string | undefined;
            do {
                const response: BulkJobsResponse = await bulkApi.bulkListJobs({
                    object: objectType,
                    // status: 'succeeded', // optional status filter
                    cursor: cursor,
                    limit: 100
                });

                const jobs: BulkJob[] = response.bulk_jobs || [];
                for (const job of jobs) {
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
