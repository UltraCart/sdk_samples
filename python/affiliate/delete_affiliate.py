"""
delete_affiliate disables an affiliate within the active affiliate program (a soft delete). The
affiliate's click and ledger history is preserved; they simply stop appearing in the default
active-only listings.

To stay self-contained this sample first inserts a throwaway affiliate, then deletes it using the
oid returned from the insert. In your own code you would already have the oid.
This call changes data. Requires the affiliate_write permission.
"""
from ultracart.apis import AffiliateApi
from ultracart.models import Affiliate
from ultracart import ApiException
from samples import api_client


def main():
    print('--- delete_affiliate ---')

    affiliate_api = AffiliateApi(api_client())

    try:
        # Insert an affiliate so we have something to delete.
        affiliate = Affiliate(
            first_name='Delete',
            last_name='Sample',
            email='delete.sample@example.com',
            status='Active'
        )
        insert_response = affiliate_api.insert_affiliate(affiliate)
        affiliate_oid = insert_response.affiliate.affiliate_oid
        print(f'Inserted temporary affiliate, oid = {affiliate_oid}')

        # Now disable (soft delete) it.
        affiliate_api.delete_affiliate(affiliate_oid)
        print(f'Deleted (disabled) affiliate oid = {affiliate_oid}')
    except ApiException as e:
        print(f'Error: {e}')


if __name__ == '__main__':
    main()
