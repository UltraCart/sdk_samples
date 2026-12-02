require 'ultracart_api'
require_relative '../constants'

=begin

oauth_device_authorize starts an RFC 8628 device authorization flow for your UltraCart Developer
Application.  Use it for devices or tools that cannot host a browser redirect (command line tools,
desktop apps, hardware).

1. oauth_device_authorize -> returns a device_code and a user_code.
2. Display the user_code to the merchant, who visits verification_uri (or verification_uri_complete)
   and approves the request.
3. Poll oauth_access_token with grant_type 'urn:ietf:params:oauth:grant-type:device_code' and the
   device_code, waiting 'interval' seconds between attempts, until an access token is issued.

Parameters:
client_id -> your OAuth application client_id (see the doc link below).
scope -> the application-level scope, for example 'crm' or 'ultraship'.

Caveats:
- This call creates a pending device authorization on the server.  The device_code and user_code
  expire after expires_in seconds.

The first step in implementing an OAuth authorization to your UltraCart Developer Application is
creating a Client ID and Secret.  See the following doc for instructions on doing so:
https://ultracart.atlassian.net/wiki/spaces/ucdoc/pages/3488907265/Developer+Applications+-+Creating+a+Client+ID+and+Secret+for+an+OAuth+Application

=end

client_id = '5e31ce86e17f02015a35257c47151544' # this is given to you when you create your application (see the doc link above)
scope = 'crm'

oauth_api = UltracartClient::OauthApi.new_using_api_key(Constants::API_KEY, Constants::VERIFY_SSL, Constants::DEBUG_MODE)

api_response = oauth_api.oauth_device_authorize(client_id, scope)

# api_response is an OauthDeviceAuthorizationResponse object.
device_code = api_response.device_code # keep this private, you poll oauth_access_token with it
user_code = api_response.user_code # show this to the merchant
verification_uri = api_response.verification_uri
verification_uri_complete = api_response.verification_uri_complete # the uri with the user code pre-filled
expires_in = api_response.expires_in # seconds until the codes expire
interval = api_response.interval # minimum seconds to wait between polling requests

puts "Visit #{verification_uri} and enter the code #{user_code}"
puts "Or visit #{verification_uri_complete}"
