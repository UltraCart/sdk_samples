import {ItemFunctions} from './ItemFunctions';

/**
 * Execute method containing all business logic
 */
export class InsertItem {
    public static async execute(): Promise<void> {
        try {
            const itemId: string = await ItemFunctions.insertSampleItem();
            await ItemFunctions.deleteSampleItem(itemId);
        } catch (error) {
            console.error("An Exception occurred. Please review the following error:");
            console.error(error); // handle gracefully
            process.exit(1);
        }
    }
}

// Optional: If you want to call the method
// InsertItem.execute().then(() => {}).catch(error => console.error(error));
