"""
send_affiliate_welcome_email sends a welcome email to the specified affiliate using the welcome letter
configured on the merchant's active affiliate program. The only parameter is the affiliate oid.
Nothing is returned on success.

Caveats:
- This sends a real email to the affiliate's email address every time it is called.
- Requires the affiliate_write permission.
- If you are creating a new affiliate, insert_affiliate accepts an optional send_welcome_email flag
  that does the same thing as part of the insert.

Replace the affiliate oid below with one of your own. To find one, call get_affiliates_by_query.
"""
from ultracart.apis import AffiliateApi
from ultracart import ApiException
from samples import api_client


def main():
    print('--- send_affiliate_welcome_email ---')

    affiliate_api = AffiliateApi(api_client())

    affiliate_oid = 94822

    try:
        affiliate_api.send_affiliate_welcome_email(affiliate_oid)
        print(f'Welcome email sent to affiliate oid = {affiliate_oid}')
    except ApiException as e:
        print(f'Error: {e}')


if __name__ == '__main__':
    main()
