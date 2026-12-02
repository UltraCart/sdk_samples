# frozen_string_literal: true

# bulk_submit_job submits a bulk job that processes an NDJSON file you already uploaded.
# WARNING: this changes data.  Every line in the uploaded file is inserted (or upserted) as a real record.
#
# Parameters:
#   object   - required.  The bulk object type: 'order' or 'customer'.
#   bulk_job - required.  A BulkJobRequest with:
#       s3_key          - required.  The s3_key returned by bulk_generate_upload_url, after you have PUT
#                         your NDJSON to the matching upload_url.
#       operation       - 'insert' (create only, the default) or 'upsert' (create or replace).
#                         upsert is currently supported for 'customer' only; upsert on 'order' is a 400.
#       webhook_url     - optional.  UltraCart POSTs to this URL once when the job completes.
#       webhook_secret  - optional.  Echoed in the completion POST's Authorization header.
#
# Only one job per merchant is active at a time.  Additional submissions queue and report a
# queue_position.  Poll bulk_get_job until the status is succeeded, partial_success, failed or
# cancelled, then use bulk_get_job_records to review per-record results.
#
# The bulk surface is write-only.  There is no bulk read or export operation.
# See bulk_import_orders.rb and bulk_upsert_customers.rb for the complete upload, submit and poll flow.

require_relative '../constants'
require 'ultracart_api'

bulk_api = UltracartClient::BulkApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

object_type = 'customer'

# The s3_key comes from bulk_generate_upload_url.  Upload your NDJSON to its upload_url first.
s3_key = 'REPLACE_WITH_S3_KEY_FROM_BULK_GENERATE_UPLOAD_URL'

bulk_job_request = UltracartClient::BulkJobRequest.new
bulk_job_request.s3_key = s3_key
bulk_job_request.operation = 'insert'
# bulk_job_request.webhook_url = 'https://example.com/hooks/bulk' # optional completion POST
# bulk_job_request.webhook_secret = 'my-shared-secret'            # optional

begin
  job = bulk_api.bulk_submit_job(object_type, bulk_job_request).bulk_job

  puts "Submitted job #{job.job_id} status=#{job.status} operation=#{job.operation}"
  puts "  queue_position=#{job.queue_position}" if job.status == 'queued'
rescue UltracartClient::ApiError => e
  puts "An error occurred: #{e.response_body || e.message}"
end
