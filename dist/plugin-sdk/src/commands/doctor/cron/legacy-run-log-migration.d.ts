export declare function migrateLegacyCronRunLogsToSqlite(storePath: string): Promise<{
    importedFiles: number;
}>;
export declare function legacyCronRunLogFilesExist(storePath: string): Promise<boolean>;
