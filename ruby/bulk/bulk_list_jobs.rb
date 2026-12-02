# frozen_string_literal: true

# bulk_list_jobs lists the bulk jobs submitted by the calling merchant for one object type.
# This is a read-only call.
#
# Parameters:
#   object  - required.  The bulk object type: 'order' or 'customer'.
#   opts[:status] - optional.  Filter by job status: queued, in_progress, succeeded, partial_success,
#                   failed or cancelled.
#   opts[:cursor] - optional.  Opaque pagination cursor.  Pass the next_cursor from the previous page.
#   opts[:limit]  - optional.  Page size (default 100, max 1000).
#
# Each BulkJob carries its job_id, status, operation (insert or upsert) and the record counts
# (total_records, processed_records, success_count, fail_count, duplicate_count).  A merchant may
# only have one active job at a time; additional submissions queue and report a queue_position.
#
# A merchant with no bulk jobs gets back an empty bulk_jobs list.  That is a success, not an error.

require_relative '../constants'
require 'ultracart_api'

bulk_api = UltracartClient::BulkApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

object_type = 'customer'

begin
  cursor = nil
  loop do
    opts = { limit: 100 }
    # opts[:status] = 'succeeded' # optional status filter
    opts[:cursor] = cursor if cursor

    api_response = bulk_api.bulk_list_jobs(object_type, opts)

    (api_response.bulk_jobs || []).each do |job|
      puts "#{job.job_id} status=#{job.status} operation=#{job.operation} submitted_at=#{job.submitted_at}"
      puts "    total=#{job.total_records} processed=#{job.processed_records} success=#{job.success_count} " \
           "failed=#{job.fail_count} duplicate=#{job.duplicate_count}"
    end

    cursor = api_response.next_cursor
    break unless cursor
  end
rescue UltracartClient::ApiError => e
  puts "An error occurred: #{e.response_body || e.message}"
end
