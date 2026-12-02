from ultracart.apis import BulkApi
from samples import api_client

# bulk_get_job() retrieves a single bulk job's status and record counts.  This is a read-only call
# and is what you poll after bulk_submit_job() until the job reaches a terminal status.
#
# Parameters:
#   object  - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
#   job_id  - required.  The job id returned by bulk_submit_job() or bulk_list_jobs().
#
# Job status values: queued, in_progress, succeeded, partial_success, failed, cancelled.
# The last four are terminal.  queue_position is only populated for queued jobs.
# results_summary_url is a short-lived presigned link to the per-record results file once the
# job has finished.  Use bulk_get_job_records() to page through results through the API instead.
#
# Bulk endpoints have their own rate-limit bucket, so polling does not consume your normal REST
# budget, but please still poll politely (every few seconds).

bulk_api = BulkApi(api_client())

object_type = 'customer'
job_id = 'uc-bulk-134c10e4f8a8406d819ea39de246298c'  # replace with your own job id (see bulk_list_jobs.py)

job = bulk_api.bulk_get_job(object_type, job_id).bulk_job

print("Job {} ({} {})".format(job.get('job_id'), job.get('object'), job.get('operation')))
print("  status={}".format(job.get('status')))
print("  submitted_at={} started_at={} completed_at={}".format(
    job.get('submitted_at'), job.get('started_at'), job.get('completed_at')))
print("  total={} processed={} success={} failed={} duplicate={}".format(
    job.get('total_records'), job.get('processed_records'), job.get('success_count'),
    job.get('fail_count'), job.get('duplicate_count')))

if job.get('status') == 'queued':
    print("  queue_position={}".format(job.get('queue_position')))
if job.get('error_code'):
    print("  error_code={}".format(job.get('error_code')))
