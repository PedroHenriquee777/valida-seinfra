export type DocumentStatus = 
    | "approved"
    | "in_review"
    | "pending"
    | "awaiting_correction"
    | "rejected";

export type ProcessDocument = {
    id: string;
    name: string;
    status: DocumentStatus;
};

export type Process = {
    id: string;
    work: string;
    documents: ProcessDocument[];
};

export type ProcessTab = "documents" | "history";