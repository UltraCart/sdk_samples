from ultracart.apis import BulkApi
from samples import api_client

# bulk_list_jobs() lists the bulk jobs submitted by the calling merchant for one object type.
# This is a read-only call.
#
# Parameters:
#   object  - required.  The bulk object type: 'order' or 'customer'.
#   status  - optional.  Filter by job status: queued, in_progress, succeeded, partial_success,
#             failed or cancelled.
#   cursor  - optional.  Opaque pagination cursor.  Pass the next_cursor from the previous page.
#   limit   - optional.  Page size (default 100, max 1000).
#
# Each BulkJob carries its job_id, status, operation (insert or upsert) and the record counts
# (total_records, processed_records, success_count, fail_count, duplicate_count).  A merchant may
# only have one active job at a time; additional submissions queue and report a queue_position.
#
# A merchant with no bulk jobs gets back an empty bulk_jobs list.  That is a success, not an error.

bulk_api = BulkApi(api_client())

object_type = 'customer'

cursor = None
while True:
    kwargs = {'limit': 100}
    # kwargs['status'] = 'succeeded'  # optional status filter
    if cursor:
        kwargs['cursor'] = cursor

    api_response = bulk_api.bulk_list_jobs(object_type, **kwargs)
    jobs = api_response.get('bulk_jobs') or []

    for job in jobs:
        print("{} status={} operation={} submitted_at={}".format(
            job.get('job_id'), job.get('status'), job.get('operation'), job.get('submitted_at')))
        print("    total={} processed={} success={} failed={} duplicate={}".format(
            job.get('total_records'), job.get('processed_records'), job.get('success_count'),
            job.get('fail_count'), job.get('duplicate_count')))

    cursor = api_response.get('next_cursor')
    if not cursor:
        break
