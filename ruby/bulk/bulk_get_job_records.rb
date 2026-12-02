# frozen_string_literal: true

# bulk_get_job_records pages through the per-record results of a bulk job.  This is a read-only call.
#
# Parameters:
#   object  - required.  The bulk object type the job was submitted under: 'order' or 'customer'.
#   job_id  - required.  The job id returned by bulk_submit_job or bulk_list_jobs.
#   opts[:status] - optional.  Filter by per-record result status: success, failed or duplicate.
#   opts[:cursor] - optional.  Opaque pagination cursor.  Pass the next_cursor from the previous page.
#   opts[:limit]  - optional.  Page size (default 100, max 1000).
#
# Each BulkRecord reports the NDJSON line_number, your merchant_record_id, the record status,
# the UltraCart id it landed as (uc_id), and for upsert jobs the action taken (inserted or updated).
# Failed records carry an error_code and error_message.
#
# The most common use is listing only the failed records so they can be fixed and resubmitted.
# A job with no matching records returns an empty records list.  That is a success, not an error.

require_relative '../constants'
require 'ultracart_api'

bulk_api = UltracartClient::BulkApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

object_type = 'customer'
job_id = 'uc-bulk-134c10e4f8a8406d819ea39de246298c' # replace with your own job id (see bulk_list_jobs.rb)

begin
  cursor = nil
  loop do
    opts = { limit: 100 }
    # opts[:status] = 'failed' # optional: only show failed records
    opts[:cursor] = cursor if cursor

    api_response = bulk_api.bulk_get_job_records(object_type, job_id, opts)

    (api_response.records || []).each do |record|
      puts "line #{record.line_number} [#{record.merchant_record_id}] status=#{record.status} " \
           "action=#{record.action} uc_id=#{record.uc_id}"
      puts "    #{record.error_code}: #{record.error_message}" if record.error_code
    end

    cursor = api_response.next_cursor
    break unless cursor
  end

  puts "Done listing records for job #{job_id}"
rescue UltracartClient::ApiError => e
  puts "An error occurred: #{e.response_body || e.message}"
end
