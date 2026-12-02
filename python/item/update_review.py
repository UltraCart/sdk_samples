from ultracart import ApiException
from ultracart.apis import ItemApi
from samples import api_client

try:
    # Predefined OIDs for merchant item and review
    merchant_item_oid = 226937
    review_oid = 206522

    # Create Item API client
    item_api = ItemApi(api_client())

    # Get existing review
    review = item_api.get_review(review_oid, merchant_item_oid).review

    # Update review details
    review.title = 'Best Product Ever!'
    review.review = "I loved this product. I bought it for my wife and she was so happy she cried. blah blah blah"
    review.reviewed_nickname = "Bob420"
    review.featured = True

    # Set rating names
    review.rating_name1 = 'Durability'
    review.rating_name2 = 'Price'
    review.rating_name3 = 'Performance'
    review.rating_name4 = 'Appearance'

    # Set rating scores
    review.rating_score1 = 4.5
    review.rating_score2 = 3.5
    review.rating_score3 = 2.5
    review.rating_score4 = 1.5
    review.overall = 5.0

    # Additional review details
    review.reviewer_location = "Southside Chicago"
    review.status = 'approved'

    # Update review
    updated_review = item_api.update_review(review_oid, merchant_item_oid, review).review

    # Print updated review details
    print("Updated Review:", updated_review)

except ApiException as e:
    print('An ApiException occurred. Please review the following error:')
    print(e)

