"""
update_affiliate replaces an existing affiliate. This is a full replacement (PUT): any field you
omit is reset to its default, with the single exception of password, which is left unchanged when
not supplied. The safe pattern is therefore get -> modify -> update.

To stay self-contained this sample first inserts an affiliate, then updates its company name.
This call changes data. Requires the affiliate_write permission.
"""
from ultracart.apis import AffiliateApi
from ultracart.models import Affiliate
from ultracart import ApiException
from samples import api_client


def main():
    print('--- update_affiliate ---')

    affiliate_api = AffiliateApi(api_client())

    try:
        # Insert one so we have something to update.
        new_affiliate = Affiliate(
            first_name='Update',
            last_name='Sample',
            email='update.sample@example.com',
            status='Active'
        )
        insert_response = affiliate_api.insert_affiliate(new_affiliate)
        affiliate_oid = insert_response.affiliate.affiliate_oid
        print(f'Inserted affiliate oid = {affiliate_oid}')

        # Re-read it, change a field, and write the whole object back.
        existing = affiliate_api.get_affiliate(affiliate_oid).affiliate
        existing.company_name = 'Updated Company Name LLC'

        updated = affiliate_api.update_affiliate(affiliate_oid, existing).affiliate
        print(f'Updated affiliate oid = {updated.affiliate_oid}')
        print(f'  Company is now: {updated.get("company_name")}')
    except ApiException as e:
        print(f'Error: {e}')


if __name__ == '__main__':
    main()
