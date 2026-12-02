from ultracart.apis import BulkApi
from samples import api_client

# bulk_get_job_records() pages through the per-record results of a bulk job.  This is a read-only call.
#
# Parameters:
#   object  - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
#   job_id  - required.  The job id returned by bulk_submit_job() or bulk_list_jobs().
#   status  - optional.  Filter by per-record result status: success, failed or duplicate.
#   cursor  - optional.  Opaque pagination cursor.  Pass the next_cursor from the previous page.
#   limit   - optional.  Page size (default 100, max 1000).
#
# Each BulkRecord reports the NDJSON line_number, your merchant_record_id, the record status,
# the UltraCart id it landed as (uc_id), and for upsert jobs the action taken (inserted or updated).
# Failed records carry an error_code and error_message.
#
# The most common use is listing only the failed records so they can be fixed and resubmitted.
# A job with no matching records returns an empty records list.  That is a success, not an error.

bulk_api = BulkApi(api_client())

object_type = 'customer'
job_id = 'uc-bulk-134c10e4f8a8406d819ea39de246298c'  # replace with your own job id (see bulk_list_jobs.py)

cursor = None
while True:
    kwargs = {'limit': 100}
    # kwargs['status'] = 'failed'  # optional: only show failed records
    if cursor:
        kwargs['cursor'] = cursor

    api_response = bulk_api.bulk_get_job_records(object_type, job_id, **kwargs)
    records = api_response.get('records') or []

    for record in records:
        print("line {} [{}] status={} action={} uc_id={}".format(
            record.get('line_number'), record.get('merchant_record_id'), record.get('status'),
            record.get('action'), record.get('uc_id')))
        if record.get('error_code'):
            print("    {}: {}".format(record.get('error_code'), record.get('error_message')))

    cursor = api_response.get('next_cursor')
    if not cursor:
        break

print("Done listing records for job {}".format(job_id))
