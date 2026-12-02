import {ItemFunctions} from './ItemFunctions';

/**
 * Execute method containing all business logic
 */
export class InsertDigitalItem {
    public static async execute(): Promise<void> {
        try {
            const digitalItemOid: number = await ItemFunctions.insertSampleDigitalItem();
            await ItemFunctions.deleteSampleDigitalItem(digitalItemOid);
        } catch (error) {
            console.error("An Exception occurred. Please review the following error:");
            console.error(error); // <-- change_me: handle gracefully
            process.exit(1);
        }
    }
}

// Optional: If you want to call the method
// InsertDigitalItem.execute().then(() => {}).catch(error => console.error(error));
