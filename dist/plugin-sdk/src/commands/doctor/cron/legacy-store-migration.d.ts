import type { LoadedCronStore } from "../../../cron/store.js";
export declare function legacyCronStoreFilesExist(storePath: string): Promise<boolean>;
export declare function archiveLegacyCronStoreForMigration(storePath: string): Promise<void>;
export declare function loadLegacyCronStoreForMigration(storePath: string): Promise<LoadedCronStore>;
