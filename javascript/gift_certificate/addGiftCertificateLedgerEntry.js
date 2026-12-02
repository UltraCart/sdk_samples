import {giftCertificateApi} from '../api.js';
import {DateTime} from 'luxon';

export class AddGiftCertificateLedgerEntry {
    static async execute() {
        const giftCertificateOid = 676813;

        const ledgerEntry = {
            amount: -65.35,  // this is the change amount in the gift certificate.  this is not a balance.  it will be subtracted from it.
            description: "Customer bought something over the counter using this gift certificate.",
            entry_dts: DateTime.now().setZone('America/New_York').toISO(),
            gift_certificate_ledger_oid: 0,  // the system will assign an oid.  do not assign one here.
            gift_certificate_oid: giftCertificateOid,  // this is an existing gift certificate oid.  I created it using createGiftCertificate.ts
            reference_order_id: 'BLAH-12345' // if this ledger entry is related to an order, add it here, else use null.
        };

        try {
            // add ledger entry does not take an expansion variable.  it will return the entire object by default.
            const apiResponse = await new Promise((resolve, reject) => {
                giftCertificateApi.addGiftCertificateLedgerEntry(giftCertificateOid, ledgerEntry, function (error, data, response) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                });
            });

            const giftCertificate = apiResponse.gift_certificate;
            console.log('giftCertificate', giftCertificate);
        } catch (error) {
            console.error('Error adding gift certificate ledger entry:', error);
        }
    }
}

// Optional: If you want to call the method
// AddGiftCertificateLedgerEntry.execute().then(() => {}).catch(error => console.error(error));
