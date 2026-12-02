import { GetAffiliatesByQuery } from "./affiliate/GetAffiliatesByQuery";
import { InsertAffiliate } from "./affiliate/InsertAffiliate";
import { GetAffiliate } from "./affiliate/GetAffiliate";
import { UpdateAffiliate } from "./affiliate/UpdateAffiliate";
import { DeleteAffiliate } from "./affiliate/DeleteAffiliate";

(async () => {
  await GetAffiliatesByQuery.execute();
  await InsertAffiliate.execute();
  await GetAffiliate.execute();
  await UpdateAffiliate.execute();
  await DeleteAffiliate.execute();
})();
