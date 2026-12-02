import {
    AffiliateApi,
    ApiClient,
    AutoOrderApi,
    BulkApi,
    ChannelPartnerApi,
    CheckoutApi,
    ConversationEmbedApi,
    CouponApi,
    CustomerApi,
    FraudApi,
    FulfillmentApi, GiftCertificateApi, ItemApi, OauthApi, OrderApi, WebhookApi
} from 'ultra_cart_rest_api_v2';

// sample key yo. only works in dev, so get your own.
// See this article: https://ultracart.atlassian.net/wiki/spaces/ucdoc/pages/38688545/API+Simple+Key
let apiKey = '8d2231b461d95201a23362a723700100a38cec0c364bd901a23362a723700100';
const apiClient = new ApiClient();
apiClient.defaultHeaders['X-UltraCart-Api-Version'] = '2017-03-01';
apiClient.authentications.ultraCartSimpleApiKey.apiKey = apiKey;
// console.log('apiClient', apiClient);

export const affiliateApi = new AffiliateApi(apiClient);
export const autoOrderApi = new AutoOrderApi(apiClient);
export const bulkApi = new BulkApi(apiClient);
export const channelPartnerApi = new ChannelPartnerApi(apiClient);
export const checkoutApi = new CheckoutApi(apiClient);
export const conversationEmbedApi = new ConversationEmbedApi(apiClient);
export const couponApi = new CouponApi(apiClient);
export const customerApi = new CustomerApi(apiClient);
export const fraudApi = new FraudApi(apiClient);
export const fulfillmentApi = new FulfillmentApi(apiClient);
export const giftCertificateApi = new GiftCertificateApi(apiClient);
export const itemApi = new ItemApi(apiClient);
export const orderApi = new OrderApi(apiClient);
export const oauthApi = new OauthApi(apiClient);
export const webhookApi = new WebhookApi(apiClient);
