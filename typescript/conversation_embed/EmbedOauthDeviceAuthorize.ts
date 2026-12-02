import {conversationEmbedApi} from '../api';

/*
 * embedOauthDeviceAuthorize starts an RFC 8628 device authorization flow for the UltraCart
 * conversation embed widget (the embeddable CRM / softphone widget).  This is step one of the
 * embed widget login:
 *
 * 1. embedOauthDeviceAuthorize -> the server creates a device_code and a user_code.
 * 2. The user visits the verification uri and approves the user_code.
 * 3. embedOauthToken is polled with the device_code until an access token is issued.
 * 4. embedOauthRevoke is called when the widget logs out.
 *
 * Parameters:
 * clientId -> the embed widget OAuth client_id.  Only the embed widget's client_id is accepted.
 * scope -> the application-level scope.  It must be 'crm_embed'.
 *
 * Caveats:
 * - This call creates a pending device authorization on the server.  Do not call it in a loop.
 * - The SDK declares no response model for this call, so the method resolves to void.  The JSON body
 *   (device_code, user_code, verification_uri, expires_in, interval) is only visible through embedOauthDeviceAuthorizeRaw.
 */
export class EmbedOauthDeviceAuthorize {
    public static async execute(): Promise<void> {
        const clientId: string = 'your_embed_widget_client_id'; // the OAuth client_id assigned to the embed widget
        const scope: string = 'crm_embed'; // the only scope accepted by this endpoint

        try {
            await conversationEmbedApi.embedOauthDeviceAuthorize({
                clientId: clientId,
                scope: scope
            });

            console.log('Device authorization started.  Show the user_code to the user and poll embedOauthToken with the device_code.');
        } catch (ex) {
            console.log(`Error: ${(ex as Error).message}`);
            console.log((ex as Error).stack);
        }
    }
}

// Optional: If you want to call the method
// EmbedOauthDeviceAuthorize.execute().then(() => {}).catch(error => console.error(error));
