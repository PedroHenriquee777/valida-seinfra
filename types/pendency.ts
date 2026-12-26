export type PendencyStatus =
    | "approved"
    | "in_review"
    | "rejected"
    | "awaiting_correction"
    | "new_version_sent";

export type PendencyStatusFilter = PendencyStatus | "";

export type PendencyStats = Record<PendencyStatus, number>;

export type Pendency = {
    id: string;
    process: string;
    department: string;
    assignee: string;
    reason: string;
    date: string;
    status: PendencyStatus;
};