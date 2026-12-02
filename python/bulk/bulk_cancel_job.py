from ultracart.apis import BulkApi
from samples import api_client

# bulk_cancel_job() requests cancellation of a bulk job.
# WARNING: this changes data.  The job stops processing and cannot be resumed.
#
# Parameters:
#   object  - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
#   job_id  - required.  The job id returned by bulk_submit_job() or bulk_list_jobs().
#
# Behavior:
#   - A queued job is cancelled immediately (HTTP 200).
#   - An in_progress job is finalized as cancelled between records (HTTP 202).  Records that were
#     already processed are NOT rolled back; they stand.
#   - Only queued or in_progress jobs can be cancelled.  A job that already reached a terminal
#     status (succeeded, partial_success, failed, cancelled) cannot be cancelled.
#
# There is no response body.  Call bulk_get_job() afterwards to confirm the job reached 'cancelled'.

bulk_api = BulkApi(api_client())

object_type = 'customer'
# Replace with the id of a queued or in_progress job.  Find one with bulk_list_jobs.py using status='queued'.
job_id = 'uc-bulk-134c10e4f8a8406d819ea39de246298c'

bulk_api.bulk_cancel_job(object_type, job_id)

print("Cancellation requested for job {}".format(job_id))
