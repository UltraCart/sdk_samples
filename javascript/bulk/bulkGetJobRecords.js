import {bulkApi} from '../api.js';

/**
 * bulkGetJobRecords pages through the per-record results of a bulk job.  This is a read-only call.
 *
 * Parameters:
 *   object       - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
 *   jobId        - required.  The job id returned by bulkSubmitJob or bulkListJobs.
 *   opts.status  - optional.  Filter by per-record result status: success, failed or duplicate.
 *   opts.cursor  - optional.  Opaque pagination cursor.  Pass the next_cursor from the previous page.
 *   opts.limit   - optional.  Page size (default 100, max 1000).
 *
 * Each BulkRecord reports the NDJSON line_number, your merchant_record_id, the record status,
 * the UltraCart id it landed as (uc_id), and for upsert jobs the action taken (inserted or updated).
 * Failed records carry an error_code and error_message.
 *
 * The most common use is listing only the failed records so they can be fixed and resubmitted.
 * A job with no matching records returns an empty records list.  That is a success, not an error.
 */
export class BulkGetJobRecords {
    static async execute() {
        const objectType = 'customer';
        const jobId = 'uc-bulk-134c10e4f8a8406d819ea39de246298c'; // replace with your own job id (see bulkListJobs.js)

        try {
            let cursor;
            do {
                const opts = {limit: 100};
                // opts.status = 'failed'; // optional: only show failed records
                if (cursor) opts.cursor = cursor;

                const response = await new Promise((resolve, reject) => {
                    bulkApi.bulkGetJobRecords(objectType, jobId, opts, function (error, data, response) {
                        if (error) {
                            reject(error);
                        } else {
                            resolve(data);
                        }
                    });
                });

                for (const record of response.records || []) {
                    console.log(`line ${record.line_number} [${record.merchant_record_id}] status=${record.status} action=${record.action} uc_id=${record.uc_id}`);
                    if (record.error_code) {
                        console.log(`    ${record.error_code}: ${record.error_message}`);
                    }
                }

                cursor = response.next_cursor;
            } while (cursor);

            console.log(`Done listing records for job ${jobId}`);
        } catch (error) {
            console.error('Error getting bulk job records:', error);
        }
    }
}

// Optional: If you want to call the method
// BulkGetJobRecords.execute().then(() => {}).catch(error => console.error(error));
