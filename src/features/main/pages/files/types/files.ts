type DistinctAccount = {
    accountId: string;
    accountNumber: string;
    bankName: string;
};

export interface FileFilters {
    search: string;
    accounts: DistinctAccount[];
    status: string[];
}

export interface FileFilterProps {
    setFilters: React.Dispatch<React.SetStateAction<FileFilters>>;
    filters: FileFilters;
    isAccountsLoading: boolean;
    isAccountsError: boolean;
    isdistinctStatusesLoading: boolean;
    isdistinctStatusesError: boolean;
    accounts: DistinctAccount[];
    statuses: string[];
}
