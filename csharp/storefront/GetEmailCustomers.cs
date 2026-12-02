


using System;
using com.ultracart.admin.v2.Api;
using com.ultracart.admin.v2.Model;
using NUnit.Framework;

namespace SdkSample.storefront
{
    public class GetEmailCustomers
    {

        [Test]
        public void ExecuteTest()
        {
            // Please see the README.md in this directory for an explanation about StoreFrontApi samples.
        }

        public static void GetEmailCustomersCall()
        {
            var api = new StorefrontApi(Constants.ApiKey);
        }


    }
}
