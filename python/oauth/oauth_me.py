"""
oauth_me identifies the UltraCart merchant account that authorized your Developer Application, along
with the permissions that were granted.  Call it right after exchanging your authorization code (see
oauth_access_token.py) so you can show the connected account to your user and map it in your system.

This call takes no parameters and is read-only.

Caveats:
- This endpoint requires an OAuth access token.  Any OAuth access token may call it regardless of the
  permissions it holds.  A simple API key is not accepted, so configure your api client with the
  access token returned by oauth_access_token before calling it.
- The granted permissions are the ones the merchant approved when they authorized your application.
  They may be narrower than what your application requests today, so read this list rather than
  assuming your configured permissions.
- The SDK declares no response model for this call, so the method returns None.  The JSON body is only
  visible in the raw HTTP response.

The first step in implementing an OAuth authorization to your UltraCart Developer Application is
creating a Client ID and Secret.  See the following doc for instructions on doing so:
https://ultracart.atlassian.net/wiki/spaces/ucdoc/pages/3488907265/Developer+Applications+-+Creating+a+Client+ID+and+Secret+for+an+OAuth+Application
"""

from ultracart.apis import OauthApi
from samples import api_client

oauth_api = OauthApi(api_client())

oauth_api.oauth_me()

print("oauth_me call succeeded.")
