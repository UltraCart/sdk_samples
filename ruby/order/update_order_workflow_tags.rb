require 'ultracart_api'
require_relative '../constants'

# Assigns and removes an accounts receivable tag with order.workflow_tags.  See get_order_workflow_tags.rb for the background.
#
# Update rules:
#   - Leave an array nil to leave that workflow's tag alone.
#   - Send an empty array to remove the tag.
#   - Send at most one tag that is not built-in.  It must be configured on that workflow's tags screen.
#   - Built-in tags (Bad Transaction, High Fraud Score, Test Order, Capture Authorization) are ignored.
#   - When workflow_tags is sent, it wins over the same values sent in order.properties.

order_api = UltracartClient::OrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

expansion = 'workflow_tags'
order_id = 'DEMO-0009106326' # an order in Accounts Receivable

order = order_api.get_order(order_id, opts = { :'_expand' => expansion }).order
puts "Before: #{order.workflow_tags.nil? ? 'none' : order.workflow_tags.to_hash.inspect}"

# 1. Assign "Called Customer".  The built-in "Test Order" sent alongside it is ignored.
order.workflow_tags = UltracartClient::OrderWorkflowTags.new(
  accounts_receivable_tags: [
    UltracartClient::OrderTag.new(tag_value: 'Called Customer'),
    UltracartClient::OrderTag.new(tag_value: 'Test Order')
  ]
)
order = order_api.update_order(order_id, order, opts = { :'_expand' => expansion }).order
puts "After assigning: #{order.workflow_tags.nil? ? 'none' : order.workflow_tags.to_hash.inspect}"

# 2. A tag that is not configured for the merchant is refused with a 400.
order.workflow_tags = UltracartClient::OrderWorkflowTags.new(
  accounts_receivable_tags: [UltracartClient::OrderTag.new(tag_value: 'Not A Configured Tag')]
)
begin
  order_api.update_order(order_id, order, opts = { :'_expand' => expansion })
  puts 'Unexpected: the unknown tag was accepted.'
rescue UltracartClient::ApiError => e
  puts "Unknown tag refused: HTTP #{e.code} #{e.response_body}"
end

# 3. An empty array removes the tag.
order.workflow_tags = UltracartClient::OrderWorkflowTags.new(accounts_receivable_tags: [])
order = order_api.update_order(order_id, order, opts = { :'_expand' => expansion }).order
puts "After removing: #{order.workflow_tags.nil? ? 'none' : order.workflow_tags.to_hash.inspect}"
