# updateAutoOrderProperties updates the properties (name/value pairs) on an auto order.
# Auto order properties are custom data kept with the auto order, for example a reference from an
# external system.  Returns the updated auto order, populated according to the expansion requested.
#
# This changes the auto order.  The SDK docs do not say whether properties left out of the request are kept,
# so review the current properties with getAutoOrder first and send the complete list you want.

require_relative '../constants'
require 'ultracart_api'

auto_order_api = UltracartClient::AutoOrderApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

expand = "properties" # see https://www.ultracart.com/api/#resource_auto_order.html for list
auto_order_oid = 8864708 # use getAutoOrdersByQuery or getAutoOrder to find the auto_order_oid

property = UltracartClient::AutoOrderProperty.new
property.name = 'crm_customer_id'
property.value = 'CRM-10001'

properties_request = UltracartClient::AutoOrderPropertiesUpdateRequest.new
properties_request.properties = [property]

api_response = auto_order_api.update_auto_order_properties(auto_order_oid, properties_request, {:'_expand' => expand})
updated_auto_order = api_response.auto_order
puts updated_auto_order.inspect
