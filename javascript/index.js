// -- development code to work with UltraCart test servers.
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
// -- end of development code

// The api client (and its simple key) is configured once in api.js.
import {orderApi} from './api.js';

const orderId = "DEMO-0009104344";
const opts = {
    '_expand': "customer_profile,item,summary" // String | The object expansion to perform on the result.  See documentation for examples
};

const callback = function(error, data, response) {
    if (error) {
        console.error(error);
    } else {

        // data is an OrderResponse object
        const order = data.order;

        console.log('API called successfully. Returned data:');
        console.log(order);
    }
};


orderApi.getOrder(orderId, opts, callback);
