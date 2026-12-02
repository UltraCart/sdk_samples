"""
get_affiliates_by_query returns the affiliates that match the supplied criteria. Every field on the
AffiliateQuery is optional, but you must supply at least one; an empty query returns a 400 bad
request. Pagination and sort are passed as the limit, offset, and sort parameters
(maximum limit is 200, default 100).

This sample searches for active affiliates and prints the first page of results.
Requires the affiliate_read permission.
"""
from ultracart.apis import AffiliateApi
from ultracart.models import AffiliateQuery
from ultracart import ApiException
from samples import api_client


def main():
    print('--- get_affiliates_by_query ---')

    affiliate_api = AffiliateApi(api_client())

    affiliate_query = AffiliateQuery(status='Active')

    try:
        api_response = affiliate_api.get_affiliates_by_query(affiliate_query, limit=100, offset=0,
                                                             sort='affiliate_oid')

        affiliates = api_response.get('affiliates', [])
        print(f'Found {len(affiliates)} active affiliate(s)')
        for affiliate in affiliates:
            print(f'  oid {affiliate.get("affiliate_oid")} - {affiliate.get("first_name")} '
                  f'{affiliate.get("last_name")} <{affiliate.get("email")}>')
    except ApiException as e:
        print(f'Error: {e}')


if __name__ == '__main__':
    main()
