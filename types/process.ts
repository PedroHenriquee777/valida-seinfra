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

export type HistoryEventType =
    | "process_created"
    | "certificate_sent"
    | "fgts_sent"
    | "correction_requested"
    | "documents_approved";

export type HistoryEventFilter = HistoryEventType | "";

export type HistoryStatus = "approved" | "sent" | "correction";

export type HistoryEvent = {
    id: string;
    type: HistoryEventType;
    title: string;
    author: string;
    occurredAt: string;
    status: HistoryStatus;
};

export type Process = {
    id: string;
    work: string;
    documents: ProcessDocument[];
    history: HistoryEvent[];
};

export type ProcessTab = "documents" | "history";