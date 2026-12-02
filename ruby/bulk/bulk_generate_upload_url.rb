# frozen_string_literal: true

# bulk_generate_upload_url is step one of every bulk job.  It returns a presigned S3 PUT URL that you
# upload your NDJSON payload to, plus the s3_key you pass to bulk_submit_job afterwards.
#
# Parameters:
#   object  - required.  The bulk object type the payload will contain: 'order' or 'customer'.
#
# Response fields:
#   upload_url   - presigned S3 URL.  Upload with a plain HTTP PUT (Content-Type: application/x-ndjson).
#                  The URL carries its own auth, so the PUT does NOT go through the SDK.
#   s3_key       - opaque reference to pass back as BulkJobRequest.s3_key on bulk_submit_job.
#   expires_at   - the upload URL stops working after this time.
#   max_records  - the most NDJSON lines a single job may contain.
#
# The payload is NDJSON: one minified JSON object per line, LF separated, UTF-8, no array wrapper.
# Each line also carries a top-level _merchant_record_id used for de-duplication.
#
# Calling this endpoint does not change any data, but it does issue a new upload slot each time.
# See bulk_import_orders.rb and bulk_upsert_customers.rb for the complete upload, submit and poll flow.

require_relative '../constants'
require 'ultracart_api'

bulk_api = UltracartClient::BulkApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

object_type = 'customer'

begin
  api_response = bulk_api.bulk_generate_upload_url(object_type)

  puts "upload_url=#{api_response.upload_url}"
  puts "s3_key=#{api_response.s3_key}"
  puts "expires_at=#{api_response.expires_at}"
  puts "max_records=#{api_response.max_records}"
rescue UltracartClient::ApiError => e
  puts "An error occurred: #{e.response_body || e.message}"
end
