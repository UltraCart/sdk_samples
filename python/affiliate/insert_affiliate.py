"""
insert_affiliate creates a single affiliate within the merchant's active affiliate program. Only
a handful of fields are required to get started; the rest default sensibly (status defaults to
Active). The optional send_welcome_email parameter (default False) also emails the affiliate the
program's welcome letter.

This sample inserts a new affiliate and prints the oid assigned by the server.
This call creates data. Requires the affiliate_write permission.
"""
from ultracart.apis import AffiliateApi
from ultracart.models import Affiliate
from ultracart import ApiException
from samples import api_client


def main():
    print('--- insert_affiliate ---')

    affiliate_api = AffiliateApi(api_client())

    affiliate = Affiliate(
        first_name='Sample',
        last_name='Affiliate',
        company_name='Sample Affiliate LLC',
        email='sample.affiliate@example.com',
        city='Atlanta',
        state='GA',
        postal_code='30303',
        country_code='US',
        status='Active'
    )

    try:
        api_response = affiliate_api.insert_affiliate(affiliate)
        created = api_response.affiliate
        print(f'Inserted affiliate, oid = {created.affiliate_oid}')
        print(f'  {created.get("first_name")} {created.get("last_name")} <{created.get("email")}>')
    except ApiException as e:
        print(f'Error: {e}')


if __name__ == '__main__':
    main()
