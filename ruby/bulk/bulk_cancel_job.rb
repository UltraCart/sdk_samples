# frozen_string_literal: true

# bulk_cancel_job requests cancellation of a bulk job.
# WARNING: this changes data.  The job stops processing and cannot be resumed.
#
# Parameters:
#   object  - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
#   job_id  - required.  The job id returned by bulk_submit_job or bulk_list_jobs.
#
# Behavior:
#   - A queued job is cancelled immediately (HTTP 200).
#   - An in_progress job is finalized as cancelled between records (HTTP 202).  Records that were
#     already processed are NOT rolled back; they stand.
#   - Only queued or in_progress jobs can be cancelled.  A job that already reached a terminal
#     status (succeeded, partial_success, failed, cancelled) cannot be cancelled.
#
# There is no response body.  Call bulk_get_job afterwards to confirm the job reached 'cancelled'.

require_relative '../constants'
require 'ultracart_api'

bulk_api = UltracartClient::BulkApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

object_type = 'customer'
# Replace with the id of a queued or in_progress job.  Find one with bulk_list_jobs.rb using status 'queued'.
job_id = 'uc-bulk-134c10e4f8a8406d819ea39de246298c'

begin
  bulk_api.bulk_cancel_job(object_type, job_id)
  puts "Cancellation requested for job #{job_id}"
rescue UltracartClient::ApiError => e
  puts "An error occurred: #{e.response_body || e.message}"
end
