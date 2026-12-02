"""
get_customer_loyalty returns the loyalty information for a single customer, which includes:
current_points - vested points the customer can spend right now
pending_points - points that carry a vesting date still in the future
ledger_entries - the full points ledger, the append only history behind those two numbers
redemptions - rewards the customer has already redeemed
loyalty_tier_oid / loyalty_tier_name / loyalty_tier_expiration_dts - the customer's tier, if any
internal_gift_certificate - cashback balance, for merchants running a cashback program

This is a convenience method.  It returns the same object you get by expanding 'loyalty' on the
customer, but without retrieving the entire customer record.  Use it to refresh loyalty numbers
after calling adjust_loyalty_points().

The get_customer_loyalty call itself is read only, but to stay self-contained this sample creates a
customer, gives them points, reads the loyalty, then deletes the customer.
"""
from ultracart.apis import CustomerApi
from ultracart.models import AdjustLoyaltyPointsRequest
from ultracart import ApiException
from samples import api_client

from customer_functions import insert_sample_customer, delete_sample_customer  # <-- see this file for details


def main():
    try:
        customer_api = CustomerApi(api_client())

        # create a customer
        customer_oid = insert_sample_customer()

        # give them some points so the ledger below is not empty.
        adjust_request = AdjustLoyaltyPointsRequest(
            loyalty_points=750,
            description='Welcome bonus',
            vesting_days=0
        )
        customer_api.adjust_loyalty_points(customer_oid, adjust_request)

        api_response = customer_api.get_customer_loyalty(customer_oid)
        loyalty = api_response.customer_loyalty

        print(f'Current Points: {loyalty.get("current_points")}')
        print(f'Pending Points: {loyalty.get("pending_points")}')

        # The ledger is the source of truth.  current_points and pending_points are just sums of it.
        for entry in loyalty.get('ledger_entries', []):
            print(f'{entry.get("ledger_dts")} | {entry.get("loyalty_points")} points | '
                  f'{entry.get("created_by")} | {entry.get("description")}')

        print(loyalty)  # <-- There's a lot of information inside this object.

        # clean up this sample.
        delete_sample_customer(customer_oid)

    except ApiException as e:
        print('An ApiException occurred.  Please review the following error:')
        print(e)  # <-- change_me: handle gracefully
        import sys
        sys.exit(1)


if __name__ == '__main__':
    main()
