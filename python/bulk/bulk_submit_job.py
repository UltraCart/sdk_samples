from ultracart.apis import BulkApi
from ultracart.models import BulkJobRequest
from samples import api_client

# bulk_submit_job() submits a bulk job that processes an NDJSON file you already uploaded.
# WARNING: this changes data.  Every line in the uploaded file is inserted (or upserted) as a real record.
#
# Parameters:
#   object   - required.  The bulk object type: 'order' or 'customer'.
#   bulk_job - required.  A BulkJobRequest with:
#       s3_key          - required.  The s3_key returned by bulk_generate_upload_url(), after you have PUT
#                         your NDJSON to the matching upload_url.
#       operation       - 'insert' (create only, the default) or 'upsert' (create or replace).
#                         upsert is currently supported for 'customer' only; upsert on 'order' is a 400.
#       webhook_url     - optional.  UltraCart POSTs to this URL once when the job completes.
#       webhook_secret  - optional.  Echoed in the completion POST's Authorization header.
#
# Only one job per merchant is active at a time.  Additional submissions queue and report a
# queue_position.  Poll bulk_get_job() until the status is succeeded, partial_success, failed or
# cancelled, then use bulk_get_job_records() to review per-record results.
#
# The bulk surface is write-only.  There is no bulk read or export operation.
# See bulk_import_orders.py and bulk_upsert_customers.py for the complete upload, submit and poll flow.

bulk_api = BulkApi(api_client())

object_type = 'customer'

# The s3_key comes from bulk_generate_upload_url().  Upload your NDJSON to its upload_url first.
s3_key = 'REPLACE_WITH_S3_KEY_FROM_BULK_GENERATE_UPLOAD_URL'

bulk_job_request = BulkJobRequest(s3_key=s3_key, operation='insert')
# bulk_job_request.webhook_url = 'https://example.com/hooks/bulk'  # optional completion POST
# bulk_job_request.webhook_secret = 'my-shared-secret'             # optional

api_response = bulk_api.bulk_submit_job(object_type, bulk_job_request)
job = api_response.bulk_job

print("Submitted job {} status={} operation={}".format(job.get('job_id'), job.get('status'), job.get('operation')))
if job.get('status') == 'queued':
    print("  queue_position={}".format(job.get('queue_position')))
