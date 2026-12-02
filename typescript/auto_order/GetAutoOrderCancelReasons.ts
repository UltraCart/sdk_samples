import {autoOrderApi} from "../api";
import { AutoOrderCancelReason } from 'ultracart_rest_api_v2_typescript';

/**
 * Retrieves the list of cancel reasons that can be presented to customers when
 * cancelling an auto order (e.g., in MyAccount). Each reason includes the reason
 * text, an optional MyAccount alternate description, and whether the reason is
 * visible in MyAccount.
 */
export class GetAutoOrderCancelReasons {
    public static async execute(): Promise<void> {
        console.log(`--- ${this.name} ---`);

        try {
            const apiResponse = await autoOrderApi.getAutoOrderCancelReasons();

            const cancelReasons: AutoOrderCancelReason[] = apiResponse.cancelReasons || [];
            cancelReasons.forEach((cancelReason) => {
                console.log(cancelReason);
            });
        } catch (error) {
            console.error(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            console.error(error instanceof Error ? error.stack : error);
        }
    }
}

// Optional: If you want to call the method
// GetAutoOrderCancelReasons.execute().then(() => {}).catch(error => console.error(error));
