from ultracart.apis import BulkApi
from samples import api_client

# bulk_generate_upload_url() is step one of every bulk job.  It returns a presigned S3 PUT URL that you
# upload your NDJSON payload to, plus the s3_key you pass to bulk_submit_job() afterwards.
#
# Parameters:
#   object  - required.  The bulk object type the payload will contain: 'order' or 'customer'.
#
# Response fields:
#   upload_url   - presigned S3 URL.  Upload with a plain HTTP PUT (Content-Type: application/x-ndjson).
#                  The URL carries its own auth, so the PUT does NOT go through the SDK.
#   s3_key       - opaque reference to pass back as BulkJobRequest.s3_key on bulk_submit_job().
#   expires_at   - the upload URL stops working after this time.
#   max_records  - the most NDJSON lines a single job may contain.
#
# The payload is NDJSON: one minified JSON object per line, LF separated, UTF-8, no array wrapper.
# Each line also carries a top-level _merchant_record_id used for de-duplication.
#
# Calling this endpoint does not change any data, but it does issue a new upload slot each time.
# See bulk_import_orders.py and bulk_upsert_customers.py for the complete upload, submit and poll flow.

bulk_api = BulkApi(api_client())

object_type = 'customer'

api_response = bulk_api.bulk_generate_upload_url(object_type)

print("upload_url={}".format(api_response.get('upload_url')))
print("s3_key={}".format(api_response.get('s3_key')))
print("expires_at={}".format(api_response.get('expires_at')))
print("max_records={}".format(api_response.get('max_records')))
