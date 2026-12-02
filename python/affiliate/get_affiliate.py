"""
get_affiliate retrieves a single affiliate by its oid. Use the optional expand parameter to
control which child objects are returned.

To stay self-contained this sample first queries for an affiliate, then re-reads it by oid. In
your own code you would already have the oid.
Requires the affiliate_read permission.
"""
from ultracart.apis import AffiliateApi
from ultracart.models import AffiliateQuery
from ultracart import ApiException
from samples import api_client


def main():
    print('--- get_affiliate ---')

    affiliate_api = AffiliateApi(api_client())

    try:
        query_response = affiliate_api.get_affiliates_by_query(AffiliateQuery(status='Active'), limit=1,
                                                               offset=0, sort='affiliate_oid')

        affiliates = query_response.get('affiliates', [])
        if len(affiliates) == 0:
            print('No affiliates found to retrieve. Run insert_affiliate.py first.')
            return

        affiliate_oid = affiliates[0].affiliate_oid
        api_response = affiliate_api.get_affiliate(affiliate_oid)
        affiliate = api_response.affiliate

        print(f'Affiliate oid {affiliate.get("affiliate_oid")}')
        print(f'  Name:   {affiliate.get("first_name")} {affiliate.get("last_name")}')
        print(f'  Email:  {affiliate.get("email")}')
        print(f'  Status: {affiliate.get("status")}')
    except ApiException as e:
        print(f'Error: {e}')


if __name__ == '__main__':
    main()
