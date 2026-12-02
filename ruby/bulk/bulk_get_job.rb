# frozen_string_literal: true

# bulk_get_job retrieves a single bulk job's status and record counts.  This is a read-only call
# and is what you poll after bulk_submit_job until the job reaches a terminal status.
#
# Parameters:
#   object  - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
#   job_id  - required.  The job id returned by bulk_submit_job or bulk_list_jobs.
#
# Job status values: queued, in_progress, succeeded, partial_success, failed, cancelled.
# The last four are terminal.  queue_position is only populated for queued jobs.
# results_summary_url is a short-lived presigned link to the per-record results file once the
# job has finished.  Use bulk_get_job_records to page through results through the API instead.
#
# Bulk endpoints have their own rate-limit bucket, so polling does not consume your normal REST
# budget, but please still poll politely (every few seconds).

require_relative '../constants'
require 'ultracart_api'

bulk_api = UltracartClient::BulkApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

object_type = 'customer'
job_id = 'uc-bulk-134c10e4f8a8406d819ea39de246298c' # replace with your own job id (see bulk_list_jobs.rb)

begin
  job = bulk_api.bulk_get_job(object_type, job_id).bulk_job

  puts "Job #{job.job_id} (#{job.object} #{job.operation})"
  puts "  status=#{job.status}"
  puts "  submitted_at=#{job.submitted_at} started_at=#{job.started_at} completed_at=#{job.completed_at}"
  puts "  total=#{job.total_records} processed=#{job.processed_records} success=#{job.success_count} " \
       "failed=#{job.fail_count} duplicate=#{job.duplicate_count}"
  puts "  queue_position=#{job.queue_position}" if job.status == 'queued'
  puts "  error_code=#{job.error_code}" if job.error_code
rescue UltracartClient::ApiError => e
  puts "An error occurred: #{e.response_body || e.message}"
end
